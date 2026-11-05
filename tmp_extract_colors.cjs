const fs = require('fs');
const content = fs.readFileSync('src/index.css', 'utf8');
const matches = content.match(/#[0-9a-fA-F]{3,6}/g);
const counts = {};
if (matches) {
    matches.forEach(m => { m = m.toLowerCase(); counts[m] = (counts[m] || 0) + 1; });
    Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 30).forEach(([k, v]) => console.log(`${k}: ${v}`));
}
