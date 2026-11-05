import fs from 'fs';

const rawDataStr = fs.readFileSync('c:/Users/BBT/Downloads/Changes_Web/dextro.co.in-New/dextro-co-in/src/data/servicesDataFormatted.json', 'utf8');
const newData = JSON.parse(rawDataStr);

const currentFileStr = fs.readFileSync('c:/Users/BBT/Downloads/Changes_Web/dextro.co.in-New/dextro-co-in/src/components/ParentsServices.jsx', 'utf8');

// I will re-parse the services array. Wait, currentFileStr is already mangled by the previous script?
// no, let me just fix the mangled string directly!
let fixedStr = currentFileStr.replace(/imageBgClass:\s*",\s*bullets:\s*(\[.*?\]),",/g, 'imageBgClass: "",\n        bullets: $1,');

fs.writeFileSync('c:/Users/BBT/Downloads/Changes_Web/dextro.co.in-New/dextro-co-in/src/components/ParentsServices.jsx', fixedStr);
console.log('Successfully fixed ParentsServices.jsx');
