// Sinh tokens.css từ tokens.json. Chạy: node design-tokens/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const tokens = JSON.parse(readFileSync(new URL('tokens.json', import.meta.url), 'utf8'));
const PREFIX = '--wt-';
const slug = (s) => s.toLowerCase().replace(/%/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Trải cây JSON thành danh sách phẳng: "semantic.bg.brand.primary" -> token
const flat = new Map();
(function walk(node, path) {
  if ('$value' in node) return flat.set(path.join('.'), node);
  for (const [k, v] of Object.entries(node)) if (!k.startsWith('$')) walk(v, [...path, k]);
})(tokens, []);

const aliasOf = (v) => (typeof v === 'string' && v.match(/^\{(.+)\}$/)?.[1]) || null;
const fail = (msg) => { throw new Error(msg); };
const get = (path) => flat.get(path) ?? fail(`Không tìm thấy token "${path}"`);
// Giá trị cuối cùng của token ở một mode (default hoặc night)
const resolve = (path, mode = 'default') => {
  const t = get(path);
  const v = (mode !== 'default' && t.$extensions?.modes?.[mode]?.$value) || t.$value;
  const a = aliasOf(v);
  return a ? resolve(a, mode) : v;
};
// Tên biến CSS bỏ tên bộ ở đầu: semantic.bg.brand.primary -> --wt-bg-brand-primary
const cssName = (path) => PREFIX + path.split('.').slice(1).map(slug).join('-');
const cssValue = (v) => { const a = aliasOf(v); if (a) { get(a); return `var(${cssName(a)})`; } return v; };

const out = { palette: [], dimension: [], typography: [], semantic: [] };
const night = [];
const classes = [];
const seen = new Map();

for (const [path, t] of flat) {
  const set = path.split('.')[0];
  if (set === 'textStyle') {
    const v = t.$value;
    classes.push(`.wt-${slug(path.split('.').slice(1).join('-'))} { font: ${v.fontWeight} ${v.fontSize}/${v.lineHeight} var(--wt-font-red-hat-display-font-family);${v.textTransform ? ` text-transform: ${v.textTransform};` : ''} }`);
    continue;
  }
  if (set === 'effect') {
    const r = parseFloat(t.$value.radius);
    // Figma ghi bán kính blur gấp đôi giá trị blur() của CSS
    classes.push(`.wt-effect-${slug(path.split('.')[1])} { backdrop-filter: blur(${r / 2}px); -webkit-backdrop-filter: blur(${r / 2}px); }`);
    continue;
  }
  const mix = t.$extensions?.mix;
  if (mix) {
    const want = resolve(aliasOf(mix.color)).slice(0, 7) + Math.round(mix.opacity * 255).toString(16).padStart(2, '0');
    if (want !== t.$value) fail(`${path}: ghi ${t.$value} nhưng màu gốc + độ mờ ra ${want}`);
  }
  const name = cssName(path);
  if (seen.has(name)) fail(`Trùng tên ${name}: ${seen.get(name)} và ${path}`);
  seen.set(name, path);
  let value = cssValue(t.$value);
  if (t.$type === 'fontFamily') value = `"${t.$value}", system-ui, sans-serif`;
  out[set].push(`  ${name}: ${value};`);
  const n = t.$extensions?.modes?.night;
  if (n) night.push(`  ${name}: ${cssValue(n.$value)};`);
}

const css = `/* Tự sinh từ tokens.json bằng build.mjs. Đừng sửa tay. */\n:root {\n`
  + Object.entries(out).map(([set, l]) => `  /* ${set} */\n${l.join('\n')}`).join('\n\n')
  + `\n}\n\n/* Mode night của bộ Semantic Tokens: đặt data-theme="night" trên <html>. */\n[data-theme="night"] {\n${night.join('\n')}\n}\n`
  + `\n/* textStyle, effect */\n${classes.join('\n')}\n`;
writeFileSync(new URL('tokens.css', import.meta.url), css);
console.log(`tokens.css: ${seen.size} biến, ${night.length} biến mode night, ${classes.length} class`);
