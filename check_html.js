// Run before you publish:   node check_html.js Bolas_Stock_Suite_updated.html
// Finds JavaScript mistakes (like a cut-off line) that would silently switch off a whole feature.
const fs = require('fs'), vm = require('vm');
const file = process.argv[2] || 'Bolas_Stock_Suite_updated.html';
const html = fs.readFileSync(file, 'utf8');
const re = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi;
let m, n = 0, bad = 0;
while ((m = re.exec(html))) {
  n++;
  const startLine = html.slice(0, m.index).split('\n').length;
  try { new vm.Script(m[1], { filename: file }); }
  catch (e) {
    bad++;
    const at = (e.stack.match(/:(\d+)\n/) || [])[1];
    console.log('✗ Script block #' + n + ' (starts at line ' + startLine + '): ' + e.message + (at ? '  → about line ' + (startLine + Number(at) - 1) : ''));
  }
}
console.log(bad ? '\n' + bad + ' problem(s) found — do NOT publish yet.' : '✓ All ' + n + ' script blocks are valid.');
process.exit(bad ? 1 : 0);
