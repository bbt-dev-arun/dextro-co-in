const fs = require('fs');
const fn = 'd:/Wallpaper/clonev2/clonev2/react-app/src/index.css';
let content = fs.readFileSync(fn, 'utf8');
content = content.replace(/#f4f2ec/ig, '#ffffff');
fs.writeFileSync(fn, content);
console.log('done replacing');
