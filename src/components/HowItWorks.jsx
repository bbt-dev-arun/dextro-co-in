import { useLayoutEffect, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CDN = 'https://cdn.prod.website-files.com/622da43f87e21836ee21bed6';

/* ─── Exact data from original index.html ─── */
const col1Items = [
    { title: `Online Class`, cls: `is-uniform`, img: `/new_icons/3_new.png`, w: `254`, h: `252`, text: `Join interactive online classes for better learning and student engagement.` },
    { title: `Online Fees`, cls: `is-activites`, img: `/new_icons/1_new.png`, w: `238`, h: `248`, text: `Make fast and secure online fee payments anytime from anywhere.` },
    { title: `Result`, cls: `is-bagpack`, img: `/new_icons/9_new.png`, w: `188`, h: `238`, text: `Check your academic results online quickly and securely anytime.` }
];
const col2Items = [
    { title: `Certificate`, cls: `is-transpot`, img: `/new_icons/2_new.png`, w: `100`, h: `100`, text: `Download and verify your official certificates easily through our online portal.` },
    { title: `Live Attendence`, cls: `is-fees`, img: `/new_icons/10_new.png`, w: `100`, h: `100`, text: `Track student attendance live with our smart and secure digital system.` },
    { title: `Canteen`, cls: `is-canteen`, img: `/new_icons/6_new.png`, w: `100`, h: `100`, text: `‘What to pack for lunch’ dilemma? Relax, we've got you.` }
];
const col3Items = [
    { title: `Events`, cls: `is-events`, img: `/new_icons/7_new.png`, w: `830.5`, h: `100`, text: `School play, talent day, colour run? Pay now, cheer later.` },
    { title: `Awards`, cls: `is-supplies`, img: `/new_icons/5_new.png`, w: `100`, h: `100`, text: `Honoring outstanding students for academic performance, talent, and dedication.` },
    { title: `Support`, cls: `is-exams`, img: `/new_icons/8_new.png`, w: `100`, h: `100`, text: `Get quick help and support for all your academic and technical queries.` }
];
const col4Items = [
    { title: `Online Class`, cls: `is-uniform`, img: `/new_icons/3_new.png`, w: `100`, h: `100`, text: `Join interactive online classes for better learning and student engagement.` },
    { title: `Bio-Matrix`, cls: `is-counselling`, img: `/new_icons/4_new.png`, w: `100`, h: `100`, text: `Advanced biometric system for accurate and secure student attendance tracking.` },
    { title: `Activities`, cls: `is-activites`, img: `/new_icons/1_new.png`, w: `100`, h: `100`, text: `Ballet? Basketball? Sign 'em up while sipping your coffee.` }
];

const stats = [
    { num: '100+', label: 'Schools\nOnboarded' },
    { num: '99.9%', label: 'Transaction\nSuccess Rate' },
    { num: '24x7', label: 'Technical\nSupport' },
];

function MarqueeCol({ items, direction = 'up', extraClass = '' }) {
    return (
        <div hiw-marquee-track={direction} className={`hiw_marquee_col ${direction === 'down' ? 'is-bottom-align' : ''} ${extraClass}`}>
            {items.map((item, i) => (
                <div key={i} className="hiw_marquee_block">
                    <h3 className="hiw_marquee_heading heading-style-h5">{item.title}</h3>
                    <div className={`hiw_marquee_img-wrap ${item.cls}`}>
                        <img src={item.img} loading="lazy" width={item.w} height={item.h} alt="" className="img-auto" />
                    </div>
                    <div className="text-wrap-balance">
                        <p className="text-size-small" style={{ whiteSpace: 'pre-line' }}>{item.text}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default function HowItWorks() {
    const sectionRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const wrap = sectionRef.current?.querySelector('[hiw-marquee-wrap]');

            /* ── hiwIntro() — exact match ── */
            const elements = sectionRef.current?.querySelectorAll('[hiw-element]');
            if (elements?.length) {
                gsap.from(elements, {
                    scrollTrigger: {
                        trigger: sectionRef.current?.querySelector('[hiw-content-wrap]'),
                        start: 'top 90%',
                        end: 'bottom 88%',
                        scrub: 1,
                    },
                    opacity: 0,
                    y: '6rem',
                    duration: 0.8,
                    ease: 'power2.out',
                    stagger: 0.2,
                });
            }

            /* ── hiwMarquee() — exact match ──
               Animates the WHOLE column containers, not individual items */
            if (wrap) {
                // "up" columns: from y:0% → y:-68%
                gsap.fromTo(
                    wrap.querySelectorAll('[hiw-marquee-track="up"]'),
                    { y: '0%' },
                    {
                        y: '-68%',
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: wrap,
                            start: 'top 70%',
                            end: 'bottom 40%',
                            scrub: 1,
                        },
                    }
                );

                // "down" columns: from y:4% → y:78%
                gsap.fromTo(
                    wrap.querySelectorAll('[hiw-marquee-track="down"]'),
                    { y: '4%' },
                    {
                        y: '78%',
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: wrap,
                            start: 'top 70%',
                            end: 'bottom 40%',
                            scrub: 1,
                        },
                    }
                );
            }

            /* ── hiwGridItems() — exact match ── */
            const gridWrap = sectionRef.current?.querySelector('[hiw-grid-wrap]');
            if (gridWrap) {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: gridWrap,
                        start: 'top 76%',
                        end: 'bottom 50%',
                        scrub: 1,
                    },
                });
                tl.from(gridWrap.querySelectorAll('[hiw-grid-item]'), {
                    opacity: 0,
                    y: '60%',
                    duration: 1,
                    ease: 'power2.out',
                    stagger: 0.2,
                });
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    useEffect(() => {
        // Refresh ScrollTrigger after a delay to ensure all components and images are loaded
        const t = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 500);
        return () => clearTimeout(t);
    }, []);

    return (
      <section className="section_hiw" ref={sectionRef} style={{ marginTop: '8rem', overflow: 'hidden' }}>
            <div className="padding-global-small-v2 padding-section-large schools-mobile-padding">
                <style>
                    {`
                    @media (max-width: 767px) {
                        .schools-mobile-padding {
                            padding-top: 1rem !important;
                        }
                        .hiw_marquee_component {
                            margin-top: -5rem !important;
                        }
                        .hiw_grid {
                            grid-template-columns: repeat(3, 1fr) !important;
                            grid-column-gap: 0.5rem !important;
                            display: grid !important;
                        }
                        .hiw_item {
                            text-align: center !important;
                        }
                        .hiw_sub-heading {
                            font-size: 1.5rem !important;
                        }
                        .hiw_sub-para {
                            font-size: 0.85rem !important;
                        }
                    }
                    `}
                </style>
                <div className="container-xlarge">
                    <div hiw-wrap="" className="hiw_parent">

                        <div hiw-content-wrap="" className="hiw_wrap">
                            {/* Header */}
                            <div className="hiw_header">
                                <div hiw-element="" className="tag is-text">HOW IT WORKS</div>
                                <div className="padding-bottom padding-xxsmall"></div>
                                <h2 hiw-element="" className="hiw_heading heading-style-h2">
                                    Effortless payments. Total control.
                                </h2>
                            </div>

                            {/* Marquee columns */}
                            <div className="hiw_marquee_component">
                                <div hiw-marquee-wrap="" className="hiw_marquee_wrap">
                                    <MarqueeCol items={col1Items} direction="up" />
                                    <MarqueeCol items={col2Items} direction="down" />
                                    <MarqueeCol items={col3Items} direction="up" extraClass="hide-mobile-landscape" />
                                    <MarqueeCol items={col4Items} direction="down" extraClass="hide-tablet" />
                                </div>
                                <div className="hiw_marquee_bg"></div>
                                <div className="hiw_marquee_bg is-bottom"></div>
                            </div>
                        </div>

                        {/* Stats grid */}
                        <div hiw-grid-wrap="" className="hiw_grid">
                            {stats.map((s, i) => (
                                <div key={i} hiw-grid-item="" className="hiw_item">
                                    <h3 className="hiw_sub-heading heading-style-h3">{s.num}</h3>
                                    <p className="hiw_sub-para heading-style-h5" style={{ whiteSpace: 'pre-line' }}>
                                        {s.label}
                                    </p>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
