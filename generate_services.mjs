import fs from 'fs';

const rawDataStr = fs.readFileSync('c:/Users/BBT/Downloads/Changes_Web/dextro.co.in-New/dextro-co-in/src/data/servicesDataFormatted.json', 'utf8');
const newData = JSON.parse(rawDataStr);

const currentFileStr = fs.readFileSync('c:/Users/BBT/Downloads/Changes_Web/dextro.co.in-New/dextro-co-in/src/components/ParentsServices.jsx', 'utf8');

// The `services` array is in currentFileStr from line 7 to 344
// Let's extract the `tag`, `tagClass`, `bgColor`, `color`, `tagIcon`, `image`, `imageBgClass` for each of the 21 items using regex.
const servicesBlocks = currentFileStr.match(/\{\s*tag:[\s\S]*?imageBgClass:.*?\n\s*\}/g);

if (!servicesBlocks || servicesBlocks.length !== 21) {
    console.error("Could not parse 21 services blocks", servicesBlocks ? servicesBlocks.length : 0);
    process.exit(1);
}

const mergedServices = servicesBlocks.map((block, i) => {
    const newItem = newData[i];
    
    // Replace title and description in the block, and add bullets.
    let updatedBlock = block.replace(/title:\s*".*?",/, `title: "${newItem.title}",`);
    updatedBlock = updatedBlock.replace(/description:\s*".*?",/, `description: ${JSON.stringify(newItem.subheading)},`);
    
    // inject bullets at the end
    const bulletsStr = `bullets: ${JSON.stringify(newItem.bullets)},`;
    updatedBlock = updatedBlock.replace(/imageBgClass:.*?"/, `$&,\n        ${bulletsStr}`);
    
    return updatedBlock;
});

const newServicesArrayStr = `const services = [\n    ${mergedServices.join(',\n    ')}\n];`;

const newComponentStr = `
import React from 'react';

${newServicesArrayStr}

const ParentsServices = () => {
    return (
        <section className="section_p-services" style={{ backgroundColor: '#f8f9fa', padding: '5rem 0' }}>
            <div className="padding-global-v2">
                <div className="container-large" style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
                    
                    {/* Header */}
                    <div className="p-services_header" style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <div className="tag is-text" style={{ margin: '0 auto 1rem auto' }}>OUR SERVICES</div>
                        <h2 className="p-services_heading heading-style-h1">Switch to smarter school</h2>
                    </div>

                    {services.map((service, index) => {
                        const isEven = index % 2 === 0;
                        const colors = [
                            'shadow-[0_0_10px_rgba(34,211,238,0.9)] bg-cyan-400',
                            'shadow-[0_0_10px_rgba(45,212,191,0.9)] bg-teal-400',
                            'shadow-[0_0_10px_rgba(74,222,128,0.9)] bg-green-400',
                            'shadow-[0_0_10px_rgba(56,189,248,0.9)] bg-sky-400',
                            'shadow-[0_0_10px_rgba(167,139,250,0.9)] bg-purple-400',
                            'shadow-[0_0_10px_rgba(251,146,60,0.9)] bg-orange-400',
                            'shadow-[0_0_10px_rgba(244,114,182,0.9)] bg-pink-400',
                        ];

                        return (
                            <div key={index} className="bg-white rounded-[1.5rem] p-5 sm:p-8 md:p-10 lg:px-16 lg:py-12 relative w-full mx-auto" style={{ 
                                boxShadow: '0 0 0 1px rgba(0,0,0,0.05), 0 20px 40px -10px rgba(0,0,0,0.1)',
                                overflow: 'hidden'
                            }}>
                                <div className={\`flex flex-col \${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-10 lg:gap-16 items-center justify-between\`}>
                                    
                                    {/* Text Content */}
                                    <div className="flex-[1.2] w-full text-left flex flex-col items-start py-2 z-10">
                                        
                                        <div 
                                            className={\`services_tag\${service.tagClass ? ' ' + service.tagClass : ''}\`}
                                            style={{ backgroundColor: service.bgColor, color: service.color, marginBottom: '1.5rem', display: 'inline-flex' }}
                                        >
                                            <div className="icon-embed-xsmall w-embed">
                                                {service.tagIcon}
                                            </div>
                                            <div>{service.tag}</div>
                                        </div>
                                        
                                        <h2 className="text-[1.6rem] sm:text-[2rem] md:text-[2.25rem] lg:text-[2.5rem] leading-tight font-medium m-0 mb-4 text-gray-900">
                                            {service.title}
                                        </h2>

                                        <p className="text-base sm:text-lg text-gray-600 leading-relaxed m-0 mb-8">
                                            {service.description}
                                        </p>

                                        {/* Bullets */}
                                        <ul className="flex flex-col gap-5 m-0 p-0 list-none w-full">
                                            {service.bullets && service.bullets.map((point, i) => (
                                                <li key={i} className="flex items-center gap-4">
                                                    <span className={\`w-3 h-3 rounded-full flex-shrink-0 \${colors[i % colors.length]}\`}></span>
                                                    <span className="text-gray-800 font-medium text-base sm:text-lg">{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Image */}
                                    <div className="flex-1 w-full max-w-full lg:max-w-[500px] mx-auto lg:mx-0 relative flex justify-center items-center z-10">
                                        <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.1)] flex justify-center items-center" style={{ backgroundColor: service.bgColor }}>
                                            <img
                                                src={service.image}
                                                loading="lazy"
                                                alt={service.title}
                                                className="w-4/5 h-auto object-contain transition-transform duration-700 hover:scale-105"
                                            />
                                        </div>
                                    </div>

                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default ParentsServices;
`;

fs.writeFileSync('c:/Users/BBT/Downloads/Changes_Web/dextro.co.in-New/dextro-co-in/src/components/ParentsServices.jsx', newComponentStr);
console.log('Successfully updated ParentsServices.jsx');
