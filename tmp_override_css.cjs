const fs = require('fs');

const cssPath = 'src/index.css';
let cssContent = fs.readFileSync(cssPath, 'utf8');

// The issue is likely that we missed some root variables setting the purple
// Let's globally replace the 3 hex codes that define the purple to the royal blue 
cssContent = cssContent.replace(/:root\s*\{[^}]+\}/, (match) => {
    // Replace purples with Deep Royal Blue
    match = match.replace(/#a855f7/gi, '#1C3B87');
    match = match.replace(/#9543ff/gi, '#1C3B87');
    match = match.replace(/#6366f1/gi, '#1C3B87');
    match = match.replace(/#9436ff/gi, '#1C3B87');
    match = match.replace(/#9356ff/gi, '#1C3B87');

    // Replace some lighter purples/accent colors with cyan
    match = match.replace(/#ead9ff/gi, '#4DB8E6');

    // Replace gray accents/backgrounds with Off-White
    match = match.replace(/#f4f2ec/gi, '#F8F9FA');
    return match;
});

// Since the previous JS script might have missed some CSS specific variables being set inline
// Fallback: forcefully add an override at the end of index.css just in case
cssContent += `
/* Force Override for primary buttons */
.button-v2_bg,
.button-v2_bg.is-alternate,
.button-v2_bg.is-secondary,
.button-v2.is-primary .button-v2_bg,
.button-v2_bg-inner.is-first,
.button-v2_bg-inner.is-second {
    background-color: #1C3B87 !important;
}

.button-v2.is-primary .button-v2_bg-inner.is-second {
    background-color: #C49B47 !important;
}

.button-v2_inner::after {
    border-color: #1C3B87 !important;
}

/* Also ensure the background glow of the element container is updated if any */
body {
    background-color: #F8F9FA !important;
}
`;

fs.writeFileSync(cssPath, cssContent, 'utf8');
console.log('Fixed CSS root variables and added structural overrides for purple buttons');
