const fs = require('fs');
const https = require('https');

// First download remaining icons
const extraIcons = {
    'exams': 'memo',
    'counselling': 'red-heart'
};

Object.entries(extraIcons).forEach(([name, TwemojiName]) => {
    https.get('https://api.iconify.design/twemoji/' + TwemojiName + '.svg', (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
            if (data.includes('<svg')) {
                fs.writeFileSync('public/icons/' + name + '.svg', data);
                console.log('Downloaded ' + name + '.svg');
            }
        });
    });
});

// Update Features.jsx
let fCode = fs.readFileSync('src/components/Features.jsx', 'utf8');
fCode = fCode.replace(/\{.*?basketball-icon\.webp.*?\}/g, '"/icons/activities.svg"');
fCode = fCode.replace(/\{.*?transport-icon\.webp.*?\}/g, '"/icons/transport.svg"');
fCode = fCode.replace(/\{.*?Uniform\.webp.*?\}/g, '"/icons/uniform.svg"');
fCode = fCode.replace(/\{.*?Activities\.webp.*?\}/g, '"/icons/activities.svg"'); // For cloth
fCode = fCode.replace(/\{.*?bread-icon\.webp.*?\}/g, '"/icons/security.svg"');
fCode = fCode.replace(/\{.*?juice-package-icon\.webp.*?\}/g, '"/icons/juice.svg"');
fCode = fCode.replace(/\{.*?textbooks-icon\.webp.*?\}/g, '"/icons/notebooks.svg"');
fCode = fCode.replace(/\{.*?fee\.svg.*?\}/g, '"/icons/fees.svg"');
fCode = fCode.replace(/\{.*?clock-icon\.webp.*?\}/g, '"/icons/clock.svg"');
fCode = fCode.replace(/"https:\/\/cdn.prod.website-files.com\/[0-9a-f]+\/680892bc1cb4c601a004d9d4_activities.png"/g, '"/icons/events.svg"');
fCode = fCode.replace(/\{.*?supplies-icon\.webp.*?\}/g, '"/icons/trips.svg"');
fCode = fCode.replace(/\{.*?Events\.webp.*?\}/g, '"/icons/events.svg"');

// Fix repeated compass icon
let compassMatches = fCode.match(/\{.*?1244838975\.webp.*?\}/g);
if (compassMatches && compassMatches.length === 5) {
    // 0: supplies, 1: supplies, 2: laboratory, 3: supplies, 4: events
    // In our manual check: 
    // Left-2-compass (Supplies) -> /icons/supplies.svg
    // Right-3-compass (Supplies) -> /icons/supplies.svg
    // Right-6-compass (Supplies) -> /icons/supplies.svg
    // Left-6-compass (Laboratory equipment) -> /icons/laboratory.svg
    // Left-8-compass (Supplies) -> /icons/supplies.svg
    // Right-7-compass (Events) -> /icons/events.svg
    // Wait, let's just use string replace based on the title that Follows it!
}

// More reliable replacement for compass based on title following it:
fCode = fCode.replace(/\{.*?1244838975\.webp.*?\}([\s\S]*?)<div className="features_title">Supplies<\/div>/g, '"/icons/supplies.svg"$1<div className="features_title">Supplies</div>');
fCode = fCode.replace(/\{.*?1244838975\.webp.*?\}([\s\S]*?)<div className="features_title">Laboratory equipment<\/div>/g, '"/icons/laboratory.svg"$1<div className="features_title">Laboratory equipment</div>');
fCode = fCode.replace(/\{.*?1244838975\.webp.*?\}([\s\S]*?)<div className="features_title">Events<\/div>/g, '"/icons/events.svg"$1<div className="features_title">Events</div>');

// In case there are remaining compasses
fCode = fCode.replace(/\{.*?1244838975\.webp.*?\}/g, '"/icons/supplies.svg"');

fs.writeFileSync('src/components/Features.jsx', fCode);
console.log('Fixed Features.jsx');

// Update HowItWorks.jsx
let hCode = fs.readFileSync('src/components/HowItWorks.jsx', 'utf8');
hCode = hCode.replace(/\{.*?1244838934\.webp.*?\}/g, '"/icons/uniform.svg"');
hCode = hCode.replace(/\{.*?2147226802\.webp.*?\}/g, '"/icons/activities.svg"');
hCode = hCode.replace(/\{.*?2147226814\.webp.*?\}/g, '"/icons/trips.svg"');
hCode = hCode.replace(/\{.*?2147226817\.webp.*?\}/g, '"/icons/transport.svg"');
hCode = hCode.replace(/\{.*?2147226818\.webp.*?\}/g, '"/icons/fees.svg"');
hCode = hCode.replace(/\{.*?2147226801\.webp.*?\}/g, '"/icons/juice.svg"'); // Canteen -> juice
hCode = hCode.replace(/\{.*?2147226812\.webp.*?\}/g, '"/icons/events.svg"');
hCode = hCode.replace(/\{.*?2147226813\.webp.*?\}/g, '"/icons/supplies.svg"');
hCode = hCode.replace(/\{.*?Exams\.webp.*?\}/g, '"/icons/exams.svg"');
hCode = hCode.replace(/\{.*?Counselling\.webp.*?\}/g, '"/icons/counselling.svg"');

fs.writeFileSync('src/components/HowItWorks.jsx', hCode);
console.log('Fixed HowItWorks.jsx');
