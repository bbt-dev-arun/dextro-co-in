import SEO from '../components/SEO';
import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import servicesHeroImg from '../assets/services_hero.png';
import webDevImg from '../assets/products/website-development.png';
import erpImg from '../assets/products/school-management-erp.png';
import devImg from '../assets/products/employee-management.png';
import supportImg from '../assets/products/payment-gateway-integration.png';

gsap.registerPlugin(ScrollTrigger, Flip);

const servicesList = [
    {
        id: "card-1",
        tag: "WEB APP",
        title: "Digital Transformation & Web Apps",
        desc: "End-to-end modernization of your legacy systems into scalable cloud architectures and highly responsive web applications.",
        image: webDevImg,
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
        ),
        accentColor: "#1C3B87"
    },
    {
        id: "card-2",
        tag: "ERP SYSTEMS",
        title: "Enterprise Implementation",
        desc: "Seamless deployment of tailored ERP solutions for schools and universities, bridging complex structural gaps.",
        image: erpImg,
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
        ),
        accentColor: "#C49B47"
    },
    {
        id: "card-3",
        tag: "DEV SOLUTIONS",
        title: "Custom App Development",
        desc: "Bespoke mobile and web applications designed for maximum user engagement and internal operability.",
        image: devImg,
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
            </svg>
        ),
        accentColor: "#0ea5e9"
    },
    {
        id: "card-4",
        tag: "PRIORITY CARE",
        title: "24/7 Premium Support",
        desc: "Dedicated round-the-clock technical assistance ensuring absolute zero downtime for your critical infrastructure.",
        image: supportImg,
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
        ),
        accentColor: "#10b981"
    }
];

const MarqueeRow = ({ items, reverse = false }) => {
    const trackRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const track = trackRef.current;
            if (!track) return;
            const totalWidth = track.scrollWidth / 2;

            gsap.to(track, {
                x: reverse ? totalWidth : -totalWidth,
                duration: 40,
                ease: "none",
                repeat: -1,
                modifiers: {
                    x: gsap.utils.unitize(x => {
                        const val = parseFloat(x);
                        return reverse
                            ? (val % totalWidth) - totalWidth
                            : (val % totalWidth);
                    })
                }
            });
        }, trackRef);
        return () => ctx.revert();
    }, [reverse]);

    const doubleItems = [...items, ...items];

    return (
        <div className={`schs-marquee_wrap ${reverse ? 'is-reverse' : ''}`}>
            <div ref={trackRef} className={`schs-marquee_track ${reverse ? 'is-reverse' : ''}`}>
                <div className="schs-marquee_list">
                    <div className="schs-marquee_list-items">
                        {doubleItems.map((item, idx) => (
                            <React.Fragment key={idx}>
                                <div className="schs-marquee_title">{item.title}</div>
                                {idx < doubleItems.length - 1 && (
                                    <div className={`schs-marquee_dot ${item.dotClass || ''}`}></div>
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </div>
            <div className="schs-marquee_gradient"></div>
            <div className="schs-marquee_gradient is-right-side"></div>
        </div>
    );
};

const Services = () => {
    const mainRef = useRef(null);
    const heroRef = useRef(null);

    useLayoutEffect(() => {
        window.scrollTo(0, 0);

        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            // 1. Text flying in animation
            const titleWords = gsap.utils.toArray('.s-hero_header-span');
            titleWords.forEach((word, i) => {
                tl.from(word, {
                    z: "100rem",
                    x: i % 2 === 0 ? "-400%" : "400%",
                    y: i % 3 === 0 ? "-400%" : "400%",
                    scale: 3.5,
                    duration: 2,
                    ease: "power2.out"
                }, 0);
            });

            const descWords = gsap.utils.toArray('.s-hero_para-span');
            descWords.forEach((word, i) => {
                tl.from(word, {
                    z: "80rem",
                    x: i % 2 === 0 ? "800%" : "-800%",
                    y: i % 3 === 0 ? "300%" : "-300%",
                    scale: 2.5,
                    duration: 2,
                    ease: "power2.out"
                }, 0);
            });

            // 2. Hero Background Elements
            tl.from("[hero-circle-1]", { scale: 0, duration: 2, ease: "back.out(1.7)" }, 0.2);
            tl.from("[hero-circle-2]", { scale: 0, duration: 2.4, ease: "back.out(1.7)" }, "<.2");
            tl.from("[hero-circle-3]", { scale: 0, duration: 2.2, ease: "back.out(1.7)" }, "<.2");

            // 3. Hero Element scaling
            tl.from("[hero-lottie]", { scale: 1.4, opacity: 0, duration: 1.2, ease: "power2.out" }, 1.4);

            // 4. Slide in wrap & remove bg
            tl.to("[hero-wrap]", { y: "0vh", delay: 1.8, duration: 0.8, ease: "power2.out" }, 0);
            tl.to("[hero-bg]", { opacity: 0, display: "none", duration: 0.4, ease: "power2.out" });

            // 5. ScrollTrigger Flip Animation
            const zones = gsap.utils.toArray('[js-scrollflip-element="zone"]');
            const target = document.querySelector('[js-scrollflip-element="target"]');

            if (zones.length >= 2 && target) {
                const flipTl = gsap.timeline({
                    scrollTrigger: {
                        trigger: zones[0],
                        start: "top center",
                        endTrigger: zones[1],
                        end: "top center",
                        scrub: 1,
                    },
                });

                flipTl.add(
                    Flip.fit(target, zones[1], {
                        duration: 1,
                        ease: "power2.inOut",
                    })
                );
            }

            // Marquee Animation
            const marqueeTarget = document.querySelector('[schs-marquee-wrap]');
            if (marqueeTarget?.parentElement) {
                gsap.from(marqueeTarget, {
                    y: "-150%",
                    opacity: 0,
                    scale: 1.5,
                    duration: 1.4,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: marqueeTarget.parentElement,
                        start: "top 95%",
                        end: "bottom center",
                        scrub: 1,
                    }
                });
            }

            // Stats Animation
            gsap.from('.stats_item', {
                scrollTrigger: {
                    trigger: '.section_stats',
                    start: 'top 80%',
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power2.out'
            });

        }, mainRef);

        return () => ctx.revert();
    }, []);

    const titleWords = "Premium Services for Modern Enterprises".split(' ');
    const descWords = "We partner with visionary organizations to build robust digital ecosystems that scale effortlessly.".split(' ');

    const row1 = [
        { title: "Digital Transformation" },
        { title: "Custom ERPs", dotClass: "is-blue" },
        { title: "Cloud Strategy", dotClass: "is-pink" },
        { title: "IT Solutions", dotClass: "is-orange" },
        { title: "System Integrations", dotClass: "is-purple" },
        { title: "Data Security", dotClass: "is-blue" }
    ];

    const row2 = [
        { title: "Infrastructure", dotClass: "is-blue" },
        { title: "Mobile Apps" },
        { title: "Consulting", dotClass: "is-blue" },
        { title: "Tech Strategy", dotClass: "is-pink" },
        { title: "Web Platforms", dotClass: "is-orange" },
        { title: "Analytics", dotClass: "is-purple" }
    ];

    return (
        <div className="page-wrapper" style={{ opacity: 1 }}>
            <SEO title="Services & Solutions" description="Digital transformation, enterprise ERP, custom app development, and more for schools and institutions by Dextro Campus." />
            <Navbar />
            <main ref={mainRef} className="main-wrapper" style={{ overflow: 'hidden' }}>

                {/* 1. HERO - Exact replica of ForSchoolsHero */}
                <header className="section_schs-hero" ref={heroRef} style={{ perspective: '1000px' }}>
                    <div className="padding-global-v2 padding-section-large">
                        <div className="container-large">
                            <div hero-wrap="true" className="schs-hero_wrap">
                                <div className="schs-hero_header" style={{ maxWidth: '900px', margin: '0 auto' }}>
                                    <h1 className="s-hero_heading heading-style-h2">
                                        {titleWords.map((word, i) => (
                                            <div key={i} className="s-hero_header-span" style={{ display: 'inline-block', marginRight: '0.4rem' }}>{word}</div>
                                        ))}
                                    </h1>
                                    <div className="s-hero_para-wrap">
                                        <div className="s-hero_para" style={{ maxWidth: '800px', margin: '0 auto' }}>
                                            {descWords.map((word, i) => (
                                                <div key={i} className="s-hero_para-span" style={{ display: 'inline-block', marginRight: '0.3rem' }}>{word}</div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div js-scrollflip-element="zone" className="schools-hero_lottie-parent">
                                    <div js-scrollflip-element="target" hero-lottie="true" className="schools-hero_lottie-wrap">
                                        <div className="schools_hero_lottie" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', borderRadius: '1rem', height: '100%', width: '100%', backgroundColor: '#F8F9FA' }}>
                                            <img src={servicesHeroImg} alt="Services" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div hero-bg="true" className="schs_hero_bg">
                        <div hero-circle-1="true" className="schs_hero_circle" style={{ borderColor: '#1C3B87' }}></div>
                        <div hero-circle-2="true" className="schs_hero_circle is-2" style={{ borderColor: '#C49B47' }}></div>
                        <div hero-circle-3="true" className="schs_hero_circle-fill" style={{ backgroundColor: '#1C3B87' }}></div>
                    </div>
                </header>

                {/* 2. MARQUEE SECTION - Replica of ForSchoolsMarquee */}
                <section section-schs-marquee="true" className="section_schs-marquee">
                    <div className="padding-section-small">
                        <div className="schs-marquee_container">
                            <div schs-marquee-wrap="true" className="schs-marquee_component">
                                <MarqueeRow items={row1} />
                                <MarqueeRow items={row2} reverse={true} />
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. OVERVIEW / ZENDA SECTION - Replica of ForSchoolsZenda */}
                <section className="section_schs-zenda">
                    <div className="padding-global-v2 padding-section-medium">
                        <div className="schs-zenda_parent">
                            <div className="schs-zenda_wrap">
                                {/* The Target Image flips into this zone */}
                                <div js-scrollflip-element="zone" className="schs-zenda_img-wap"></div>

                                <div className="schs-zenda_content">
                                    <div className="tag is-text" style={{ borderColor: '#1C3B87', color: '#1C3B87' }}>OVERVIEW</div>
                                    <div className="padding-bottom padding-xsmall"></div>
                                    <h2 className="schs-zenda_heading heading-style-h2">
                                        Comprehensive solutions built specifically for scalability.
                                    </h2>
                                    <div className="padding-bottom padding-medium"></div>
                                    <p className="text-size-large text-weight-normal">
                                        Empower your institution with cutting-edge digital infrastructure. We provide the tools you need to streamline operations and enhance experiences across the board.
                                    </p>
                                    <div className="padding-bottom padding-medium"></div>
                                    <Link className="button w-button" to="/contact" style={{ backgroundColor: '#1C3B87', color: '#fff' }}>
                                        Book a Consultation
                                    </Link>
                                </div>
                                <div className="schs-zenda_bg-layer"></div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 4. STATS SECTION - Replica of ForSchoolsStats */}
                <section className="section_stats" style={{ paddingTop: '8rem', paddingBottom: '8rem' }}>
                    <div className="padding-global-v2 padding-section-large">
                        <div className="container-large">
                            <div className="stats_wrap">
                                <div className="stats_item">
                                    <h2 className="stats_numbers" style={{ color: '#1C3B87' }}>99.9%</h2>
                                    <p className="heading-style-h4 text-color-grey">Guaranteed uptime with our premium cloud solutions.</p>
                                </div>
                                <div className="stats_item is-second">
                                    <h2 className="stats_numbers" style={{ color: '#C49B47' }}>300+</h2>
                                    <p className="heading-style-h4 text-color-grey">Successful digital transformations globally.</p>
                                </div>
                                <div className="stats_item is-third">
                                    <h2 className="stats_numbers" style={{ color: '#4DB8E6' }}>24/7</h2>
                                    <p className="heading-style-h4 text-color-grey">Priority technical support to ensure your success.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 5. SERVICES STICKY GRID - Exact Replica */}
                <section className="section_services" style={{ backgroundColor: '#F8F9FA' }}>
                    <div className="padding-global-v2 padding-section-large">
                        <div className="container-large">
                            <div className="services_wrap">
                                <div className="services_header">
                                    <div className="tag is-text" style={{ borderColor: '#C49B47', color: '#C49B47' }}>OUR EXPERTISE</div>
                                    <div className="padding-bottom padding-small"></div>
                                    <div className="max-width-large align-center" style={{ margin: '0 auto' }}>
                                        <h2 className="services_heading heading-style-h2" style={{ textAlign: 'center' }}>End to End Technology Solutions</h2>
                                    </div>
                                </div>
                                <div className="padding-bottom padding-xxlarge"></div>
                                <div className="services_list">
                                    {servicesList.map((service) => (
                                        <div key={service.id} id={service.id} services-card="true" className="services_sticky-card">
                                            <div className="services_grid">
                                                <div className="services_content-wrap">
                                                    <div className="services_tag">
                                                        <div className="icon-embed-xsmall" style={{ color: service.accentColor }}>{service.icon}</div>
                                                        <div style={{ color: service.accentColor, fontWeight: 'bold' }}>{service.tag}</div>
                                                    </div>
                                                    <div className="services_content">
                                                        <div className="max-width-xxsmall">
                                                            <h2 className="services_sub-heading heading-style-h2">{service.title}</h2>
                                                        </div>
                                                        <div className="padding-bottom padding-xsmall"></div>
                                                        <div className="max-width is-33rem">
                                                            <div className="max-width is-24rem">
                                                                <p className="services_para">{service.desc}</p>
                                                            </div>
                                                        </div>
                                                        <div style={{ marginTop: '2rem' }}>
                                                            <Link to="/contact" style={{ fontWeight: 700, color: service.accentColor, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                                                                Learn More <span>→</span>
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="services_img-wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#e2e8f0' }}>
                                                    <img src={service.image} loading="lazy" alt="" className="img-cover" />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 6. FINAL CTA */}
                <section className="section_about-mission" style={{ paddingTop: '6rem', paddingBottom: '6rem' }}>
                    <div className="padding-global-v2">
                        <div className="container-large">
                            <div style={{ borderRadius: '24px', overflow: 'hidden', height: '500px', position: 'relative', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)' }}>
                                <div className="parallax-bg" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '120%', backgroundImage: `url(${servicesHeroImg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                                <div style={{ position: 'absolute', inset: 0, backgroundColor: '#1C3B87', opacity: 0.85 }}></div>
                                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem' }}>
                                    <h2 className="heading-style-h2" style={{ color: '#F8F9FA', marginBottom: '1.5rem' }}>
                                        The Future of Enterprise Technology is Here.
                                    </h2>
                                    <p className="text-size-xlarge" style={{ color: '#F8F9FA', marginBottom: '2rem', maxWidth: '600px', opacity: 0.9 }}>
                                        Ready to scale your institution with bleeding edge infrastructure? Let's discuss your requirements.
                                    </p>
                                    <Link className="button w-button" to="/contact" style={{ backgroundColor: '#C49B47', color: '#FFF' }}>
                                        Contact Us Today
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

            </main>
            <Footer />
        </div>
    );
};

export default Services;
