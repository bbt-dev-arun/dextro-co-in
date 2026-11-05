const fs = require('fs');

// 1. Fix index.css gradients
const cssPath = 'src/index.css';
let cssContent = fs.readFileSync(cssPath, 'utf8');

// The original gradient was: linear-gradient(135deg, #a855f7 0%, #6366f1 100%)
// Or similar purple/indigo mix. Let's find all purple-like linear gradients
cssContent = cssContent.replace(/linear-gradient\([^)]*a855f7[^)]*\)/gi, 'linear-gradient(135deg, #1C3B87 0%, #C49B47 100%)');
cssContent = cssContent.replace(/linear-gradient\([^)]*6366f1[^)]*\)/gi, 'linear-gradient(135deg, #1C3B87 0%, #C49B47 100%)');
cssContent = cssContent.replace(/linear-gradient\([^)]*9543ff[^)]*\)/gi, 'linear-gradient(135deg, #1C3B87 0%, #C49B47 100%)');
cssContent = cssContent.replace(/linear-gradient\([^)]*4F80FF[^)]*\)/gi, 'linear-gradient(135deg, #1C3B87 0%, #C49B47 100%)');
// specific class
cssContent = cssContent.replace(/\.button-v2\.is-primary\s*\.button-v2_bg-inner\.is-first\s*\{\s*background:\s*#9543ff;/g, '.button-v2.is-primary .button-v2_bg-inner.is-first { background: #1C3B87;');
cssContent = cssContent.replace(/\.button-v2\.is-primary\s*\.button-v2_bg-inner\.is-second\s*\{\s*background:\s*#a855f7;/g, '.button-v2.is-primary .button-v2_bg-inner.is-second { background: #C49B47;');


fs.writeFileSync(cssPath, cssContent, 'utf8');


// 2. Fix Hero.jsx inline gradient
const heroPath = 'src/components/Hero.jsx';
let heroContent = fs.readFileSync(heroPath, 'utf8');

heroContent = heroContent.replace(/background:\s*'linear-gradient\(90deg, #4F80FF 0%, #A155F5 50%, #34BDAD 100%\)'/g, "background: 'linear-gradient(90deg, #1C3B87 0%, #C49B47 50%, #4DB8E6 100%)'");

fs.writeFileSync(heroPath, heroContent, 'utf8');

console.log('Fixed lingering purple gradients in Hero.jsx and index.css');
