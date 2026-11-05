const fs = require('fs');

const cssPath = 'src/index.css';
let content = fs.readFileSync(cssPath, 'utf8');

// Color Mappings derived from implementation plan
// Deep Royal Blue: #1C3B87
const replacePrimaryBlue = ['#9543ff', '#9356ff', '#9436ff', '#3898ec', '#3182ce', '#202146'];

// Cyan / Light Blue: #4DB8E6
const replaceCyan = ['#ead9ff', '#e3d3ff', '#f6eeff'];

// Vibrant Red: #E52E2D
const replaceRed = ['#ff9f9f', '#ea384c'];

// Off-White: #F8F9FA
const replaceOffWhite = ['#f4f2ec', '#f6f7fc', '#fafafa', '#f9f9f9', '#ffffff', '#fff', '#f3f3f3']; // Replaced #fff as well to ensure consistent off-white background where it was pure white. #f3f3f3 added.

// Dark Navy: #0B1630
const replaceDarkNavy = ['#000000', '#000', '#222222', '#222', '#333333', '#333', '#414141', '#1a1a1a'];

// Gray to Gold Highlights (#C49B47) -> Using for specific borders/icons previously gray
const replaceGold = ['#cccccc', '#ccc', '#dddddd', '#ddd', '#eeeeee', '#eee', '#c8c8c8'];


// Helper to replace cases insensitively and match hex exactly
function replaceHex(targetColors, newColor) {
    targetColors.forEach(oldColor => {
        // Create regex to match the exact hex (e.g. #fff but not #ffffff) and word boundaries or non-hex chars
        // Using negative lookahead to prevent matching #fffffff from #fff
        const regexStr = oldColor + "(?![a-fA-F0-9])";
        const regex = new RegExp(regexStr, 'gi');
        content = content.replace(regex, newColor);
    });
}

replaceHex(replacePrimaryBlue, '#1C3B87');
replaceHex(replaceCyan, '#4DB8E6');
replaceHex(replaceRed, '#E52E2D');
replaceHex(replaceOffWhite, '#F8F9FA'); // Using off-white for all backgrounds/whites
replaceHex(replaceDarkNavy, '#0B1630');
replaceHex(replaceGold, '#C49B47'); // Making borders/gray backgrounds metallic gold

// Special cases: transparency
content = content.replace(/rgba?\(149,\s*67,\s*255,\s*(.*?)\)/gi, 'rgba(28, 59, 135, $1)'); // rgba equivalent of primary purple
content = content.replace(/rgba?\(32,\s*33,\s*70,\s*(.*?)\)/gi, 'rgba(28, 59, 135, $1)'); // rgba equivalent of dark purple

fs.writeFileSync(cssPath, content, 'utf8');
console.log('Successfully replaced colors in index.css');
