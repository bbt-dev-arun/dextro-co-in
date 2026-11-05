import { useLayoutEffect, useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CDN = 'https://cdn.prod.website-files.com/622da43f87e21836ee21bed6';

const PHONE_IMAGES = ['/2.jpg', '/1.jpg', '/3.jpg', '/4.jpg'];

export default function Features() {
    const sectionRef = useRef(null);
    const [activeImg, setActiveImg] = useState(0);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const wrap = sectionRef.current?.querySelector('[feature-wrap]');
            if (!wrap) return;

            /* ─── featureHeader() — exact match from original ─── */
            const headerTl = gsap.timeline({
                scrollTrigger: {
                    trigger: wrap,
                    start: 'top 90%',
                    end: 'bottom 50%',
                    scrub: 1,
                },
            });
            headerTl.from('[feature-element]', {
                y: '8rem',
                opacity: 0,
                duration: 0.8,
                ease: 'power2.out',
                stagger: 0.15,
            }, 0);

            /* ─── sectionFeature() — exact match from original ─── */
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: wrap,
                    start: 'top 90%',
                    end: 'bottom 40%',
                    scrub: 1,
                },
            });

            // Left items
            tl.from('[feature-left-1]', { y: '-12rem', x: '-26rem', scale: 1.2, rotate: '-20deg', duration: 0.8 }, 0);
            tl.from('[feature-left-2]', { y: '-4rem', x: '-28rem', scale: 1.15, rotate: '-8deg', duration: 0.9 }, '<');
            tl.from('[feature-left-3]', { y: '-5rem', x: '-30rem', scale: 1.1, rotate: '-12deg', duration: 0.9 }, '<');
            tl.from('[feature-left-4]', { y: '-3rem', x: '-34rem', scale: 1.25, rotate: '-6deg', duration: 1 }, '<');
            tl.from('[feature-left-5]', { y: '-6rem', x: '-38rem', scale: 1.2, rotate: '-9deg', duration: 1 }, '<');
            tl.from('[feature-left-6]', { y: '-5rem', x: '-40rem', scale: 1.18, rotate: '-7deg', duration: 1.2 }, '<');
            tl.from('[feature-left-7]', { y: '-4rem', x: '-44rem', scale: 1.22, rotate: '-11deg', duration: 1.2 }, '<');
            tl.from('[feature-left-8]', { y: '-3rem', x: '-46rem', scale: 1.1, rotate: '-5deg', duration: 1.2 }, '<');

            // Right items
            tl.from('[feature-right-1]', { y: '-12rem', x: '26rem', scale: 1.2, rotate: '18deg', duration: 0.8 }, 0);
            tl.from('[feature-right-2]', { y: '-4rem', x: '28rem', scale: 1.15, rotate: '8deg', duration: 0.9 }, '<');
            tl.from('[feature-right-3]', { y: '-5rem', x: '30rem', scale: 1.1, rotate: '12deg', duration: 0.9 }, '<');
            tl.from('[feature-right-4]', { y: '-3rem', x: '34rem', scale: 1.25, rotate: '6deg', duration: 1 }, '<');
            tl.from('[feature-right-5]', { y: '-6rem', x: '38rem', scale: 1.2, rotate: '9deg', duration: 1 }, '<');
            tl.from('[feature-right-6]', { y: '-5rem', x: '40rem', scale: 1.18, rotate: '7deg', duration: 1.2 }, '<');
            tl.from('[feature-right-7]', { y: '-4rem', x: '44rem', scale: 1.22, rotate: '11deg', duration: 1.2 }, '<');
            tl.from('[feature-right-8]', { y: '-3rem', x: '46rem', scale: 1.1, rotate: '5deg', duration: 1.2 }, '<');

            // Feature mockup + its children
            tl.from('[feature-mockup]', { scale: 1.6, duration: 0.8, ease: 'power2.out' }, 0);
            tl.from('[mockup-item-left-1]', { x: '-18rem', scale: 1.2, duration: 1.2 }, '<');
            tl.from('[mockup-item-left-2]', { x: '-20rem', scale: 1.1, duration: 1.2 }, '<');
            tl.from('[mockup-item-left-3]', { x: '-24rem', scale: 1.15, duration: 1.2 }, '<');
            tl.from('[mockup-item-right-1]', { x: '14rem', scale: 1.2, duration: 1.2 }, '<');
            tl.from('[mockup-item-right-2]', { x: '18rem', scale: 1.1, duration: 1.2 }, '<');
            tl.from('[mockup-item-right-3]', { x: '20rem', scale: 1.15, duration: 1.2 }, '<');
            tl.from('[mockup-item-right-4]', { x: '24rem', scale: 1.1, duration: 1.2 }, '<');
            // Image fade on scroll — 4 images across the scroll range
            const totalImages = PHONE_IMAGES.length;
            PHONE_IMAGES.forEach((_, i) => {
                ScrollTrigger.create({
                    trigger: wrap,
                    start: `top+=${i * (100 / totalImages)}% 60%`,
                    end: `top+=${(i + 1) * (100 / totalImages)}% 60%`,
                    onEnter: () => setActiveImg(i),
                    onEnterBack: () => setActiveImg(i),
                });
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    useEffect(() => {
        const t = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 500);
        return () => clearTimeout(t);
    }, []);

    return (
        <section className="section_features" ref={sectionRef} style={{ overflow: 'hidden' }}>
            <div className="padding-global-v2 padding-section-large">
                <div className="container-large">
                    <div feature-wrap="" className="features_wrap" style={{ overflowX: 'clip' }}>

                        {/* ── Header ── */}
                        <div className="features_header">
                            <h2 feature-element="" className="features_heading heading-style-h2">
                               Dextro Campus Mobile APP
                            </h2>
                            <div feature-element="" className="max-width is-32rem">
                                <p className="heading-style-h4">
                                    Managing school life shouldn't feel like a full-time job. With Dextro Campus, everything you need is organized in one smart, simple mobile app.
                                </p>
                            </div>
                        </div>

                        {/* ── Feature Grid ── */}
                        <div className="features_grid"><div className="features_row is-space-between"><div feature-left-1="" className="features_item is-1"><div className="features_img-wrap is-activities"><img src="/new_icons/1_new.png" loading="lazy" width="152.5" alt="" className="img-auto" /></div><div className="features_title">Online Fees</div></div><div feature-right-1="" className="features_item is-transport is-2"><div className="features_img-wrap is-transport"><img src="/new_icons/2_new.png" loading="lazy" alt="" className="img-auto" /></div><div className="features_title">Certificate</div></div></div><div className="features_row"><div feature-left-2="" className="features_item is-padding-left"><div className="features_img-wrap is-uniform"><img src="/new_icons/3_new.png" loading="lazy" alt="" className="img-auto" /></div><div className="features_title">Online Class</div></div><div feature-left-3="" className="features_item is-img-only"><div className="features_img-wrap is-cloth"><img src="/new_icons/4_new.png" loading="lazy" width="222.5" height="100" alt="" className="img-auto" /></div></div><div className="features_item is-padding-left"><div className="features_img-wrap is-compass"><img src="/new_icons/5_new.png" loading="lazy" alt="" className="img-auto" /></div><div className="features_title">Supplies</div></div><div feature-right-3="" className="features_item is-img-only"><div className="features_img-wrap is-bread"><img src="/new_icons/6_new.png" loading="lazy" alt="" className="img-auto" /></div></div><div feature-right-2="" className="features_item is-transparent-center"><div className="features_title">Student Council</div></div></div><div className="features_row"><div feature-left-4="" className="features_item is-img-only"><div className="features_img-wrap is-juice-package"><img src="/new_icons/7_new.png" loading="lazy" alt="" className="img-auto" /></div></div><div feature-left-5="" className="features_item is-transparent"><div className="features_img-wrap"><img src="/new_icons/8_new.png" loading="lazy" alt="" className="img-auto" /></div><div className="features_title">Support</div></div><div className="features_item is-padding-left"><div className="features_img-wrap is-compass"><img src="/new_icons/9_new.png" loading="lazy" alt="" className="img-auto" /></div><div className="features_title">Supplies</div></div><div feature-right-4="" className="features_item is-fees"><div className="features_img-wrap is-fees"><img src="/new_icons/10_new.png" loading="lazy" alt="" className="img-auto" /></div><div className="features_title">Live Attendence</div></div><div feature-right-5="" className="features_item is-img-only"><div className="features_img-wrap is-clock"><img src="/4.png" loading="lazy" width="164.5" height="100" alt="" className="img-auto" /></div></div><div feature-right-6="" className="features_item is-padding-left"><div className="features_img-wrap is-compass"><img src="/new_icons/11_new.png" loading="lazy" alt="" className="img-auto" /></div><div className="features_title">Fees History</div></div></div><div className="features_row is-right-align"><div feature-left-6="" className="features_item is-padding-left"><div className="features_img-wrap is-compass"><img src="/new_icons/12_new.png" loading="lazy" alt="" className="img-auto" /></div><div className="features_title">Leave Notes</div></div><div feature-left-7="" className="features_item is-img-only"><div className="features_img-wrap is-paint-brush"><img src="/14.png" loading="lazy" width="163" height="112" alt="" className="img-auto" /></div></div><div feature-left-8="" className="features_item is-padding-left"><div className="features_img-wrap is-compass"><img src="/new_icons/5_new.png" loading="lazy" alt="" className="img-auto" /></div><div className="features_title">Supplies</div></div><div feature-right-7="" className="features_item is-padding-left"><div className="features_img-wrap is-compass"><img src="/8.png" loading="lazy" alt="" className="img-auto" /></div><div className="features_title">Time Table</div></div><div feature-right-8="" className="features_item is-supplies"><div className="features_img-wrap"><img src="/new_icons/9_new.png" loading="lazy" alt="" className="img-auto" /></div><div className="features_title">Results</div></div></div></div>
                        {/* ── Mobile mockup ── */}
                        <div feature-mockup="" className="features_mobile_component">
                            <div className="features_mobile_mockup" style={{ position: 'relative' }}>
                                {/* Phone frame image */}
                                <img src={`${CDN}/67e4084339958da4f71877b4_mobile-mockup.webp`} loading="lazy" width="384" height="780" alt="" className="img-auto" style={{ position: 'relative', zIndex: 2 }} />
                                {/* Screen images behind phone frame */}
                                <div style={{
                                    position: 'absolute',
                                    top: '3.5%',
                                    left: '7%',
                                    width: '86%',
                                    height: '93%',
                                    overflow: 'hidden',
                                    zIndex: 1,
                                    backgroundColor: 'rgb(47 48 92)',
                                }} className="features-mockup-screen">
                                    {PHONE_IMAGES.map((src, i) => (
                                        <img
                                            key={i}
                                            src={src}
                                            alt={`App screen ${i + 1}`}
                                            style={{
                                                position: 'absolute',
                                                inset: 0,
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'contain',
                                                opacity: activeImg === i ? 1 : 0,
                                                transition: 'opacity 0.8s ease',
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
