import fs from 'fs';

const rawDataStr = fs.readFileSync('c:/Users/BBT/Downloads/Changes_Web/dextro.co.in-New/dextro-co-in/src/data/servicesDataFormatted.json', 'utf8');
const newData = JSON.parse(rawDataStr); // 21 items

const productsPath = 'c:/Users/BBT/Downloads/Changes_Web/dextro.co.in-New/dextro-co-in/src/data/productsData.js';
let productsStr = fs.readFileSync(productsPath, 'utf8');

// The 8 keys mapped to their index in the 21 items array:
// 'school-management-erp' -> ERP Solution (index 1) or 'school-management-erp' is not 1? "ERP Solution"
// 'college-university-erp' -> 'University Software' (index 6)
// 'website-development' -> 'Website Development' (index 0)
// 'employee-management' -> 'Payroll Management' (index 3)  (close match)
// 'library-management' -> ? (maybe not one of the 21)
// 'inventory-management' -> ?
// 'transport-management' -> 'Bus Tracking' (index 4)
// 'payment-gateway-integration' -> 'ANY TIME FEES MACHINE' (index 19)

const keyMap = {
    'school-management-erp': 1,
    'college-university-erp': 6,
    'website-development': 0,
    'employee-management': 3,
    'transport-management': 4,
    'payment-gateway-integration': 19
};

// I will overwrite `features`, `benefitsSection`, `modules`, `techStack`, `stats`, `hrModules` with just `bullets` and update `subtitle`!
// actually simpler to just regex replace everything inside each product object, but it's nested JSON-like structure inside JS.
// Using a simple AST/eval is easier for updating JS objects.
// Wait, I can just replace the whole file? No, I'll export a new object!

// Let me just write an exact JS script to rewrite features.
// Actually, it's easier to just use string replace.
let outputStr = productsStr;

for (const [key, idx] of Object.entries(keyMap)) {
    const item = newData[idx];
    
    // Find the block for the key
    const rx = new RegExp(\`('\${key}'|"\${key}"|\${key}):\\\\s*\\\\{[\\\\s\\\\S]*?(?=\\\\'[a-z0-9-]+'\\\\s*:|\` + '$)', 'i');
    const match = outputStr.match(rx);
    if (!match) continue;
    
    let block = match[0];
    
    // Replace subtitle
    block = block.replace(/subtitle:\s*".*?",/, \`subtitle: \${JSON.stringify(item.subheading)},\`);
    
    // Replace features array with bullets array
    block = block.replace(/features:\s*\[[\s\S]*?\],/, \`bullets: \${JSON.stringify(item.bullets)},\`);
    
    // Remove benefitsSection
    block = block.replace(/benefitsSection:\s*\{[\s\S]*?\}\s*\]\s*\}(?=\s*,|\s*\n)/, '');
    block = block.replace(/benefitsSection:\s*\{[\s\S]*?\}\s*\}\s*,/, '');
    
    // Remove other complex arrays (if they exist, I will just leave them and ignore them in ProductDetail.jsx!)
    // It is MUCH safer to just ignore them in ProductDetail.jsx instead of risking malformed JS by deleting blocks using regex!
    
    outputStr = outputStr.replace(match[0], block);
}

fs.writeFileSync(productsPath, outputStr);
console.log('Successfully updated productsData.js');
