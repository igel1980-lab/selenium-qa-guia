// Resaltado mínimo de Python (sin dependencias, funciona sin conexión).
const KW = new Set('False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield'.split(' '));
const BUILTIN = new Set('print len range int str list dict set tuple self super isinstance enumerate open'.split(' '));

export function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const TOKEN = /(#[^\n]*)|([fFrRbB]?(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'))|(@[\w.]+)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g;

export function highlight(code, lang = 'python') {
  if (lang !== 'python') return escapeHtml(code);
  let out = '';
  let last = 0;
  code.replace(TOKEN, (m, com, str, deco, num, word, idx) => {
    out += escapeHtml(code.slice(last, idx));
    last = idx + m.length;
    const e = escapeHtml(m);
    if (com) out += `<span class="t-com">${e}</span>`;
    else if (str) out += `<span class="t-str">${e}</span>`;
    else if (deco) out += `<span class="t-deco">${e}</span>`;
    else if (num) out += `<span class="t-num">${e}</span>`;
    else if (KW.has(word)) out += `<span class="t-kw">${e}</span>`;
    else if (BUILTIN.has(word)) out += `<span class="t-bi">${e}</span>`;
    else if (/^[A-Z]/.test(word)) out += `<span class="t-cls">${e}</span>`;
    else out += e;
    return m;
  });
  return out + escapeHtml(code.slice(last));
}
