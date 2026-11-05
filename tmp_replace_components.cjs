const fs = require('fs');
const path = require('path');

const dir = 'src';
const ext = '.jsx';

const replaceMap = [
    { old: '#9543ff', new: '#1C3B87' },
    { old: '#9356ff', new: '#1C3B87' },
    { old: '#9436ff', new: '#1C3B87' },
    { old: '#3898ec', new: '#1C3B87' }, // Blue to Royal Blue
    { old: '#3182ce', new: '#1C3B87' },
    { old: '#3b82f6', new: '#1C3B87' }, // Blue to Royal Blue
    { old: '#38bdf8', new: '#1C3B87' }, // Light Blue to Royal Blue (Primary color replacements)
    { old: '#202146', new: '#1C3B87' },
    { old: '#2E305C', new: '#1C3B87' }, // Found in Features.jsx
    { old: '#ead9ff', new: '#4DB8E6' }, // Light colors to Cyan
    { old: '#e3d3ff', new: '#4DB8E6' },
    { old: '#f6eeff', new: '#4DB8E6' },
    { old: '#ff9f9f', new: '#E52E2D' },
    { old: '#ea384c', new: '#E52E2D' },
    { old: '#f4f2ec', new: '#F8F9FA' },
    { old: '#f6f7fc', new: '#F8F9FA' },
    { old: '#fafafa', new: '#F8F9FA' },
    { old: '#f9f9f9', new: '#F8F9FA' },
    { old: '#000000', new: '#0B1630' },
    { old: '#222222', new: '#0B1630' },
    { old: '#333333', new: '#0B1630' },
    { old: '#414141', new: '#0B1630' },
    { old: '#1a1a1a', new: '#0B1630' },
    { old: '#0f172a', new: '#0B1630' }, // Slate dark to Dark Navy
    { old: '#1e293b', new: '#0B1630' }, // Slate dark to Dark Navy
    { old: '#cccccc', new: '#C49B47' },
    { old: '#dddddd', new: '#C49B47' },
    { old: '#eeeeee', new: '#C49B47' },
    { old: '#c8c8c8', new: '#C49B47' },
    { old: '#e5e5e5', new: '#C49B47' }, // Gray border to Gold
    { old: '#e2e8f0', new: '#C49B47' }, // Gray border to Gold
    { old: '#64748b', new: '#0B1630' }, // Gray text to Dark Navy
    { old: '#475569', new: '#0B1630' }, // Gray text to Dark Navy
    { old: '#94a3b8', new: '#F8F9FA' }, // Light Gray text to Off-White (on dark bg)
    { old: '#ffffff', new: '#F8F9FA' },
    { old: '#f8fafc', new: '#F8F9FA' }, // Slate light background to Off-White
];

function processPath(currentPath) {
    const stat = fs.statSync(currentPath);
    if (stat.isDirectory()) {
        const files = fs.readdirSync(currentPath);
        files.forEach(file => processPath(path.join(currentPath, file)));
    } else if (path.extname(currentPath) === ext) {
        let content = fs.readFileSync(currentPath, 'utf8');
        let modified = false;

        replaceMap.forEach(mapping => {
            // Case insensitive replace for both 3-char and 6-char hex where applicable
            // e.g. #fff vs #ffffff
            let regexStr = mapping.old + "(?![a-fA-F0-9])";
            let regex = new RegExp(regexStr, 'gi');
            if (regex.test(content)) {
                content = content.replace(regex, mapping.new);
                modified = true;
            }

            // Also check for 3 character variants if the old hex is 6 characters and composed of pairs
            if (mapping.old.length === 7 &&
                mapping.old[1] === mapping.old[2] &&
                mapping.old[3] === mapping.old[4] &&
                mapping.old[5] === mapping.old[6]) {
                let shortOld = '#' + mapping.old[1] + mapping.old[3] + mapping.old[5];
                let regexShortStr = shortOld + "(?![a-fA-F0-9])";
                let regexShort = new RegExp(regexShortStr, 'gi');
                if (regexShort.test(content)) {
                    content = content.replace(regexShort, mapping.new);
                    modified = true;
                }
            }
        });

        if (modified) {
            fs.writeFileSync(currentPath, content, 'utf8');
            console.log(`Updated colors in: ${currentPath}`);
        }
    }
}

processPath(dir);
console.log('Finished component color replacements.');
