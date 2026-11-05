import fs from 'fs';

const rawDataStr = fs.readFileSync('c:/Users/BBT/Downloads/Changes_Web/dextro.co.in-New/dextro-co-in/src/data/servicesDataFormatted.json', 'utf8');
const newData = JSON.parse(rawDataStr);

const images = [
    "/servieces_new/webdevlopment.png", "/servieces_new/erp.png", "/servieces_new/sms.png",
    "/servieces_new/payment.png", "/servieces_new/bus.png", "/servieces_new/digitalMarketing.png",
    "/servieces_new/demo.png", "/servieces_new/hostel.png", "/servieces_new/demo.png",
    "/servieces_new/bitsmart.png", "/servieces_new/biomatrix.png", "/servieces_new/interactivepanel.png",
    "/servieces_new/cctv.png", "/servieces_new/digitalbroadcast.png", "/servieces_new/idcard.png",
    "/servieces_new/badges.png", "/servieces_new/broucher.png", "/servieces_new/computersolution.png",
    "/servieces_new/printing.png", "/servieces_new/atfm.png", "/servieces_new/playground.png"
];

const colors = [
    { bg: "#EBF5FF", col: "#3B82F6" }, { bg: "#F3E8FF", col: "#9333EA" }, { bg: "#DCFCE7", col: "#16A34A" },
    { bg: "#FEE2E2", col: "#EF4444" }, { bg: "#FFEDD5", col: "#F97316" }, { bg: "#FCE7F3", col: "#EC4899" },
    { bg: "#CCFBF1", col: "#14B8A6" }, { bg: "#E0E7FF", col: "#6366F1" }, { bg: "#FEF9C3", col: "#EAB308" }
];

const tagString = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`;

let servicesArrayCode = 'const services = [\n';
for (let i = 0; i < 21; i++) {
    const isProduct = i >= 9;
    const tagText = isProduct ? "PRODUCTS & SOLUTIONS" : "SOFTWARE SOLUTION AND SERVICES";
    const clr = colors[i % colors.length];
    
    // Stringify strings securely
    const titleStr = JSON.stringify(newData[i].title);
    const descStr = JSON.stringify(newData[i].subheading);
    const bulletsStr = JSON.stringify(newData[i].bullets);
    
    servicesArrayCode += `    {
        tag: "${tagText}",
        tagClass: "",
        bgColor: "${clr.bg}",
        color: "${clr.col}",
        tagIcon: (${tagString}),
        title: ${titleStr},
        description: ${descStr},
        bullets: ${bulletsStr},
        image: "${images[i]}",
        imageBgClass: "",
    },\n`;
}
servicesArrayCode += '];\n';

const template = fs.readFileSync('c:/Users/BBT/Downloads/Changes_Web/dextro.co.in-New/dextro-co-in/template.jsx', 'utf8');

const finalCode = template.replace('__SERVICES_ARRAY__', servicesArrayCode);

fs.writeFileSync('c:/Users/BBT/Downloads/Changes_Web/dextro.co.in-New/dextro-co-in/src/components/ParentsServices.jsx', finalCode);
console.log('Successfully reverted and updated ParentsServices.jsx to use GSAP sticky tracking and colorful bullets layout');
