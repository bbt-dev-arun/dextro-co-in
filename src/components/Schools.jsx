import { useLayoutEffect, useRef, useEffect } from 'react';
import lottie from 'lottie-web';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HomeMarquee from './HomeMarquee';

gsap.registerPlugin(ScrollTrigger);

const CDN = 'https://cdn.prod.website-files.com/622da43f87e21836ee21bed6';
const LOTTIE_URL = `/campus_library_v3.json`;

const schoolLogos = [
    { src: `/icons/logos/Claridges (1) 2.png` },
    { src: `/icons/logos/Frame 2155.png` },
    { src: `/icons/logos/GNYAN LOGO 3-1 2.png` },
    { src: `/icons/logos/appLogo-1.png` },
    { src: `/icons/logos/appLogo-2.png` },
    { src: `/icons/logos/appLogo.png` },
    { src: `/icons/logos/girijaMatre.png` },
    { src: `/icons/logos/holy_spirit 1.png` },
    { src: `/icons/logos/poorna.png` },
    { src: `/icons/logos/rajiv 3.png` },
    { src: `/icons/logos/sch1.png` },
    { src: `/icons/logos/sch10.png` },
    { src: `/icons/logos/sch2.png` },
    { src: `/icons/logos/sch4.png` },
    { src: `/icons/logos/sch6.png` },
    { src: `/icons/logos/sch7.png` },
    { src: `/icons/logos/sch8.png` },
    { src: `/icons/logos/sch9.png` },
    { src: `/icons/logos/sparkle_logo.png` },
    { src: `/icons/logos/stjerome 3 3.png` },
    { src: `/icons/logos/varma 3.png` }
];

const newSchoolLogos = [
    { src: `/new_icons/1_new.png` },
    { src: `/new_icons/2_new.png` },
    { src: `/new_icons/3_new.png` },
    { src: `/new_icons/4_new.png` },
    { src: `/new_icons/5_new.png` },
    { src: `/new_icons/6_new.png` },
    { src: `/new_icons/7_new.png` },
    { src: `/new_icons/8_new.png` },
    { src: `/new_icons/9_new.png` },
    { src: `/new_icons/10_new.png` },
    { src: `/new_icons/11_new.png` },
    { src: `/new_icons/12_new.png` }
];

const logo1Logos = [
    { src: `/icons/logo_1/1.png` },
    { src: `/icons/logo_1/2.png` },
    { src: `/icons/logo_1/3.png` },
    { src: `/icons/logo_1/4.png` },
    { src: `/icons/logo_1/5.png` },
    { src: `/icons/logo_1/6.png` },
    { src: `/icons/logo_1/7.png` },
    { src: `/icons/logo_1/8.png` },
    { src: `/icons/logo_1/9.png` },
    { src: `/icons/logo_1/10.png` }
];

export default function Schools() {
    const sectionRef = useRef(null);
    const lottieRef = useRef(null);
    const animRef = useRef(null);

    // 1. Lottie Logic
    useEffect(() => {
        if (!lottieRef.current) return;

        let anim = null;
        let st = null;

        const loadAnim = () => {
            anim = lottie.loadAnimation({
                container: lottieRef.current,
                renderer: 'svg', // SVG is more reliable for visibility
                loop: false,
                autoplay: false,
                path: LOTTIE_URL,
                rendererSettings: {
                    preserveAspectRatio: 'xMidYMid meet',
                }
            });
            animRef.current = anim;

            anim.addEventListener('DOMLoaded', () => {
                // Solid initialization
                const playhead = { frame: 0 };
                st = gsap.to(playhead, {
                    frame: anim.totalFrames - 1,
                    ease: "none",
                    scrollTrigger: {
                        trigger: lottieRef.current,
                        start: 'top 95%',
                        end: 'bottom 5%',
                        scrub: 1,
                    },
                    onUpdate: () => {
                        if (anim) anim.goToAndStop(playhead.frame, true);
                    }
                });
                // Ensure first frame is visible
                setTimeout(() => anim.goToAndStop(0, true), 50);
                ScrollTrigger.refresh();
            });
        };

        const timer = setTimeout(loadAnim, 100);

        return () => {
            clearTimeout(timer);
            if (st) st.kill();
            if (anim) anim.destroy();
        };
    }, []);

    // 2. GSAP Content Animations
    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const wrap = sectionRef.current?.querySelector('[school-wrap]');
            const schoolIcon = sectionRef.current?.querySelector('[school-icon]');
            const schoolElements = sectionRef.current?.querySelectorAll('[school-element]');

            if (wrap && schoolIcon && schoolElements?.length) {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: wrap,
                        start: 'top 90%',
                        end: 'center 80%',
                        scrub: true
                    },
                });
                tl.from(schoolIcon, { scale: 0.8, opacity: 0, y: '6rem', duration: 0.6, ease: 'expo.inOut' });
                tl.from(schoolElements, { opacity: 0, y: '6rem', duration: 0.8, ease: 'power2.out', stagger: 0.2 }, '-=0.4');
            }

            const parallaxBgs = sectionRef.current?.querySelectorAll('.parallax-bg');
            if (parallaxBgs?.length) {
                gsap.to(parallaxBgs, {
                    y: '-120px',
                    ease: 'none',
                    scrollTrigger: {
                        trigger: wrap,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: true
                    }
                });
            }

            // Globe floating animation
            gsap.to('.institutes_globe_item', {
                y: "10px",
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: "power1.inOut",
                stagger: {
                    amount: 2,
                    from: "random"
                }
            });

            // Globe rotation animations
            gsap.to('[small-circle]', {
                rotate: 360,
                duration: 60,
                repeat: -1,
                ease: "none"
            });
            gsap.to('[small-circle-item]', {
                rotate: -360,
                duration: 60,
                repeat: -1,
                ease: "none"
            });
            gsap.to('[large-circle]', {
                rotate: -360,
                duration: 80,
                repeat: -1,
                ease: "none"
            });
            gsap.to('[large-circle-item]', {
                rotate: 360,
                duration: 80,
                repeat: -1,
                ease: "none"
            });

            /* 
            const logoGrid = sectionRef.current?.querySelector('.schools_grid');
            if (logoGrid) {
                const logoItems = logoGrid.querySelectorAll('.schools_item');
                gsap.from(logoItems, {
                    y: -180,
                    opacity: 0,
                    scale: 0.7,
                    stagger: {
                        amount: 0.8,
                        from: "start",
                        grid: [2, 6]
                    },
                    duration: 1.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: logoGrid,
                        start: 'top 95%',
                        end: 'bottom 50%',
                        scrub: 1.5,
                    },
                });
            }
            */
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    // 3. Global Refresh
    useEffect(() => {
        const timer = setTimeout(() => ScrollTrigger.refresh(), 1000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section className="section_schools" ref={sectionRef} style={{ overflow: 'hidden' }}>
            <div className="padding-global-v2 padding-section-large">
                <div className="container-large">
                    <div className="schools_wrap">

                        {/* Decorative Glows */}
                        <div className="schools_glow is-left"></div>
                        <div className="schools_glow is-right"></div>

                        <style>
                            {`
                            @media (max-width: 767px) {
                                .parallax-bg {
                                    display: none !important;
                                }
                                .padding-section-large {
                                    padding-bottom: 0 !important;
                                }
                                .section_schools {
                                    padding-bottom: 12rem !important;
                                }
                                .schools_lottie-wrap {
                                    width: 235% !important;
                                    margin-top: -7rem !important;
                                }
                                .schools_header.is-integrated {
                                    position: absolute !important;
                                    bottom: 15% !important; /* Center the heading in the crescent */
                                    left: 50% !important;
                                    transform: translateX(-50%) !important;
                                    width: 90% !important;
                                    z-index: 10 !important;
                                    margin-top: 0 !important;
                                    padding-bottom: 0 !important;
                                    pointer-events: none;
                                }
                                .schools_header.is-integrated .schools_para {
                                    display: none !important; /* Hide paragraph on mobile as requested */
                                }
                                .schools_header.is-integrated .schools_heading {
                                    font-size: 1.5rem !important;
                                    color: #fff !important;
                                    text-shadow: 0 2px 4px rgba(0,0,0,0.3);
                                }
                            }
                            `}
                        </style>


                        {/* ── Header + Lottie side-by-side ── */}
                        <div school-wrap="" className="schools_header-wrap" style={{ position: 'relative' }}>
                            {/* Floating Parallax Background Objects */}
                            <img src="new_icons/6_new.png" className="parallax-bg" alt="certificate" style={{ position: 'absolute', top: '10%', left: '-5%', width: '250px', opacity: 0.15, zIndex: 0, filter: 'grayscale(100%)' }} />
                            <img src="/trophy.png" className="parallax-bg" alt="trophy" style={{ position: 'absolute', top: '5%', right: '-5%', width: '220px', opacity: 0.15, zIndex: 0, filter: 'grayscale(100%)' }} />
                            <img src="/logo.png" className="parallax-bg" alt="erp" style={{ position: 'absolute', bottom: '30%', left: '-10%', width: '280px', opacity: 0.1, zIndex: 0, filter: 'grayscale(100%)' }} />
                            <img src="/certificate.png" className="parallax-bg" alt="certificate" style={{ position: 'absolute', bottom: '25%', right: '-12%', width: '250px', opacity: 0.1, zIndex: 0, filter: 'grayscale(100%)' }} />

                            <div className="schools_header" style={{ position: 'relative', zIndex: 5 }}>
                                <div school-icon="" className="schools_icon-wrap">
                                    <div className="schools_icon-inner">
                                        <img src={`${CDN}/67e397d50fcc10ce71f963a4_IcBaselineLocationOn.svg`}
                                            loading="lazy" alt="" className="img-auto" />
                                    </div>
                                </div>
                                <div school-element="" className="tag is-text">INSTITUTIONS</div>
                                <h2 school-element="" className="schools_heading heading-style-h2">
                                    Trusted by 500+ Institutions
                                </h2>
                                <p school-element="" className="schools_para">
                                    for managing payments and financial operations
                                </p>
                            </div>

                            <div className="schools_lottie-wrap" style={{ width: '280%', left: '50%', transform: 'translate(-50%)', marginTop: '-8rem', position: 'relative', zIndex: 5 }}>
                                <div school-lottie="" className="schools_lottie-placeholder">
                                    <div ref={lottieRef} className="schools_lottie" style={{ minHeight: '280px', width: '100%' }} />
                                </div>
                            </div>
                        </div>

                        {/* ── HomeMarquee Section ── */}
                        <div style={{ position: 'relative', zIndex: 10, marginTop: '-5rem' }}>
                            <HomeMarquee />
                        </div>

                        {/* ── "Integrated. Automated. Empowered." heading block (from image) ── */}
                        <div className="schools_header is-integrated">
                            {/* <h2 className="schools_heading heading-style-h2" style={{ textAlign: 'center' }}>
                                Integrated. Automated. Empowered.
                            </h2> */}
                            <p className="schools_para" style={{ textAlign: 'center', maxWidth: '800px', marginLeft: 'auto', marginRight: 'auto', opacity: 1 }}>
                                Dextro Campus delivers financial solutions built specifically for education.
                            </p>
                        </div>

                        {/* ── Globe Section replacing the old logo grid ── */}
                        <div className="institutes_wrap">
                            <div className="institutes_globe_component">
                                <div className="institutes_globe_parent">
                                    <div className="institutes_globe_wrap">
                                        <img
                                            src="/globe_custom_v2.png"
                                            loading="lazy"
                                            alt="Globe"
                                            className="img-auto"
                                        />
                                    </div>
                                    <div className="institutes_globe_circle-wrap">
                                        <div small-circle="true" className="institutes_globe_circle">
                                            {Array.from({ length: 14 }).map((_, i) => {
                                                const logo = logo1Logos[i % logo1Logos.length];
                                                return (
                                                    <div key={i} small-circle-item="true" className={`institutes_globe_item is-${i + 1}`}>
                                                        <div className="schools_logo-wrap">
                                                            <img src={logo.src} alt="" className="img-auto" />
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                        <div large-circle="true" className="institutes_globe_circle is-large">
                                            {Array.from({ length: 21 }).map((_, i) => {
                                                const logo = schoolLogos[(i + 5) % schoolLogos.length];
                                                return (
                                                    <div key={i} large-circle-item="true" className={`institutes_globe_item is-large-${i + 1}`}>
                                                        <div className="schools_logo-wrap">
                                                            <img src={logo.src} alt="" className="img-auto" />
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                    <div className="institutes_globe_gradient"></div>
                                    <div className="institutes_globe_gradient is-top"></div>
                                </div>
                            </div>
                        </div>

                        {/* ── Old static logo component commented out ── */}
                        {/* 
                        <div className="schools_logo-component">
                            <div className="schools_grid">
                                {schoolLogos.map((logo, i) => {
                                    const col = i % 6;
                                    const domeOffset = (col === 0 || col === 5) ? '40px' : (col === 1 || col === 4) ? '20px' : '0px';
                                    return (
                                        <div key={i} className="schools_item" style={{ '--dome-y': domeOffset }}>
                                            <div className="schools_logo-wrap">
                                                <img src={logo.src} loading="lazy" width={logo.w} height={logo.h} alt="" className="img-auto" />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="button_component">
                                <a href="/for-schools" className="button-v2 is-primary w-inline-block">
                                    <span className="button-v2_bg">
                                        <span style={{ '--index': 0 }} className="button-v2_bg-inner is-first" />
                                        <span style={{ '--index': 1 }} className="button-v2_bg-inner is-second" />
                                    </span>
                                    <span data-text="Explore" className="button-v2_inner">
                                        <span className="button-v2_text">Explore</span>
                                    </span>
                                </a>
                            </div>
                        </div>
                        */}

                    </div>
                </div>
            </div>
        </section >
    );
}
