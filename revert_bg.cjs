const fs = require('fs');
const fn = 'd:/Wallpaper/clonev2/clonev2/react-app/src/index.css';
let content = fs.readFileSync(fn, 'utf8');
content = content.replace(/#ffffff/ig, '#f4f2ec');
fs.writeFileSync(fn, content);
console.log('done reverting bg');
