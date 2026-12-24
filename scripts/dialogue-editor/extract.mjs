// Reads the game's dialogue source and writes the dialogue trees as data for the editor page.
// usage: node extract.mjs <repo> <outdir>
import * as acorn from 'acorn'; import fs from 'fs'; import path from 'path'; import crypto from 'crypto'; import { pathToFileURL } from 'url'; import { execSync } from 'child_process';
const [repo, out] = process.argv.slice(2);
const FILES = ['src/dialogueTrees.js', 'src/dialogue.js'];
const real = await import(pathToFileURL(path.join(repo, 'src/dialogueTrees.js')));
const mod = {}; const ids = new Map(); const nodeInfo = new Map();
const isStr = (n) => n && ((n.type === 'Literal' && typeof n.value === 'string') || n.type === 'TemplateLiteral');
const isNum = (n) => n && ((n.type === 'Literal' && typeof n.value === 'number') || (n.type === 'UnaryExpression' && n.operator === '-' && n.argument.type === 'Literal' && typeof n.argument.value === 'number'));
const kids = (n) => Object.entries(n).filter(([k, v]) => k !== 'type' && v && typeof v === 'object');
for (const file of FILES) {
  const src = fs.readFileSync(path.join(repo, file), 'utf8');
  const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module', locations: true });
  const m = { file, src, ast, top: {} }; mod[file] = m; const seen = {};
  const walk = (n, p, fn) => {
    if (!n || typeof n.type !== 'string') return;
    n._m = m;
    if (isStr(n) || isNum(n)) {
      const key = `${file}|${fn}|${p.join('.')}`; const c = (seen[key] = (seen[key] ?? -1) + 1);
      const id = crypto.createHash('sha1').update(`${key}|${c}`).digest('hex').slice(0, 10);
      ids.set(n, id); nodeInfo.set(id, { n, fn, p });
      if (isNum(n)) return;
    }
    if (n.type === 'Property') { walk(n.value, [...p, n.key.name ?? n.key.value ?? '?'], fn); if (n.computed) walk(n.key, p, fn); return; }
    for (const [, v] of kids(n)) { if (Array.isArray(v)) v.forEach((c) => c && walk(c, p, fn)); else if (v.type) walk(v, p, fn); }
  };
  for (const st of ast.body) {
    const d = st.declaration ?? st; if (d.type === 'ImportDeclaration' || d.source) continue;
    if (d.type === 'FunctionDeclaration') { m.top[d.id.name] = d; walk(d, [], d.id.name); }
    else if (d.type === 'VariableDeclaration') for (const v of d.declarations) { m.top[v.id.name] = v.init; walk(v.init, [], v.id.name); }
  }
}
const T = mod['src/dialogueTrees.js']; const D = mod['src/dialogue.js'];
const srcOf = (n) => n._m.src.slice(n.start, n.end).replace(/\s+/g, ' ');

// ---- scopes: every declaration, assignment and push in a function, with the tests that lead to it
class Scope { constructor(up) { this.up = up; this.v = new Map(); } find(k) { return this.v.has(k) ? this : this.up?.find(k); } }
const topScope = (m) => { const s = new Scope(null); for (const [k, n] of Object.entries(m.top)) if (n) s.v.set(k, { defs: [{ path: [], node: n }], push: [] }); return s; };
const tops = { [T.file]: topScope(T), [D.file]: topScope(D) };
function analyse(fn) {
  const calls = [], rets = []; const root = new Scope(tops[fn._m.file]);
  const endsInReturn = (n) => n.type === 'ReturnStatement' || (n.type === 'BlockStatement' && n.body.length && endsInReturn(n.body.at(-1))) || (n.type === 'IfStatement' && n.alternate && endsInReturn(n.consequent) && endsInReturn(n.alternate));
  const expr = (n, sc, pth) => {
    if (!n) return;
    if (n.type === 'CallExpression' && n.callee.name === 'buildNormalizedTree') calls.push({ obj: n.arguments[0], sc, path: pth });
    if (n.type === 'AssignmentExpression' && n.left.type === 'Identifier') sc.find(n.left.name)?.v.get(n.left.name).defs.push({ path: pth, node: n.right, sc });
    if (n.type === 'AssignmentExpression' && n.left.type === 'MemberExpression' && /^lines\[lines\.length - 1\]$/.test(srcOf(n.left))) Object.assign(sc.find('lines').v.get('lines'), { last: n.right, lastSc: sc });
    if (n.type === 'CallExpression' && n.callee.property?.name === 'push' && n.callee.object.type === 'Identifier') { const s = sc.find(n.callee.object.name); s?.v.get(n.callee.object.name).push.push(...n.arguments.map((a) => ({ path: pth, node: a, sc }))); }
  };
  const block = (list, sc, pth) => {
    let p = pth;
    for (const st of list) {
      if (st.type === 'VariableDeclaration') for (const d of st.declarations) { if (d.id.type === 'Identifier') sc.v.set(d.id.name, { defs: d.init ? [{ path: [], node: d.init, sc }] : [], push: [] }); expr(d.init, sc, p); }
      else if (st.type === 'ExpressionStatement') expr(st.expression, sc, p);
      else if (st.type === 'ReturnStatement') { expr(st.argument, sc, p); rets.push({ node: st.argument, sc, path: p }); }
      else if (st.type === 'IfStatement') {
        const go = (s, q) => block(s.type === 'BlockStatement' ? s.body : [s], new Scope(sc), q);
        go(st.consequent, [...p, { t: st.test, neg: false }]);
        if (st.alternate) go(st.alternate, [...p, { t: st.test, neg: true }]);
        if (endsInReturn(st.consequent)) p = [...p, { t: st.test, neg: true }];
      } else if (st.type === 'BlockStatement') block(st.body, new Scope(sc), p);
      else if (st.type === 'ForOfStatement') block(st.body.type === 'BlockStatement' ? st.body.body : [st.body], new Scope(sc), p);
    }
  };
  block(fn.body.body, root, []);
  return { calls, rets, root };
}
const an = {}; const A = (m, name) => (an[name] ??= analyse(m.top[name]));

// ---- tests under assumptions: true, false, or a list of conditions still open
function test(n, neg, ctx, conds) {
  const s = srcOf(n);
  const known = (v) => (neg ? !v : Boolean(v));
  if (n.type === 'UnaryExpression' && n.operator === '!') return test(n.argument, !neg, ctx, conds);
  if (s in ctx.as) return known(ctx.as[s]);
  const prev = conds.find((c) => c.s === s && !c.key); if (prev) return prev.neg === neg;
  if (n.type === 'BinaryExpression' && /^[!=]==$/.test(n.operator) && n.right.type === 'Literal') { const l = srcOf(n.left); if (l in ctx.as) return known((ctx.as[l] === n.right.value) === (n.operator === '===')); }
  if (n.type === 'LogicalExpression' && (n.operator === '&&' || n.operator === '||')) {
    const and = (n.operator === '&&') !== neg; const a = test(n.left, neg, ctx, conds), b = test(n.right, neg, ctx, conds);
    if (and) { if (a === false || b === false) return false; return [...(a === true ? [] : a), ...(b === true ? [] : b)].length ? [...(a === true ? [] : a), ...(b === true ? [] : b)] : true; }
    if (a === true || b === true) return true; if (a === false) return b; if (b === false) return a;
  }
  return [{ s, neg }];
}
const openPath = (pth, ctx, conds) => { let c = conds; for (const p of pth) { const r = test(p.t, p.neg, ctx, c); if (r === false) return null; if (r !== true) c = [...c, ...r]; } return c; };

// ---- values: every node an expression can come to, with the conditions for each
const NONE = { type: 'none' };
function val(n, sc, ctx, conds = [], depth = 0) {
  if (!n || depth > 40) return [{ n: NONE, sc, c: conds }];
  const go = (x, s = sc, c = conds) => val(x, s, ctx, c, depth + 1);
  switch (n.type) {
    case 'ChainExpression': return go(n.expression);
    case 'ConditionalExpression': {
      const o = []; for (const [b, neg] of [[n.consequent, false], [n.alternate, true]]) { const r = test(n.test, neg, ctx, conds); if (r === false) continue; o.push(...go(b, sc, r === true ? conds : [...conds, ...r])); } return o;
    }
    case 'LogicalExpression': {
      if (n.operator === '&&') return go(n.right);
      const l = go(n.left); const o = l.filter((x) => !isNone(x.n)); const miss = l.filter((x) => isNone(x.n));
      const seen = new Set(); for (const m of miss) { const k = JSON.stringify(m.c); if (seen.has(k)) continue; seen.add(k); o.push(...go(n.right, sc, m.c)); } return o;
    }
    case 'Identifier': {
      if (n.name === 'undefined') return [{ n: NONE, sc, c: conds }];
      if (ctx.over?.[n.name] !== undefined) return [{ n: ctx.over[n.name] ?? NONE, sc: tops[T.file], c: conds }];
      const s = sc.find(n.name); if (!s) return [{ n, sc, c: conds }]; const e = s.v.get(n.name);
      if (e.arg) return val(e.arg.node, e.arg.sc, ctx, conds, depth + 1);
      const o = []; for (const d of e.defs) { const c = openPath(d.path, ctx, conds); if (c) o.push(...val(d.node, d.sc ?? s, ctx, c, depth + 1).map((x) => ({ ...x, e }))); }
      return o.length ? o : [{ n, sc, c: conds }];
    }
    case 'MemberExpression': {
      const o = [];
      for (const b of go(n.object)) {
        if (isNone(b.n)) { o.push(b); continue; }
        if (b.n.type === 'ObjectExpression') {
          if (!n.computed) { o.push(...prop(b, n.property.name, ctx)); continue; }
          const ks = srcOf(n.property); let key = n.property.type === 'Literal' ? n.property.value : ks in ctx.as ? ctx.as[ks] : undefined;
          if (key !== undefined) { o.push(...(key === null ? [{ n: NONE, sc, c: b.c }] : prop(b, String(key), ctx))); continue; }
          for (const p of b.n.properties) { const k = p.key.name ?? String(p.key.value); const had = b.c.find((c) => c.key && c.s === ks); if (had && had.key !== k) continue; o.push(...val(p.value, b.sc, ctx, had ? b.c : [...b.c, { s: ks, key: k }], depth + 1)); }
          if (!b.c.some((c) => c.key && c.s === ks)) o.push({ n: NONE, sc, c: b.c });
        } else if (b.n.type === 'ArrayExpression' && n.computed) {
          const ks = srcOf(n.property); const i = n.property.type === 'Literal' ? n.property.value : ctx.as[ks]; const el = b.n.elements[i]; o.push(...(el ? val(el, b.sc, ctx, b.c, depth + 1) : [{ n: NONE, sc, c: b.c }]));
        } else o.push({ n, sc, c: b.c });
      } return o;
    }
    case 'CallExpression': {
      const f = n.callee;
      if (f.name === 'coreWantText') return go({ type: 'MemberExpression', object: n.arguments[0], property: { type: 'Identifier', name: n.arguments[1].value }, computed: false, _m: n._m });
      if (f.name === 'titleForMilestone' && ctx.sceneId) { const v = real.titleForMilestone(ctx.sceneId); for (const [id, i] of nodeInfo) if (i.fn === 'titleForMilestone' && i.n.value === v) return [{ n: i.n, sc, c: conds }]; return [{ n: NONE, sc, c: conds }]; }
      if (f.type === 'MemberExpression' && f.property.name === 'at' && n.arguments[0]?.type === 'UnaryExpression') return go(f.object).flatMap((b) => (b.n.type === 'ArrayExpression' ? val(b.n.elements.at(-1), b.sc, ctx, b.c, depth + 1) : [{ n: NONE, sc, c: conds }]));
      if (f.type === 'Identifier') { const s = sc.find(f.name); const fn = s?.v.get(f.name)?.defs[0]?.node; if (fn?.type === 'ArrowFunctionExpression' && fn.body.type !== 'BlockStatement') { const ns = new Scope(s); fn.params.forEach((p, i) => ns.v.set(p.name, { arg: n.arguments[i] ? { node: n.arguments[i], sc } : undefined, defs: [], push: [] })); return val(fn.body, ns, ctx, conds, depth + 1); } }
      return [{ n, sc, c: conds }];
    }
    case 'ArrowFunctionExpression': {
      if (n.body.type !== 'BlockStatement') return go(n.body);
      const a = (n._an ??= analyse({ body: n.body, _m: n._m })); return a.rets.flatMap((r) => { const c = openPath(r.path, ctx, conds); return c ? val(r.node, r.sc, ctx, c, depth + 1) : []; });
    }
    default: return [{ n, sc, c: conds }];
  }
}
const isNone = (n) => n.type === 'none' || (n.type === 'Literal' && n.value === null);
function prop(b, name, ctx) {
  for (const p of [...b.n.properties].reverse()) {
    if (p.type === 'SpreadElement') { const r = val(p.argument, b.sc, ctx, b.c).flatMap((x) => (x.n.type === 'ObjectExpression' ? prop(x, name, ctx) : [])).filter((x) => !isNone(x.n)); if (r.length) return r; continue; }
    if ((p.key.name ?? String(p.key.value)) === name) return val(p.shorthand ? p.value : p.value, b.sc, ctx, b.c);
  }
  return [{ n: NONE, sc: b.sc, c: b.c }];
}
function items(n, sc, ctx, conds = []) { // an array expression's elements, with conditions
  if (n.type === 'CallExpression' && n.callee.property?.name === 'slice') { const a = n.arguments.map((x) => (isNum(x) ? Number(srcOf(x)) : undefined)); const l = items(n.callee.object, sc, ctx, conds); return l.some((x) => x.c.length > conds.length) ? l : l.slice(...a); }
  return val(n, sc, ctx, conds).flatMap((b) => {
    if (b.n.type === 'ArrayExpression') {
      const o = b.n.elements.flatMap((el) => (el.type === 'SpreadElement' ? items(el.argument, b.sc, ctx, b.c) : val(el, b.sc, ctx, b.c)));
      for (const p of b.e?.push ?? []) { const c = openPath(p.path, ctx, b.c); if (c) o.push(...val(p.node, p.sc ?? b.sc, ctx, c)); }
      if (b.e?.last && o.length) o[o.length - 1] = { ...o.at(-1), more: val(b.e.last.properties.at(-1).value, b.e.lastSc, ctx, b.c)[0] };
      return o;
    }
    return b.n.type === 'none' ? [] : [b];
  });
}

// ---- texts and numbers
const texts = {}; const nums = {}; const unlabelled = new Set();
const TOKENS = { fName: 'name', 'f.name': 'name', "f?.name ?? 'Your gladiator'": 'name', "f?.name ?? 'the Revenant'": 'name', aMid: 'the arena', aName: 'The arena', aBare: 'arena', champName: 'champion', titleName: 'title', myTitle: 'own title', deadName: 'the dead', oppName: 'opponent', bracket: 'round', mateName: 'friend', revName: 'the raised', bLabel: 'building', itemName: 'item', names: 'roster', 'ks.name': 'keepsake', hurtCount: 'number', 'run?.gold ?? 0': 'gold', 'run?.favor ?? 50': 'favour', favLoan: 'palace loan', houseLoans: 'house loans', who: 'finalist', champ: 'champion', 'TRIBUTE.perYear': 'gold', 'r.spared': 'times', 'r.killed': 'times', goal: 'demand', favor: 'favour', '-favor': 'favour', 'arenaLabelMid(topTier)': 'the arena', 'after.level': 'level', 'arenaLabelMid(t)': 'the arena', 'arenaLabelMid(ctx?.tier ?? run?.topTier ?? 1)': 'the arena', asked: 'asked', name: 'name', gold: 'gold', text: 'line', 'run.favorDebt.owed': 'gold', 'h.debt.owed': 'gold', 'h.name': 'house', fighterName: 'name' };
function text(x, ctx) {
  const n = x.n; const id = ids.get(n); if (!id) return null;
  if (!texts[id]) {
    const t = { id, file: n._m.file, line: n.loc.start.line, start: n.start, end: n.end };
    if (n.type === 'Literal') t.v = n.value;
    else {
      const used = new Map(); t.tok = {}; t.v = ''; const parts = [];
      n.quasis.forEach((q, i) => {
        t.v += q.value.cooked; const e = n.expressions[i]; if (!e) return; const s = srcOf(e);
        let label = TOKENS[s]; if (e.type === 'CallExpression' && /coreWantText/.test(s)) label = 'request'; if (/titleForMilestone/.test(s)) label = 'stage title'; if (/^item\.title/.test(s)) label = 'request title';
        const hasStr = /['"`]/.test(s) && !label;
        if (!label) { if (hasStr) label = `option ${parts.length + 1}`; else { label = s; unlabelled.add('token ' + s); } }
        if (t.tok[label] !== undefined && t.tok[label] !== s) label += ' 2';
        t.tok[label] = s; t.v += `{${label}}`;
        if (hasStr) parts.push([label, e]);
      });
      t._parts = parts;
    }
    texts[id] = t;
  }
  const t = texts[id]; const o = { t: id, c: conds(x.c) };
  if (t._parts?.length) { const p = {}; for (const [label, e] of t._parts) { const vs = val(e, x.sc, ctx, x.c).filter((y) => isStr(y.n)).map((y) => { const r = text(y, ctx); if (r) r.c = r.c.filter((q) => !o.c.includes(q)); return r; }).filter(Boolean); if (vs.length) p[label] = vs; } if (Object.keys(p).length) o.p = p; }
  return o;
}
const KINDS = { human: 'human recruits', basa: 'Basa recruits', orc: 'Orc recruits', android: 'Android recruits', elf: 'Elf recruits', vampire: 'Vampire recruits' };
const ARENAS = { 1: 'the Dirt Pits', 2: 'the Bronze Arena', 3: 'the Silver Coliseum', 4: 'the Imperial Coliseum', 5: 'the Grand Tournament' };
const BUILD = { hades: 'Temple of Hades', vulcan: 'Temple of Vulcan', lounge: 'Patron Lounge', gallery: 'Whispering Gallery', exhibition: 'Exhibition Ring', oracle: 'Oracle', temple: 'Temple of Fortuna' };
const DECOR = { wineAmphora: 'wine jar', skullRack: 'skull rack', lionCage: 'lion cage', spikyBed: 'spiky bed', whetstone: 'whetstone rack' };
const KEYS = { t: (k) => `in ${ARENAS[k]}`, 'f?.kind': (k) => KINDS[k] ?? k, bType: (k) => BUILD[k] ?? k, placedKey: (k) => DECOR[k] ?? k };
const SAY = { // condition in the code: [when true, when false]
  isStuck: ['stuck in this arena', ''], hubLow: ['low Morale', ''], hubTrusted: ['trusts you (every other week)', ''], 'run?.summons': ['a summons is waiting', ''], sumReady: ['not discussed this month', ''], 'ks.active': ['keepsake awake', ''], highTrust: ['trusts you', "doesn't trust you yet"], trusted: ['trusts you', "doesn't trust you yet"], bloodied: ['badly hurt', 'not badly hurt'], towel: ['you threw in the towel', 'no towel'], yielded: ['told to yield', 'beaten outright'], bonded: ['they were friends', 'not friends'], reliefPaid: ['already lowered once', 'the first time'],
  "inHouse(run, 'elf')": ['Vaelen is in the house', 'Vaelen is not in the house'], "inHouse(run, 'basa')": ['Tarek is in the house', 'Tarek is not in the house'], "bondedTo(run, f, 'elf')": ['friends with Vaelen', ''], "bondedTo(run, f, 'basa')": ['friends with Tarek', ''], '(f?.decor?.whetstone ?? 0) > 0': ['has the whetstone', 'has the brazier'],
  isNet: ['fights with a net', 'fights another way'], isCestus: ['fights as a boxer', 'fights another way'], againstCrowd: ['against the crowd', 'with the crowd'], "ctx?.order === 'death'": ['ordered to the death', 'not ordered to the death'], hasTarek: ['Tarek is in the house', 'Tarek is not in the house'], hasVaelen: ['Vaelen is in the house', 'Vaelen is not in the house'], hasSolace: ['Solace-4 is in the house', 'Solace-4 is not in the house'], oppName: ["opponent's name known", 'name not known'], 'spareCount >= 2': ['spared two or more', 'first time spared'], 'spareCount === 2': ['exactly the second time', 'third time or more'], plotActive: ['rebellion running', 'no rebellion'], plotReady: ['the rising is ready', 'otherwise'],
  names: ['you have fighters', 'the yard is empty'], hidden: ['a courier is hidden here', 'no one hidden'], 'hurtCount === 0': ['no one is hurt', 'someone is hurt'], rebel: ['a rebel is in the house', 'no rebel in the house'], 'favor < 0': ['Favour lost', 'otherwise'], 'r.sparedForBlood': ['spared someone against the crowd', ''], 'r.spared': ['spared someone', ''], 'r.spared > 1': ['more than once', 'once'], 'r.released': ['freed a fighter', ''], 'r.killed >= 3': ['killed three or more', ''], 'r.killed': ['ordered a kill', ''], 'r.killed > 1': ['more than once', 'once'], 'r.morale !== null': ['', ''], 'r.morale >= 70': ['happy fighters', ''], 'r.morale < 40': ['miserable fighters', ''], 'heard.length': ['', 'nothing known about you'], kind: ['you have been kind', 'otherwise'], confessed: ['after the confession', 'before the confession'], watched: ['the palace is watching', ''], "(run.plot?.suspicion ?? 0) >= 40": ['the palace is watching', ''],
  'nextWant.test?.(run, f)': ['already done', ''], 'opened.length': ['new buildings open', 'none open'], '(run.liaisonOffers ?? []).length > 1': ['more than one', 'one'], 'run?.plot?.hidden': ['a courier is hidden here', 'no one hidden'], "key === 'ask_past'": ['their past', 'other topics'], entry: ['', ''], "feelingScore(opts.before) > 0": ['liked the question', ''], isCompleted: ['done', 'refused'], 'r.killed >= 3 && !r.spared': ['', ''], 'r.morale !== null && r.morale >= 70': ['', ''], 'run?.favorDebt?.owed': ['you owe the palace', 'no debt'] };
const said = (x) => { if (x.key !== undefined) return KEYS[x.s] ? KEYS[x.s](x.key) : (unlabelled.add('key ' + x.s), x.key); if (/^ready\(/.test(x.s)) return x.neg ? '' : 'first time this month'; if (!SAY[x.s]) { unlabelled.add('cond ' + x.s); return (x.neg ? 'not: ' : '') + x.s; } return SAY[x.s][x.neg ? 1 : 0]; };
const conds = (c) => [...new Set(c.map(said).filter(Boolean))];
const variants = (list, ctx) => { const seen = new Set(); return list.filter((x) => isStr(x.n)).map((x) => text(x, ctx)).filter((t) => { const k = t && t.t + JSON.stringify(t.c); if (!t || seen.has(k)) return false; seen.add(k); return texts[t.t].v !== '' || false; }); };
function effects(list, ctx) {
  const o = [];
  const one = (b, who) => { for (const p of b.n.properties) {
    if (p.type === 'SpreadElement') { for (const x of val(p.argument, b.sc, ctx, b.c)) if (x.n.type === 'ObjectExpression') one(x, who); continue; }
    const k = p.key.name ?? p.key.value;
    if (k === 'byCoreId') { for (const q of p.value.properties) one({ n: q.value, sc: b.sc, c: b.c }, q.key.name); continue; }
    for (const x of val(p.value, b.sc, ctx, b.c)) {
      if (isNum(x.n)) { const id = ids.get(x.n); nums[id] = { id, file: x.n._m.file, line: x.n.loc.start.line, start: x.n.start, end: x.n.end, v: Number(srcOf(x.n).replace(/\s/g, '')) }; o.push({ k, t: id, c: conds(x.c), ...(who ? { who } : {}) }); }
      else o.push({ k, f: x.n.type === 'Literal' ? String(x.n.value) : 'this request', c: conds(x.c) });
    } } };
  for (const b of list) if (b.n.type === 'ObjectExpression') one(b);
  return o;
}
const NARR = (() => { const r = T.top.NARRATION_PREFIX_RE; return new RegExp(r.regex.pattern, r.regex.flags); })();
const narrates = (id) => { const v = texts[id].v; return NARR.test(v) || v.startsWith('{name} ') || /^"[^"]+"\s*(?:he|she|they|Tarek|Varok|Vaelen|Solace-4|Unit-91|Kaeso|Lyra|Galen-VII)\s/i.test(v); };

// ---- choices
const AS_TOPIC = { ask_arena: 0, ask_room: 1, ask_past: 2 };
function topicChoices(topic, ctx) { // the everyday questions are assembled from shared tables
  const sc = tops[T.file]; const vk = ctx.as.coreId ?? null; const spec = T.top.HUB_TOPIC_REPLIES.properties.find((p) => p.key.name === topic).value;
  const g = (o, k) => o.properties.find((p) => (p.key.name ?? p.key.value) === k)?.value;
  const taste = (v, tone) => { const t = g(T.top.HUB_TONE_TASTE, v); return g(t, 'likes').value === tone ? 'like' : g(t, 'dislikes').value === tone ? 'dislike' : ''; };
  const voices = vk ? [vk] : ['aux_human', 'aux_basa', 'aux_orc', 'aux_android', 'aux_elf', 'aux_vampire'];
  const cc = (v) => (vk ? [] : [{ s: 'f?.kind', key: v.slice(4) }]);
  const line = (tone) => variants(voices.map((v) => { const a = g(g(T.top.HUB_TONE_LINES, v), tone).elements; return { n: a[Math.min(AS_TOPIC[topic], a.length - 1)], sc, c: cc(v) }; }), ctx);
  const probe = variants(voices.map((v) => ({ n: g(T.top.HUB_PROBE_LINES, v).elements[AS_TOPIC[topic]], sc, c: cc(v) })), ctx);
  const leaf = (k, tone) => ({ key: g(g(spec, k), 'id').value, label: variants([{ n: g(g(spec, k), 'label'), sc, c: [] }], ctx), fx: [], tone: vk ? [tone, taste(vk, tone)] : [tone, ''], resp: tone === 'curious' ? [] : line(tone), rs: '' });
  const pr = leaf('probe', 'curious'); pr.resp = []; pr.fu = { text: probe, s: '', choices: [leaf('probeWarm', 'warm'), leaf('probeBlunt', 'blunt')] };
  return [leaf('warm', 'warm'), pr, leaf('blunt', 'blunt')];
}
function choices(node, sc, ctx, base = []) {
  if (node.type === 'CallExpression' && node.callee.name === 'hubTopicReplies') return topicChoices(node.arguments[2].value, ctx);
  return items(node, sc, ctx, base).map((b) => {
    if (b.n.type !== 'ObjectExpression') return null; const P = (k) => prop(b, k, ctx);
    const o = { key: P('id')[0].n.value, label: variants(P('label'), ctx), fx: effects(P('effects'), ctx), resp: [], rs: '', c: conds(b.c.slice(base.length)) };
    const rawResp = b.n.properties.find((p) => p.key?.name === 'responseText')?.value;
    const LINK = { stuck_check: 'stuck2', summons_before: 'summons_before' };
    if (LINK[o.key]) o.link = LINK[o.key].replace(/_/g, '-'); else if (rawResp) o.resp = variants(P('responseText'), ctx);
    if (P('responseSpeaker').some((x) => x.n.value === 'narrator') || (o.resp[0] && narrates(o.resp[0].t))) o.rs = 'narrator';
    const lk = variants(P('lockReason'), ctx); if (lk.length) o.lock = lk;
    const fu = b.n.properties.find((p) => p.key?.name === 'followUp')?.value;
    if (fu?.type === 'CallExpression') o.link = fu.arguments[0].value.replace(/_/g, '-');
    else if (fu) { const f = val(fu, b.sc, ctx, b.c)[0]; const ft = variants(prop(f, 'text', ctx), ctx); o.fu = { text: ft, s: ft[0] && narrates(ft[0].t) ? 'narrator' : '', choices: choices(f.n.properties.find((p) => p.key.name === 'choices').value, f.sc, ctx, f.c) }; }
    return o;
  }).filter(Boolean);
}
function tree(call, ctx) {
  const base = openPath(call.path, ctx, []); if (!base) return null;
  const root = { n: call.obj, sc: call.sc, c: base }; const P = (k) => prop(root, k, ctx); const raw = (k) => call.obj.properties.find((p) => p.key.name === k)?.value;
  const beats = []; const lead = variants(P('leadText'), ctx); if (lead.length) beats.push({ s: 'narrator', text: lead });
  if (raw('extraBeats')) for (const b of items(raw('extraBeats'), call.sc, ctx, base)) beats.push({ s: prop(b, 'speaker', ctx)[0].n.value, text: variants(prop(b, 'text', ctx), ctx) });
  const sp = P('fighterSpeaker').map((x) => x.n.value).filter(Boolean); beats.push({ s: sp[0] ?? '', ...(sp[1] ? { s2: sp[1] } : {}), text: variants(P('fighterText'), ctx) });
  const cn = raw('choices'); return { title: variants(P('title'), ctx), beats, choices: choices(cn, call.sc, ctx, base), base: conds(base) };
}

// ---- scenes
const scenes = []; const add = (o) => { o.id = o.id.replace(/_/g, '-').toLowerCase(); if (o.parts.some((p) => p.beats.some((b) => b.text.length) || p.choices?.length)) scenes.push(o); };
const PEOPLE = [['unit91', 'human'], ['basa', 'basa'], ['orc', 'orc'], ['android', 'android'], ['elf', 'elf'], ['recruit', null]];
const build = (fn, as, over, sceneId, pick) => { const ctx = { as, over, sceneId }; return A(T, fn).calls.filter((c, i) => !pick || pick(c, i)).map((c) => tree(c, ctx)).filter(Boolean); };
const wantsOf = (w) => T.top.CORE_WANTS.properties.find((p) => p.key.name === w)?.value.elements ?? [];
const pv = (o, k) => o.properties.find((p) => (p.key.name ?? p.key.value) === k)?.value;
for (const [who, kind] of PEOPLE) {
  const core = who === 'recruit' ? null : who; const me = { coreId: core, staff: false }; if (!core) me.entry = false; if (kind) me['f?.kind'] = kind;
  const S = (key, group, name, fn, as = {}, o = {}) => add({ id: `${who}-${key}`, who, group, name, when: o.when ?? '', parts: build(fn, { ...me, ...as }, o.over, o.sid).slice(0, o.max ?? 9) });
  S('hub', 'Everyday talk', 'Greeting', 'buildHubOrTopicScene', { topicId: 'hub' }, { when: 'Whenever you open a conversation' });
  S('ask_arena', 'Everyday talk', 'Ask about the arena', 'buildHubOrTopicScene', { topicId: 'ask_arena' }, { when: 'Any time; the reward returns after four weeks' });
  S('ask_room', 'Everyday talk', 'Ask about their quarters', 'buildHubOrTopicScene', { topicId: 'ask_room' }, { when: 'Any time; the reward returns after four weeks' });
  S('ask_past', 'Everyday talk', 'Ask about their past', 'buildHubOrTopicScene', { topicId: 'ask_past' }, { when: 'Any time; rewarded once' });
  wantsOf(who).forEach((w, i) => { const over = { item: w }; const settled = { isCompleted: true };
    const part = (name, as) => build('buildWantScene', { ...me, ...as }, over).map((p) => ({ ...p, name }));
    const met = "item.test?.(run, f)"; const old = 'isCompleted || isRefused';
    add({ id: `${who}-want${i + 1}`, who, group: 'Personal requests', name: pv(w, 'title').value, when: `Request ${i + 1} of ${wantsOf(who).length}`,
      parts: [...part('They ask', { mode: 'asked', [old]: false, [met]: false }), ...part('It is already done when they ask', { mode: 'asked', [old]: false, [met]: true }), ...part('You did it', { mode: 'fulfilled' }), ...part('You refused or ran out of time', { mode: 'refused' }), { name: 'How the request is listed', title: [], choices: [], beats: [['title', 'Title'], ['label', 'Short label'], ['goal', 'Goal']].map(([k, n]) => ({ s: 'label', where: n, text: variants(val(pv(w, k), tops[T.file], { as: me }), { as: me }) })) }] }); });
  S('first_win', 'After a bout', 'First fight won', 'buildFirstFightScene', { won: true }, { sid: 'first_fight_win' });
  S('first_loss', 'After a bout', 'First fight lost', 'buildFirstFightScene', { won: false }, { sid: 'first_fight_loss' });
  S('tourney_win', 'After a bout', 'Tournament won', 'buildTourneyScene', { won: true });
  S('tourney_loss', 'After a bout', 'Tournament lost', 'buildTourneyScene', { won: false });
  S('mercy_kill', 'After a bout', 'You ordered a kill', 'buildMercyScene', { isKill: true });
  S('mercy_spare', 'After a bout', 'You spared the loser', 'buildMercyScene', { isKill: false });
  S('champion', 'After a bout', 'Crowned Champion', 'buildCrownedChampionScene');
  S('peer_champ', 'After a bout', 'A housemate is crowned too', 'buildPeerCrownedScene', { isChamp: true }, { when: 'They already hold a title' });
  S('peer_none', 'After a bout', 'A housemate is crowned, not them', 'buildPeerCrownedScene', { isChamp: false }, { when: 'They hold no title' });
  for (const [i, n] of [[1, 'Stuck: first talk'], [2, 'Stuck: second talk'], [3, 'Stuck: the oath']]) S(`stuck${i}`, 'Stuck in an arena', n, 'buildStuckScene', { cleanStage: i }, { sid: `stuck_t1_stage${i}`, when: 'The house has not beaten the Boss' });
  for (const [k, n] of [['before', 'Before the summons'], ['after_win', 'Summons won'], ['after_survive', 'Lasted three rounds'], ['after_loss', 'Summons lost, alive'], ['after_ally_died', 'A housemate died there']]) S(`summons_${k}`, "The Emperor's summons", n, 'buildSummonsScene', { subType: k }, { sid: `summons_${k}` });
  for (const [k, n] of [['watch', 'Watchers at the gate'], ['informer', 'An informer nearby'], ['cold', 'Warrants in the dark']]) S(`suspicion_${k}`, 'The rebellion', n, 'buildSuspicionScene', { normLevel: k }, { when: 'Palace suspicion rises' });
  S('call_accepted', 'The rebellion', 'You answered the chalk mark', 'buildRebelScene', { subType: 'call_accepted', accepted: true });
  S('call_refused', 'The rebellion', 'You scrubbed it off', 'buildRebelScene', { subType: 'call_refused', accepted: false });
  S('call_betrayed', 'The rebellion', 'You sold the names', 'buildRebelScene', { subType: 'call_betrayed' });
  if (core === 'orc' || core === 'elf') S('schism', 'The rebellion', 'Varok and Vaelen clash', 'buildRebelScene', { subType: 'orc_elf_schism' }, { when: 'Both are in the house' });
  if (core) for (const p of T.top.CORE_BOND_TREES.properties) { const e = p.value; const pair = pv(e, 'pair').elements.map((x) => x.value); if (!pair.includes(core)) continue; const other = pair.find((x) => x !== core);
    const b = (g) => build('buildBondScene', { ...me, isGrief: g, '!isGrief && entry': !g, 'isGrief && entry': g }, { entry: e }); add({ id: `${who}-bond_${other}`, who, group: 'Friendships', name: pv(e, 'title').value, other, when: 'They become friends', parts: [...b(false).map((x) => ({ ...x, name: 'They become friends' })), ...b(true).map((x) => ({ ...x, name: 'The other one dies' }))] }); }
  if (!core) { S('bond', 'Friendships', 'A new friendship', 'buildBondScene', { isGrief: false }, { over: { entry: null } }); S('grief', 'Friendships', 'A friend dies', 'buildBondScene', { isGrief: true }, { over: { entry: null } }); }
  const bb = "rawId.startsWith('building_built_')";
  S('building', 'The estate', 'A new building', 'buildBuildingOrDecorScene', { [bb]: true });
  S('decor', 'The estate', 'New furniture', 'buildBuildingOrDecorScene', { [bb]: false, isDisliked: false, showKeepsakeUnlock: false });
  S('decor_bad', 'The estate', 'Furniture they hate', 'buildBuildingOrDecorScene', { [bb]: false, isDisliked: true, showKeepsakeUnlock: false });
  if (core) S('keepsake', 'The estate', 'Their keepsake awakens', 'buildBuildingOrDecorScene', { [bb]: false, isDisliked: false, showKeepsakeUnlock: true });
  S('hades', 'Death and return', 'Brought back by Hades', 'buildHadesOrVulcanScene', { isHades: true });
  S('vulcan', 'Death and return', 'Someone is raised by Vulcan', 'buildHadesOrVulcanScene', { isHades: false, isSelfHollow: false });
  S('hollow', 'Death and return', 'They were raised by Vulcan', 'buildHadesOrVulcanScene', { isHades: false, isSelfHollow: true });
}
const STAFF_NAMES = { staff_trainer_informer: 'Late-night tallies', staff_trainer_fighters: 'How the roster is shaping up', staff_trainer_past: 'His frontier service', staff_doctor_spike: 'Hades and Vulcan', staff_doctor_stranger: 'After curfew', staff_steward_cast: 'His files on the roster', staff_steward_aria: 'The humming' };
{ const seen = {}; A(T, 'buildStaffScene').calls.forEach((c, i) => {
  const sp = c.path.map((p) => srcOf(p.t) + (p.neg ? '!' : '')); const who = sp.includes("staff.staffKey === 'trainer'") ? 'trainer' : sp.includes("staff.staffKey === 'doctor'") ? 'doctor' : 'steward';
  const tp = sp.map((s) => s.match(/resolvedTopic === '(\w+)'$/)?.[1]).filter(Boolean)[0]; const vac = sp.includes('isTrainerDismissed(run)');
  const as = { coreId: who, 'staff.staffKey': who }; as.resolvedTopic = tp ?? 'main'; as['isTrainerDismissed(run)'] = vac; as["topicId === 'hub'"] = false;
  const p = tree(c, { as }); if (!p) return; 
  const name = vac ? 'Post vacant' : tp ? STAFF_NAMES[tp] : { trainer: 'The training yard', doctor: 'The infirmary', steward: 'The ledger' }[who]; const key = tp ?? (vac ? 'vacant' : 'main'); const k = `${who}-${key.replace(/^staff_\w+?_/, '')}`; seen[k] = (seen[k] ?? 0) + 1;
  const plotNo = sp.includes('!plotActive'); add({ id: seen[k] > 1 ? `${k}${seen[k]}` : k, who, group: 'Conversations', name: name + (plotNo ? ' (no rebellion)' : ''), when: tp || vac ? '' : 'The default topic', parts: [p] });
}); }
// Palace and rebel scenes: plain lists of beats
function beats(list, ctx) { return list.map((b) => { if (b.n.type !== 'ObjectExpression') return null; const sp = prop(b, 'speaker', ctx)[0].n.value; const o = { s: sp, text: variants(prop(b, 'text', ctx), ctx) }; if (b.c.length) o.c = conds(b.c);
  const r = b.more ?? prop(b, 'replies', ctx)[0]; if (r.n.type === 'ArrayExpression') o.replies = items(r.n, r.sc, ctx).map((x) => ({ key: '', label: variants(prop(x, 'label', ctx), ctx), fx: [], resp: [], then: beats(items(x.n.properties.find((p) => p.key.name === 'then').value, x.sc, ctx), ctx) })); return o; }).filter((b) => b && b.text.length); }
const flat = (bs) => { const last = bs.findIndex((b) => b.replies); const parts = [{ title: [], beats: last < 0 ? bs : bs.slice(0, last + 1), choices: last < 0 ? [] : bs[last].replies }]; parts[0].beats.forEach((b) => delete b.replies); if (last >= 0 && last < bs.length - 1) parts.push({ name: 'Then', title: [], beats: bs.slice(last + 1), choices: [] }); return parts; };
const dt = tops[D.file]; const arr = (n, as = {}) => flat(beats(items(n, dt, { as }), { as }));
const PAL = [['opening', 'The first morning', 'The first thing a new player sees'], ['firstBoss', 'After your first Boss', 'Your first win over a Boss'], ['tribute', "Gallo's winter tribute", 'After the first winter'], ['lowFavor', "Vane's warning", 'Favour runs low'], ['grand', 'Meeting the Emperor', 'Before the Grand Tournament']];
for (const [k, n, w] of PAL) add({ id: `palace-${k.toLowerCase()}`, who: 'palace', group: 'Visits', name: n, when: w, parts: arr(pv(D.top.SCENES, k)) });
{ const a = A(D, 'returnScene'); const e = a.root.v.get('beats'); const bs = (k) => beats(e.push.filter((p) => srcOf(p.path[0].t).includes(`"${k}"`)).flatMap((p) => val(p.node, scopeOf(a, p), { as: {} })), { as: {} });
  function scopeOf(a2) { const s = new Scope(a2.root); const f = D.top.returnScene.body.body.find((x) => x.type === 'IfStatement').consequent.body[0].declarations[0]; s.v.set('say', { defs: [{ path: [], node: f.init }], push: [] }); return s; }
  scenes.find((s) => s.id === 'palace-grand').parts.push({ name: 'If the rising is ready, on the way out', title: [], beats: bs('grand'), choices: [] }); scenes.find((s) => s.id === 'palace-lowfavor').parts.push({ name: 'If the palace suspects you', title: [], beats: bs('lowFavor'), choices: [] }); }
for (const [f, n] of [['demandMetScene', 'A palace demand is met'], ['demandMissedScene', 'A palace demand is missed']]) { const r = A(D, f).rets[0]; add({ id: `palace-${f.toLowerCase()}`, who: 'palace', group: 'Demands', name: n, when: '', parts: flat(beats(items(r.node, r.sc, { as: {} }), { as: {} })) }); }
const ENDN = { loyalist: 'Won, the rebels gone', grand: 'Won the Grand Tournament', coup: 'The coup succeeds', martyr: 'The rising fails', treason: 'Caught as a traitor', favour: 'Favour runs out', broke: 'No fighters, no money', revolt: 'Your fighters revolt' };
for (const p of D.top.ENDING_SCENES.properties) { const k = p.key.name; const l = pv(A(D, 'endingLeadIn').root.v.get('lines').defs[0].node, k); const parts = arr(p.value); if (isStr(l)) parts[0].beats.unshift({ s: 'narrator', text: variants([{ n: l, sc: A(D, 'endingLeadIn').root, c: [] }], { as: {} }) }); add({ id: `palace-end-${k}`, who: 'palace', group: 'Endings', name: ENDN[k], when: 'The career ends', parts }); }
{ const r = A(D, 'rebelScene').rets[0]; add({ id: 'rebel-confession', who: 'rebel', group: 'The rising', name: 'The confession', when: 'The first political prisoner trusts you', parts: flat(beats(items(r.node, r.sc, { as: {} }), { as: {} })) });
  for (const [k, n] of [['favours', 'Small favours'], ['cause', 'The plan'], ['ready', 'It is ready']]) { const q = A(D, 'rebelStageScene').rets[0]; const ctx = { as: { stage: k, 'replies && lines.length': true } }; add({ id: `rebel-${k}`, who: 'rebel', group: 'The rising', name: n, when: 'As the plot moves on', parts: flat(beats(items(q.node, q.sc, ctx), ctx)) }); } }

// ---- anything the trees did not reach, so no line is missing from the page
const SKIP = /^(PERSONAL_TRAITS|LORE_KEEPSAKES|ESTATE_STAFF|SPEAKERS|DECOR_LABELS|BUILDING_LABELS|ARENA_NAMES|applyDialogueChoice|inferReplySpeaker|resolveChoicePath|arenaLabelMid|NARRATION_PREFIX_RE)$/;
const left = {}; const used = new Set(); const inner = new Set();
for (const [id, i] of nodeInfo) if (i.n.type === 'TemplateLiteral' && texts[id]) (function w(n) { if (!n?.type) return; if (isStr(n) && n !== i.n) inner.add(ids.get(n)); for (const [, v] of kids(n)) if (!Array.isArray(v)) { if (v.type && !['_m', '_an', 'loc'].includes(v)) w(v); } else v.forEach(w); })({ type: 'x', e: i.n.expressions });
for (const [id, i] of nodeInfo) { if (!isStr(i.n) || texts[id] || inner.has(id) || SKIP.test(i.fn)) continue; const s = srcOf(i.n); if (s.length < 15 || !/\s/.test(s)) continue; (left[i.fn] ??= []).push([id, i]); }
const LEFT = process.env.SHOWLEFT; if (LEFT) for (const [f, l] of Object.entries(left)) console.log(f, l.map(([, i]) => `${i.n.loc.start.line} ${i.p.slice(-2).join('.')}: ${srcOf(i.n).slice(0, 90)}`).join('\n   '));
const MORE = { getHubTopics: 'Topics you can pick', reactionLine: 'How a reply landed', stewardNews: "Galen-VII's news", CORE_COMPANIONS: 'Companion biographies', titleForMilestone: 'Scene titles' };
const DULL = /^(Your gladiator|Your champion|our housemate|their comrade|the Revenant)$/; const ARENAW = { win: 'won', loss: 'lost' }; const pool = [];
for (const [f, l] of Object.entries(left)) {
  const rows = l.filter(([, i]) => !/^`[\w$]+_[^ ]*`?$|^`\$\{[^ ]*\}?_|^`(n3|bond|tourney)_/.test(srcOf(i.n)) && !DULL.test(i.n.value ?? '') && !(f === 'CORE_COMPANIONS' && i.p.at(-1) !== 'bio') && !/^(loreFlag|item)$/.test(i.p.at(-1) ?? '')).map(([, i]) => ({ s: 'label', where: f === 'CORE_COMPANIONS' ? i.p[0] : '', text: variants([{ n: i.n, sc: A2(f), c: [] }], { as: {} }) }));
  if (!MORE[f]) { pool.push(...rows); continue; } add({ id: `other-${f.toLowerCase()}`, who: 'other', group: 'Shared wording', name: MORE[f], when: '', parts: [{ title: [], choices: [], beats: rows }] });
}
add({ id: 'other-fallbacks', who: 'other', group: 'Shared wording', name: 'Fallback lines', when: 'Rarely seen: used when nothing more specific fits', parts: [{ title: [], choices: [], beats: pool }] });
function A2(f) { const m = T.top[f] ? T : D; return m.top[f].type === 'FunctionDeclaration' ? A(m, f).root : tops[m.file]; }

// ---- write
for (const t of Object.values(texts)) delete t._parts;
fs.mkdirSync(out, { recursive: true }); const rows = (a) => '[\n' + a.map((x) => JSON.stringify(x)).join(',\n') + '\n]\n';
fs.writeFileSync(path.join(out, 'scenes.json'), rows(scenes)); fs.writeFileSync(path.join(out, 'lines.json'), rows([...Object.values(texts), ...Object.values(nums).map((n) => ({ ...n, num: 1 }))]));
const { npcPortrait } = await import(pathToFileURL(path.join(repo, 'src/ui/portrait.js')));
const faces = {}; for (const k of Object.keys(real.CORE_COMPANIONS)) faces[k] = npcPortrait(k, 64);
for (const k of ['emperor', 'rightHand', 'taxCollector', 'steward', 'trainer', 'doctor', 'prefect']) faces[k] = npcPortrait(k, 64);
fs.writeFileSync(path.join(out, 'faces.json'), rows(Object.entries(faces)));
const commit = execSync('git rev-parse --short HEAD', { cwd: repo }).toString().trim(); fs.writeFileSync(path.join(out, 'meta.json'), JSON.stringify([{ commit }]));
console.log(scenes.length, 'scenes', Object.keys(texts).length, 'texts', Object.keys(nums).length, 'numbers'); console.log([...unlabelled].join('\n'));
console.log('empty parts:', scenes.filter((s) => s.parts.some((p) => p.beats.some((b) => !b.text.length))).map((s) => s.id).join(' '));
if (process.env.DUMP) for (const s of scenes.filter((x) => new RegExp(process.env.DUMP).test(x.id))) dump(s);
function dump(s) { const tv = (l) => l.map((x) => (x.c.length ? '[' + x.c.join(', ') + '] ' : '') + texts[x.t].v + (x.p ? ' ' + JSON.stringify(Object.fromEntries(Object.entries(x.p).map(([k, v]) => [k, tv(v)]))) : '')).join('\n      | '); const ch = (l, d) => { for (const c of l) { console.log(d + '> ' + tv(c.label) + ' {' + c.fx.map((f) => (f.who ? f.who + ':' : '') + f.k + ' ' + (f.t ? nums[f.t].v : f.f) + (f.c.length ? '(' + f.c + ')' : '')).join(', ') + '}' + (c.tone ? c.tone : '') + (c.link ? ' -> ' + c.link : '') + (c.lock ? ' LOCK ' + tv(c.lock) : '')); if (c.resp.length) console.log(d + '  = ' + (c.rs || 'them') + ': ' + tv(c.resp)); if (c.then) c.then.forEach((b) => console.log(d + '  = ' + b.s + ': ' + tv(b.text))); if (c.fu) { console.log(d + '  ? ' + tv(c.fu.text)); ch(c.fu.choices, d + '    '); } } }; console.log('\n#### ' + s.id + ' | ' + s.name + ' | ' + s.when); for (const p of s.parts) { console.log('-- ' + (p.name ?? '') + ' «' + tv(p.title) + '»'); for (const b of p.beats) console.log('  ' + (b.s || 'them') + (b.where ? '/' + b.where : '') + (b.c ? '(' + b.c + ')' : '') + ': ' + tv(b.text)); ch(p.choices, '   '); } }
