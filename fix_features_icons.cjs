const fs = require('fs');

const htmlPath = 'd:/Wallpaper/clonev2/clonev2/index.html';
const jsxPath = 'd:/Wallpaper/clonev2/clonev2/react-app/src/components/Features.jsx';

const html = fs.readFileSync(htmlPath, 'utf8');

const startStr = '<div class="features_grid">';
const endStr = '<div feature-mockup="" class="features_mobile_component">';

const start = html.indexOf(startStr);
const end = html.indexOf(endStr);

if (start === -1 || Math.abs(start - end) <= 0) {
    console.log("Could not find the grid range in index.html");
    process.exit(1);
}

let newGrid = html.substring(start, end);

// Format class to className
newGrid = newGrid.replace(/class="/g, 'className="');

// Format HTML entity &
newGrid = newGrid.replace(/&(?!(amp|lt|gt|quot|#x27);)/g, '&amp;');

// Format sizes, srcset
newGrid = newGrid.replace(/srcset="/g, 'srcSet="');

// Ensure all imgs are self closing: e.g. `<img ...>` to `<img ... />`
newGrid = newGrid.replace(/<img([^>]*)>/g, (match, p1) => {
    // if it already ends with / it's fine, if not we add it
    let inner = p1;
    if (inner.endsWith('/')) {
        inner = inner.slice(0, -1);
    }
    return `<img${inner} />`;
});

// Now read JSX
let jsx = fs.readFileSync(jsxPath, 'utf8');
const jsxStartStr = '<div className="features_grid">';
const jsxEndStr = '{/* ── Mobile mockup ── */}';

const jsxStart = jsx.indexOf(jsxStartStr);
const jsxEnd = jsx.indexOf(jsxEndStr);

if (jsxStart === -1) {
    console.log("Could not find grid in JSX");
    process.exit(1);
}

const finalJsx = jsx.substring(0, jsxStart) + newGrid + "\n                        " + jsx.substring(jsxEnd);

fs.writeFileSync(jsxPath, finalJsx);
console.log("Features grid updated with original icons and structure!");
