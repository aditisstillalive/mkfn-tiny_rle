// Run-length encoder: reads /input/<id>.in (T, then T lines of A-Z), writes /output/<id>.out.
const fs = require('fs');
const id = fs.readdirSync('/input')[0];
const lines = fs.readFileSync('/input/' + id, 'utf8').split('\n');
const t = +lines[0];
const out = [];
for (let k = 1; k <= t; k++) {
  const s = lines[k];
  let enc = '';
  for (let i = 0, j; i < s.length; i = j) {
    for (j = i; s[j] === s[i]; j++);
    enc += j - i + s[i];
  }
  out.push(enc);
}
fs.writeFileSync('/output/' + id.replace('.in', '.out'), out.join('\n'));
