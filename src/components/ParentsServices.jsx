import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
    {
        tag: "SOFTWARE SOLUTION AND SERVICES",
        tagClass: "",
        bgColor: "#EBF5FF",
        color: "#3B82F6",
        tagIcon: (<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>),
        title: "Website Development",
        description: "Fast, responsive, and business-focused websites built for growth.",
        bullets: ["Custom website design tailored to your brand","Mobile-friendly and fully responsive layout","Fast loading speed and smooth performance","Scalable structure for future expansion","User-focused interface for better engagement"],
        image: "/servieces_new/webdevlopment.png",
        imageBgClass: "",
    },
    {
        tag: "SOFTWARE SOLUTION AND SERVICES",
        tagClass: "",
        bgColor: "#F3E8FF",
        color: "#9333EA",
        tagIcon: (<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>),
        title: "ERP Solution",
        description: "Smart ERP solutions to simplify operations and improve efficiency.",
        bullets: ["End-to-end business process automation","Real-time reporting and analytics","Centralized data and workflow management","Easy integration with existing systems","Better control with reduced operational cost"],
        image: "/servieces_new/erp.png",
        imageBgClass: "",
    },
    {
        tag: "SOFTWARE SOLUTION AND SERVICES",
        tagClass: "",
        bgColor: "#DCFCE7",
        color: "#16A34A",
        tagIcon: (<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>),
        title: "SMS Solution",
        description: "Reliable bulk SMS services for instant customer communication.",
        bullets: ["Promotional and transactional SMS delivery","Fast, secure, and high-reach messaging","Instant alerts, reminders, and notifications","Easy campaign management and scheduling","Improved customer engagement and response"],
        image: "/servieces_new/sms.png",
        imageBgClass: "",
    },
    {
        tag: "SOFTWARE SOLUTION AND SERVICES",
        tagClass: "",
        bgColor: "#FEE2E2",
        color: "#EF4444",
        tagIcon: (<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>),
        title: "Payroll Management",
        description: "Accurate and automated payroll systems for smooth salary processing.",
        bullets: ["Salary, bonus, and deduction management","Automated tax and statutory compliance","Error-free payroll processing","Timely salary generation and reporting","Reduced manual work and admin burden"],
        image: "/servieces_new/payment.png",
        imageBgClass: "",
    },
    {
        tag: "SOFTWARE SOLUTION AND SERVICES",
        tagClass: "",
        bgColor: "#FFEDD5",
        color: "#F97316",
        tagIcon: (<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>),
        title: "Bus Tracking",
        description: "Real-time GPS tracking for safer and smarter transport management.",
        bullets: ["Live vehicle tracking and route monitoring","Instant alerts for delays and route changes","Improved punctuality and trip visibility","Better safety for students and passengers","Route optimization for operational efficiency"],
        image: "/servieces_new/bus.png",
        imageBgClass: "",
    },
    {
        tag: "SOFTWARE SOLUTION AND SERVICES",
        tagClass: "",
        bgColor: "#FCE7F3",
        color: "#EC4899",
        tagIcon: (<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>),
        title: "Digital Marketing",
        description: "Result-driven digital marketing to grow your online presence.",
        bullets: ["SEO to improve search engine visibility","Social media marketing for audience engagement","Paid campaigns for lead generation","Content strategies to build brand authority","Performance tracking with measurable results"],
        image: "/servieces_new/digitalMarketing.png",
        imageBgClass: "",
    },
    {
        tag: "SOFTWARE SOLUTION AND SERVICES",
        tagClass: "",
        bgColor: "#CCFBF1",
        color: "#14B8A6",
        tagIcon: (<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>),
        title: "University Software",
        description: "Complete university management software for academic excellence.",
        bullets: ["Admission and enrollment management","Attendance and examination control","Academic records in one platform","Transparent reporting and administration","Improved institutional efficiency and planning"],
        image: "/servieces_new/universitySoftware.png",
        imageBgClass: "",
    },
    {
        tag: "SOFTWARE SOLUTION AND SERVICES",
        tagClass: "",
        bgColor: "#E0E7FF",
        color: "#6366F1",
        tagIcon: (<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>),
        title: "Hostel Management App Development",
        description: "Smart hostel management apps for smooth and organized operations.",
        bullets: ["Student registration and room allocation","Attendance and resident monitoring","Fee collection and payment tracking","Complaint and maintenance handling","Better administration and resident experience"],
        image: "/servieces_new/hostel.png",
        imageBgClass: "",
    },
    {
        tag: "SOFTWARE SOLUTION AND SERVICES",
        tagClass: "",
        bgColor: "#FEF9C3",
        color: "#EAB308",
        tagIcon: (<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>),
        title: "Custom Software Solutions",
        description: "Tailor-made software designed around your business goals.",
        bullets: ["Fully customized application development","Scalable and flexible digital solutions","User-friendly design and functionality","Business-specific workflow implementation","Future-ready software for growing needs"],
        image: "/servieces_new/Custom_software.png",
        imageBgClass: "",
    },
    {
        tag: "PRODUCTS & SOLUTIONS",
        tagClass: "",
        bgColor: "#EBF5FF",
        color: "#3B82F6",
        tagIcon: (<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>),
        title: "BIT-SMART",
        description: "Unified smart hardware ecosystem for modern institutions.",
        bullets: ["Seamless hardware and system integration","Smart automation for daily operations","Efficient environmental and utility control","Reduced manual monitoring and energy waste","Improved campus-wide operational performance"],
        image: "/servieces_new/bitsmart.png",
        imageBgClass: "",
    },
    {
        tag: "PRODUCTS & SOLUTIONS",
        tagClass: "",
        bgColor: "#F3E8FF",
        color: "#9333EA",
        tagIcon: (<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>),
        title: "BIO-MATRIX",
        description: "Advanced biometric systems for secure attendance and access control.",
        bullets: ["Fast student and staff check-ins","Proxy-free attendance management","Cloud-synced access and attendance data","Enhanced campus security and control","Ideal for high foot-traffic environments"],
        image: "/servieces_new/biomatrix.png",
        imageBgClass: "",
    },
    {
        tag: "PRODUCTS & SOLUTIONS",
        tagClass: "",
        bgColor: "#DCFCE7",
        color: "#16A34A",
        tagIcon: (<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>),
        title: "INTERACTIVE PANEL",
        description: "High-definition smart panels for engaging digital learning.",
        bullets: ["4K display with multi-touch interaction","Interactive teaching and presentation tools","Live annotation and content sharing","Better classroom collaboration and engagement","Immersive visual learning experience"],
        image: "/servieces_new/interactivepanel.png",
        imageBgClass: "",
    },
    {
        tag: "PRODUCTS & SOLUTIONS",
        tagClass: "",
        bgColor: "#FEE2E2",
        color: "#EF4444",
        tagIcon: (<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>),
        title: "CCTV-SOLUTION",
        description: "Enterprise-grade CCTV systems for complete campus surveillance.",
        bullets: ["High-resolution 24/7 security monitoring","Clear footage even in low-light conditions","Coverage for classrooms, corridors, and gates","Centralized remote viewing dashboard","Improved safety for students and staff"],
        image: "/servieces_new/cctv.png",
        imageBgClass: "",
    },
    {
        tag: "PRODUCTS & SOLUTIONS",
        tagClass: "",
        bgColor: "#FFEDD5",
        color: "#F97316",
        tagIcon: (<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>),
        title: "DIGITAL SCHOOL BROADCAST SYSTEM",
        description: "Smart broadcast and PA systems for instant campus communication.",
        bullets: ["Clear campus-wide audio announcements","Automated bell and schedule management","Emergency alert broadcasting support","Zoned communication for selected areas","Reliable and seamless daily operations"],
        image: "/servieces_new/digitalbroadcast.png",
        imageBgClass: "",
    },
    {
        tag: "PRODUCTS & SOLUTIONS",
        tagClass: "",
        bgColor: "#FCE7F3",
        color: "#EC4899",
        tagIcon: (<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>),
        title: "ID CARD SOLUTION",
        description: "Smart identity card solutions for secure campus management.",
        bullets: ["Durable PVC card printing solutions","RFID, barcode, and magnetic stripe support","Custom design for students and staff","Bulk printing for quick annual issuance","Better identity and access management"],
        image: "/servieces_new/idcard.png",
        imageBgClass: "",
    },
    {
        tag: "PRODUCTS & SOLUTIONS",
        tagClass: "",
        bgColor: "#CCFBF1",
        color: "#14B8A6",
        tagIcon: (<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>),
        title: "BADGES",
        description: "Premium custom badges that reflect pride, authority, and identity.",
        bullets: ["Custom badges for students and staff","Ideal for prefects, captains, and councils","Durable metal and enamel finish","Elegant design with premium detailing","Long-lasting and fade-resistant quality"],
        image: "/servieces_new/badges.png",
        imageBgClass: "",
    },
    {
        tag: "PRODUCTS & SOLUTIONS",
        tagClass: "",
        bgColor: "#E0E7FF",
        color: "#6366F1",
        tagIcon: (<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>),
        title: "BROCHURES",
        description: "Premium brochure design and printing for impactful communication.",
        bullets: ["Professionally designed school brochures","High-quality printing with premium paper stock","Strong visual presentation of your brand","Ideal for admissions and promotions","Clear communication of academic excellence"],
        image: "/servieces_new/broucher.png",
        imageBgClass: "",
    },
    {
        tag: "PRODUCTS & SOLUTIONS",
        tagClass: "",
        bgColor: "#FEF9C3",
        color: "#EAB308",
        tagIcon: (<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>),
        title: "COMPUTER SOLUTION",
        description: "Complete computer lab solutions for modern digital education.",
        bullets: ["Supply of laptops, desktops, and accessories","Setup for high-performance computer labs","Reliable networking and peripheral support","Solutions built for educational environments","Maintenance support for uninterrupted use"],
        image: "/servieces_new/computersolution.png",
        imageBgClass: "",
    },
    {
        tag: "PRODUCTS & SOLUTIONS",
        tagClass: "",
        bgColor: "#EBF5FF",
        color: "#3B82F6",
        tagIcon: (<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>),
        title: "ALL TYPE PRINTERS",
        description: "Heavy-duty printing solutions for fast and reliable document handling.",
        bullets: ["Commercial printers, scanners, and copiers","High-speed bulk printing capability","Suitable for exams and admin records","Cost-effective printing infrastructure","Ongoing maintenance and technical support"],
        image: "/servieces_new/printing.png",
        imageBgClass: "",
    },
    {
        tag: "PRODUCTS & SOLUTIONS",
        tagClass: "",
        bgColor: "#F3E8FF",
        color: "#9333EA",
        tagIcon: (<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>),
        title: "ANY TIME FEES MACHINE",
        description: "Self-service fee payment kiosks for convenient campus transactions.",
        bullets: ["24/7 on-campus fee payment access","Supports cash, cards, and digital wallets","Faster fee collection and processing","Reduces queues at the accounts office","Enhances parent convenience and satisfaction"],
        image: "/servieces_new/atfm.png",
        imageBgClass: "",
    },
    {
        tag: "PRODUCTS & SOLUTIONS",
        tagClass: "",
        bgColor: "#DCFCE7",
        color: "#16A34A",
        tagIcon: (<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>),
        title: "PLAY GROUND MATERIAL",
        description: "Safe and durable playground solutions for active learning spaces.",
        bullets: ["Slides, swings, and play structures","Weather-resistant and durable materials","Safe flooring with impact protection","Designed as per safety standards","Promotes physical activity and child development"],
        image: "/servieces_new/playground.png",
        imageBgClass: "",
    },
];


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
            <div style={{ marginTop: '1.5rem' }}>
                <ul className="flex flex-col gap-5 m-0 p-0 list-none w-full">
                    {bullets.map((point, i) => (
                        <li key={i} className="flex items-start gap-4" style={{ textAlign: 'left' }}>
                            <span className={`w-3.5 h-3.5 mt-2 rounded-full flex-shrink-0 ${colors[i % colors.length]}`}></span>
                            <span className="text-gray-800 font-medium text-base sm:text-lg text-left inline-block w-[calc(100%-2rem)] md:mt-0.5">{point}</span>
                        </li>
                    ))}
                </ul>
            </div>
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
                                            className={`p-services_item${index === 0 ? ' is-active' : ''}`}
                                        >
                                            <div className="p-services_content-wrap">
                                                <div 
                                                    className={`services_tag${service.tagClass ? ' ' + service.tagClass : ''}`}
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
                                                    <p className="services_para text-size-xlarge text-left" style={{ textAlign: 'left' }}>{service.description}</p>
                                                    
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
                                                className={`p-services_sticky-item${index === 0 ? ' is-active' : ''}`}
                                            >
                                                <div className="p-services_img">
                                                    <div 
                                                        className={`p-services_img-bg${service.imageBgClass ? ' ' + service.imageBgClass : ''}`}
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
                                            className={`p-services_mobile-img-bg${service.imageBgClass ? ' ' + service.imageBgClass : ''}`}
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
                                            className={`services_tag${service.tagClass ? ' ' + service.tagClass : ''}`}
                                            style={{ backgroundColor: service.bgColor, color: service.color, marginBottom: '1rem', display: 'inline-flex' }}
                                        >
                                            <div className="icon-embed-xsmall w-embed">
                                                {service.tagIcon}
                                            </div>
                                            <div>{service.tag}</div>
                                        </div>
                                        <h2 className="services_sub-heading heading-style-h2" style={{ textAlign: "left" }}>{service.title}</h2>
                                        <p className="services_para text-left" style={{ textAlign: "left", marginBottom: '1rem' }}>{service.description}</p>
                                        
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
