import fs from 'fs';

const rawDataStr = fs.readFileSync('c:/Users/BBT/Downloads/Changes_Web/dextro.co.in-New/dextro-co-in/src/data/servicesDataFormatted.json', 'utf8');
const newData = JSON.parse(rawDataStr);

// I will re-create the original 21 services array structure but with the new title, description (subheading), and bullets.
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

const tagString = \`<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>\`;

let servicesArrayCode = 'const services = [\n';
for (let i = 0; i < 21; i++) {
    const isProduct = i >= 9;
    const tagText = isProduct ? "PRODUCTS & SOLUTIONS" : "SOFTWARE SOLUTION AND SERVICES";
    const clr = colors[i % colors.length];
    
    // Stringify strings securely
    const titleStr = JSON.stringify(newData[i].title);
    const descStr = JSON.stringify(newData[i].subheading);
    const bulletsStr = JSON.stringify(newData[i].bullets);
    
    servicesArrayCode += \`    {
        tag: "\${tagText}",
        tagClass: "",
        bgColor: "\${clr.bg}",
        color: "\${clr.col}",
        tagIcon: (\${tagString}),
        title: \${titleStr},
        description: \${descStr},
        bullets: \${bulletsStr},
        image: "\${images[i]}",
        imageBgClass: "",
    },\n\`;
}
servicesArrayCode += '];\n';

const componentCode = \`import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

\${servicesArrayCode}

const ParentsServices = () => {
    const containerRef = useRef(null);
    const stickyRef = useRef(null);

    useLayoutEffect(() => {
        if (window.innerWidth <= 767) return;

        const ctx = gsap.context(() => {
            const contentItems = containerRef.current.querySelectorAll('[data-change-content]');
            const imageItems = containerRef.current.querySelectorAll('[data-change-image]');

            const activate = (index) => {
                contentItems.forEach(el => el.classList.remove('is-active'));
                imageItems.forEach(el => el.classList.remove('is-active'));
                if (contentItems[index]) contentItems[index].classList.add('is-active');
                if (imageItems[index]) imageItems[index].classList.add('is-active');
            };

            activate(0);

            ScrollTrigger.create({
                trigger: stickyRef.current,
                start: 'center center',
                endTrigger: containerRef.current,
                end: 'bottom bottom',
                pin: true,
                pinSpacing: false,
            });

            contentItems.forEach((item, index) => {
                ScrollTrigger.create({
                    trigger: item,
                    start: 'top center',
                    end: 'bottom center',
                    onEnter: () => activate(index),
                    onEnterBack: () => activate(index),
                });
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    useLayoutEffect(() => {
        if (window.innerWidth > 767) return;

        const container = containerRef.current;
        if (!container) return;

        const contentItems = container.querySelectorAll('[data-change-content]');
        const imageItems = container.querySelectorAll('[data-change-image]');

        const activateMobile = (index) => {
            imageItems.forEach((el, i) => {
                if (i === index) {
                    el.classList.add('is-active');
                } else {
                    el.classList.remove('is-active');
                }
            });
        };

        activateMobile(0);

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = Array.from(contentItems).indexOf(entry.target);
                        if (index !== -1) activateMobile(index);
                    }
                });
            },
            {
                root: null,
                rootMargin: '-30% 0px -30% 0px',
                threshold: 0,
            }
        );

        contentItems.forEach((item) => observer.observe(item));
        return () => observer.disconnect();
    }, []);
    
    // The bullet points rendering function
    const renderBullets = (bullets) => {
        if (!bullets) return null;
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
            <ul className="flex flex-col gap-4 m-0 p-0 list-none w-full mt-6">
                {bullets.map((point, i) => (
                    <li key={i} className="flex items-start gap-4">
                        <span className={\`w-3.5 h-3.5 mt-1.5 rounded-full flex-shrink-0 \${colors[i % colors.length]}\`}></span>
                        <span className="text-gray-800 font-medium text-base sm:text-lg text-left">{point}</span>
                    </li>
                ))}
            </ul>
        );
    };

    return (
        <section className="section_p-services" ref={containerRef}>
            <div className="padding-global-v2 padding-section-large">
                <div className="container-large">
                    <div className="p-services_wrap">

                        {/* Header */}
                        <div className="p-services_header">
                            <div className="tag is-text">OUR SERVICES</div>
                            <h2 className="p-services_heading heading-style-h1">Switch to smarter school </h2>
                        </div>

                        <div className="padding-bottom padding-xlarge"></div>

                        {/* ── DESKTOP: Two-column GSAP scroll ── */}
                        <div className="p-services_grid p-services_grid-desktop">

                            {/* LEFT — scrollable content */}
                            <div className="p-services_list-wrap">
                                <div className="p-services_list">
                                    {services.map((service, index) => (
                                        <div
                                            key={index}
                                            data-change-content
                                            className={\`p-services_item\${index === 0 ? ' is-active' : ''}\`}
                                        >
                                            <div className="p-services_content-wrap">
                                                <div 
                                                    className={\`services_tag\${service.tagClass ? ' ' + service.tagClass : ''}\`}
                                                    style={{ backgroundColor: service.bgColor, color: service.color }}
                                                >
                                                    <div className="icon-embed-xsmall w-embed">
                                                        {service.tagIcon}
                                                    </div>
                                                    <div>{service.tag}</div>
                                                </div>
                                                <div className="services_content w-full">
                                                    <div>
                                                        <h2 className="services_sub-heading heading-style-h2 is-large">{service.title}</h2>
                                                    </div>
                                                    <div className="padding-bottom padding-xsmall"></div>
                                                    <p className="services_para text-size-xlarge">{service.description}</p>
                                                    
                                                    {renderBullets(service.bullets)}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* RIGHT — GSAP-pinned image panel */}
                            <div className="p-services_track">
                                <div className="p-services_sticky-element" ref={stickyRef}>
                                    <div className="p-services_sticky-grid">
                                        {services.map((service, index) => (
                                            <div
                                                key={index}
                                                data-change-image
                                                className={\`p-services_sticky-item\${index === 0 ? ' is-active' : ''}\`}
                                            >
                                                <div className="p-services_img">
                                                    <div 
                                                        className={\`p-services_img-bg\${service.imageBgClass ? ' ' + service.imageBgClass : ''}\`}
                                                        style={{ backgroundColor: service.bgColor }}
                                                    ></div>
                                                    <div className="p-services_img-wrap">
                                                        <img
                                                            src={service.image}
                                                            loading="lazy"
                                                            alt=""
                                                            className="img-auto p-services_desktop-img"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* ── MOBILE ONLY: Simple stacked cards ── */}
                        <div className="p-services_mobile-list">
                            {services.map((service, index) => (
                                <div key={index} className="p-services_mobile-card" data-change-content>
                                    <div className="p-services_mobile-img-wrap">
                                        <div 
                                            className={\`p-services_mobile-img-bg\${service.imageBgClass ? ' ' + service.imageBgClass : ''}\`}
                                            style={{ backgroundColor: service.bgColor }}
                                        ></div>
                                        <img
                                            src={service.image}
                                            loading="lazy"
                                            alt={service.title}
                                            className="p-services_mobile-img"
                                        />
                                    </div>
                                    <div className="p-services_mobile-content text-left">
                                        <div 
                                            className={\`services_tag\${service.tagClass ? ' ' + service.tagClass : ''}\`}
                                            style={{ backgroundColor: service.bgColor, color: service.color, marginBottom: '1rem', display: 'inline-flex' }}
                                        >
                                            <div className="icon-embed-xsmall w-embed">
                                                {service.tagIcon}
                                            </div>
                                            <div>{service.tag}</div>
                                        </div>
                                        <h2 className="services_sub-heading heading-style-h2" style={{ textAlign: "left" }}>{service.title}</h2>
                                        <p className="services_para" style={{ textAlign: "left", marginBottom: '1rem' }}>{service.description}</p>
                                        
                                        {renderBullets(service.bullets)}
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default ParentsServices;
\`;

fs.writeFileSync('c:/Users/BBT/Downloads/Changes_Web/dextro.co.in-New/dextro-co-in/src/components/ParentsServices.jsx', componentCode);
console.log('Successfully reverted and updated ParentsServices.jsx to use GSAP sticky tracking and colorful bullets layout');
