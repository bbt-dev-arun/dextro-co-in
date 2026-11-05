import React, { useLayoutEffect, useRef, useEffect } from 'react';
import lottie from 'lottie-web';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const Rewards = () => {
    const componentRef = useRef(null);
    const lottieRef = useRef(null);
    const lottieRef2 = useRef(null);

    useEffect(() => {
        let anim1, anim2;
        if (lottieRef.current) {
            anim1 = lottie.loadAnimation({
                container: lottieRef.current,
                renderer: 'svg',
                loop: true,
                autoplay: true,
                path: '/simple_ai_pulse.json'
            });
        }
        if (lottieRef2.current) {
            anim2 = lottie.loadAnimation({
                container: lottieRef2.current,
                renderer: 'svg',
                loop: true,
                autoplay: true,
                path: '/simple_ai_pulse.json'
            });
        }
        return () => {
            if (anim1) anim1.destroy();
            if (anim2) anim2.destroy();
        };
    }, []);

    useLayoutEffect(() => {
        if (!componentRef.current) return;

        const isMobile = window.innerWidth < 991;
        // Context for localized selection
        let ctx = gsap.context(() => {
            // 1. Rewards Intro Parallax
            const tlIntro = gsap.timeline({
                scrollTrigger: {
                    trigger: "[rewards-wrap]",
                    start: "top 90%",
                    end: "bottom 66%",
                    scrub: 1,
                }
            });

            tlIntro.from("[rewards-element]", {
                y: "4rem",
                opacity: 0,
                duration: 0.4,
                ease: "power2.out",
                stagger: 0.15
            }, 0);

            if (!isMobile) {
                tlIntro.from("[rewards-block-1]", { y: "42rem", duration: 0.8 }, 0);
                tlIntro.from("[rewards-block-2]", { y: "36rem", duration: 0.8 }, "<");
                tlIntro.from("[rewards-block-3]", { y: "40rem", duration: 0.8 }, "<");
                tlIntro.from("[rewards-block-4]", { y: "38rem", duration: 0.8 }, "<");
                tlIntro.from("[rewards-block-5]", { y: "30rem", duration: 0.8 }, "<");
                tlIntro.from("[rewards-block-6]", { y: "20rem", duration: 0.8 }, "<");
                tlIntro.from("[rewards-block-7]", { y: "28rem", duration: 0.8 }, "<");

                tlIntro.from("[rewards-img-1]", { y: "28rem", scale: 0.2, duration: 0.8 }, 0);
                tlIntro.from("[rewards-img-2]", { y: "24rem", z: "80rem", scale: 0.2, duration: 0.8 }, "<");
                tlIntro.from("[rewards-img-3]", { y: "26rem", scale: 0.2, duration: 0.8 }, "<");
                tlIntro.from("[rewards-img-4]", { y: "25rem", scale: 0.2, duration: 0.8 }, "<");

                tlIntro.from("[rewards-coin-1]", { y: "48rem", rotate: "-340deg", duration: 1.2 }, 0);
                tlIntro.from("[rewards-coin-2]", { y: "52rem", rotate: "380deg", duration: 1.2 }, "<");

                tlIntro.from("[rewards-item-1]", { y: "-30rem", z: "80rem", duration: 1 }, 0);
                tlIntro.from("[rewards-item-2]", { y: "-35rem", z: "80rem", duration: 1.6 }, "<");
                tlIntro.from("[rewards-item-3]", { y: "-32rem", z: "80rem", duration: 1.5 }, "<");

                // New Service Images Parallax
                tlIntro.from("[rewards-service-1]", { y: "30rem", scale: 0.5, opacity: 0, duration: 1.2 }, 0);
                tlIntro.from("[rewards-service-2]", { y: "45rem", scale: 0.4, opacity: 0, duration: 1.4 }, "<");
                tlIntro.from("[rewards-service-3]", { y: "35rem", scale: 0.6, opacity: 0, duration: 1.3 }, "<");
                tlIntro.from("[rewards-service-4]", { y: "40rem", scale: 0.45, opacity: 0, duration: 1.5 }, "<");
                tlIntro.from("[rewards-service-5]", { y: "38rem", scale: 0.55, opacity: 0, duration: 1.1 }, "<");
                tlIntro.from("[rewards-hostel]", { y: "42rem", scale: 0.4, opacity: 0, duration: 1.6 }, "<");
                tlIntro.from("[rewards-bitmart]", { y: "35rem", scale: 0.5, opacity: 0, duration: 1.4 }, "<");
            }

            tlIntro.from("[rewards-gift]", { y: "-2rem", scale: 0.6, duration: 0.8, opacity: 0 }, 0.2);

            // ── Mobile-only ribbon offset ──
            if (isMobile && window.innerWidth <= 479) {
                gsap.set(".rewards_points-img-wrap", { y: 50 });
            }

            // 2. Rewards Progress
            const path = document.getElementById("curve");
            const circle = document.getElementById("endpoint");

            if (path && circle && MotionPathPlugin) {
                const pathLength = path.getTotalLength();
                path.style.strokeDasharray = pathLength;
                path.style.strokeDashoffset = pathLength;

                const tlProgress = gsap.timeline({
                    scrollTrigger: {
                        trigger: "[rewards-progress-wrap]",
                        start: "top 90%",
                        end: "center 60%",
                        scrub: 1,
                    }
                });

                tlProgress.to(path, {
                    strokeDashoffset: 0,
                    ease: "none",
                    duration: 1
                }, 0);

                tlProgress.to(circle, {
                    motionPath: {
                        path: path,
                        align: path,
                        alignOrigin: [0.5, 0.5],
                        autoRotate: false,
                        start: 0,
                        end: 1
                    },
                    ease: "none",
                    duration: 1
                }, 0);

                // Laptop Cross-Fade Transition
                const tlLaptop = gsap.timeline({
                    scrollTrigger: {
                        trigger: ".rewards_surface_component",
                        start: "top 30%",
                        end: "center 10%",
                        scrub: 1,
                    }
                });

                tlLaptop.to(".laptop-1", { opacity: 0, duration: 1 }, 0);
                tlLaptop.to(".laptop-2", { opacity: 1, duration: 1 }, 0);
            }
        }, componentRef);

        return () => ctx.revert();
    }, []);

    React.useEffect(() => {
        const t = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 500);
        return () => clearTimeout(t);
    }, []);

    return (
        <section rewards-section="" className="section_rewards" ref={componentRef}>
            <div className="padding-global-v2 padding-section-large">
                <div className="container-large">
                    <div rewards-wrap="" className="rewards_wrap">
                        <div className="rewards_header">
                            <h2 rewards-element="" className="rewards_heading heading-style-h2">Our Best Services</h2>
                            <div className="padding-bottom padding-small"></div>
                            <div rewards-element="" className="max-width is-33rem align-center">
                                <p className="text-size-medium mobile-whitespace-fix">Explore our range of technology solutions designed to elevate the educational experience.</p>
                            </div>
                            <div className="padding-bottom padding-large mobile-hide-spacer"></div>
                            <div rewards-element="" className="button-group is-align-center mobile-hide-spacer">
                                <div className="button_component">
                                    <Link to="/contact" className="button-v2 is-primary w-inline-block">
                                        <span className="button-v2_bg">
                                            <span style={{ '--index': 0 }} className="button-v2_bg-inner is-first"></span>
                                            <span style={{ '--index': 1 }} className="button-v2_bg-inner is-second"></span>
                                        </span>
                                        <span data-text="Explore" className="button-v2_inner">
                                            <span className="button-v2_text">Explore</span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <div className="rewards_surface_component">
                            <div className="rewards_surface_wrap">
                                <div className="rewards_points-wrap">
                                    {/* <div className="rewards_points-number" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '0px', whiteSpace: 'nowrap' }}>
                                        <img src="" loading="lazy" alt="extro Campus Logo" style={{ width: '36px', height: 'auto', display: 'block', flexShrink: 0 }} />
                                        <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '1.3rem', fontWeight: '700', color: '#1a4db5', letterSpacing: '0.01em', lineHeight: '1', whiteSpace: 'nowrap' }}><sup style={{ fontSize: '0.45em', fontWeight: '700', marginLeft: '0.1rem' }}></sup></span>
                                    </div> */}
                                    <div className="rewards_points-title hide">POINTS</div>
                                    <div className="rewards_points-img-wrap">
                                    </div>
                                </div>
                                <div rewards-globe="" className="rewards_circle-wrap" style={{ position: 'relative', overflow: 'hidden' }}>
                                    <img src="/Frame_1.webp" loading="lazy" width="1024" height="454" alt="" srcSet="/Frame_1.webp 500w, /Frame_1.webp 800w, /Frame_1.webp 1080w, /Frame_1.webp 4369w" sizes="100vw" className="img-auto" />
                                    {/* Text inside semicircle — mobile only */}
                                    <div className="rewards-semicircle-text">
                                        <p>Empowering institutions with smart, scalable technology built for modern education.</p>
                                    </div>
                                </div>
                                <div rewards-progress-wrap="" className="rewards_circle-progress">
                                    <div className="rewards_progress_embed w-embed">
                                        <svg width="100%" viewBox="0 0 983 997" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path id="curve" d="M35.8847 665.532C53.8538 592.137 86.1031 523 130.791 462.069C175.48 401.137 231.732 349.604 296.336 310.412C360.94 271.22 432.631 245.137 507.315 233.651C582 222.166 658.215 225.502 731.61 243.472C779.8 257.731 891.944 300.844 954.995 359.226" stroke="url(#paint0_linear_2273_21631)" strokeWidth="25.7341" strokeLinecap="round" />
                                            <circle id="endpoint" cx="35.8847" cy="665.532" r="19.7954" fill="#1C3B87" stroke="white" strokeWidth="7" />
                                            <defs>
                                                <linearGradient id="paint0_linear_2273_21631" x1="867.124" y1="288.544" x2="396.603" y2="930.09" gradientUnits="userSpaceOnUse">
                                                    <stop stopColor="#C49B47" />
                                                    <stop offset="0.995846" stopColor="#F8F9FA" />
                                                </linearGradient>
                                            </defs>
                                        </svg>
                                    </div>
                                </div>
                                <div rewards-gift="" className="rewards_gift_parent" style={{ marginTop: '-80px' }}>
                                    <div className="rewards_gift_wrap">
                                        <div className="rewards_gift_img">
                                            {/* Logo above laptop — mobile only */}
                                            <div className="rewards-mobile-logo">
                                                <img src="/logo.png" loading="lazy" alt="Dextro Campus Logo" style={{ height: '3.5rem', width: 'auto', display: 'block', margin: '0 auto 0.75rem' }} />
                                            </div>
                                            {/* Laptop images wrapped so laptop-2 absolute is scoped here */}
                                            {/* <div className="rewards-laptop-wrap" style={{ position: 'relative' }}>
                                                <img src="/Group 2.png" loading="lazy" width="408" height="464" alt="Service Laptop 1" className="img-auto laptop-1" style={{ position: 'relative', zIndex: 1 }} />
                                                <img src="/Group 2 (2).png" loading="lazy" width="408" height="464" alt="Service Laptop 2" className="img-auto laptop-2" style={{ position: 'absolute', top: 0, left: 0, opacity: 0, zIndex: 2 }} />
                                            </div> */}

                                              <div className="rewards-laptop-wrap" style={{ position: 'relative' }}>
                                                <img src="/1 copy.png" loading="lazy" width="408" height="464" alt="Service Laptop 1" className="img-auto laptop-1" style={{ position: 'relative', zIndex: 1 }} />
                                                <img src="/2 copy.png" loading="lazy" width="408" height="464" alt="Service Laptop 2" className="img-auto laptop-2" style={{ position: 'absolute', top: 0, left: 0, opacity: 0, zIndex: 2 }} />
                                            </div>
                                        </div>
                                        <style>
                                            {`
                                            @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;1,400;1,600&display=swap');
                                            @keyframes wordFadeUp {
                                                0%   { opacity: 0; transform: translateY(18px); }
                                                100% { opacity: 1; transform: translateY(0px); }
                                            }
                                            @keyframes taglineFloat {
                                                0%   { transform: translateY(0px); }
                                                50%  { transform: translateY(-6px); }
                                                100% { transform: translateY(0px); }
                                            }
                                            .tagline-word {
                                                display: inline-block;
                                                opacity: 0;
                                                animation: wordFadeUp 0.6s ease forwards;
                                            }
                                            .tagline-word.w1  { animation-delay: 0.1s; }
                                            .tagline-word.w2  { animation-delay: 0.22s; }
                                            .tagline-word.w3  { animation-delay: 0.34s; }
                                            .tagline-word.w4  { animation-delay: 0.46s; }
                                            .tagline-word.w5  { animation-delay: 0.58s; }
                                            .tagline-word.w6  { animation-delay: 0.70s; }
                                            .tagline-word.w7  { animation-delay: 0.82s; }
                                            .tagline-word.w8  { animation-delay: 0.94s; }
                                            .tagline-word.w9  { animation-delay: 1.06s; }
                                            .tagline-word.w10 { animation-delay: 1.18s; }
                                            .tagline-word.w11 { animation-delay: 1.30s; }
                                            .tagline-word.w12 { animation-delay: 1.42s; }
                                            .tagline-gold { color: #ffffff; font-weight: 700; font-style: normal; }
                                            @media (max-width: 767px) {
                                                .rewards_gift_parent {
                                                    margin-top: 1.5rem !important;
                                                }
                                                .rewards-mobile-logo {
                                                    display: block !important;
                                                    margin-bottom: 0rem !important;
                                                    position: relative !important;
                                                    top: 0.5rem !important;
                                                }
                                                .rewards-mobile-logo img {
                                                    height: 4.5rem !important;
                                                }
                                                .rewards_coupon.is-1 {
                                                    display: block !important;
                                                    top: 60% !important;
                                                    right: 2% !important;
                                                    left: auto !important;
                                                    bottom: auto !important;
                                                    inset: auto !important;
                                                    width: 14% !important;
                                                    position: absolute !important;
                                                    z-index: 20 !important;
                                                }
                                                .rewards_coupon.is-2 {
                                                    display: none !important;
                                                }
                                                .rewards_coupon.is-3 {
                                                    display: none !important;
                                                }
                                                .rewards_bg-img.is-givingli {
                                                    display: block !important;
                                                    top: 35% !important;
                                                    left: 5% !important;
                                                    right: auto !important;
                                                    bottom: auto !important;
                                                    width: 16% !important;
                                                    position: absolute !important;
                                                    z-index: 20 !important;
                                                }
                                                .rewards_bg-img.is-ulta {
                                                    display: block !important;
                                                    top: 35% !important;
                                                    right: 5% !important;
                                                    left: auto !important;
                                                    bottom: auto !important;
                                                    width: 18% !important;
                                                    position: absolute !important;
                                                    z-index: 20 !important;
                                                }
                                                .rewards_bg-img.is-extra {
                                                    display: block !important;
                                                    top: 48% !important;
                                                    right: -4% !important;
                                                    left: auto !important;
                                                    bottom: auto !important;
                                                    width: 14% !important;
                                                    position: absolute !important;
                                                    z-index: 20 !important;
                                                }
                                                .mobile-icon-adjust {
                                                    display: block !important;
                                                    top: 56% !important;
                                                    left: -6% !important;
                                                    right: auto !important;
                                                    bottom: auto !important;
                                                    width: 16% !important;
                                                    position: absolute !important;
                                                    z-index: 20 !important;
                                                }
                                                .mobile-whitespace-fix {
                                                    margin-bottom: 0 !important;
                                                }
                                                .mobile-hide-spacer {
                                                    display: none !important;
                                                }
                                                .rewards_header {
                                                    padding-bottom: 1rem !important;
                                                    position: relative;
                                                    z-index: 30;
                                                }
                                                .rewards_bg-img:not(.is-extra):not(.is-givingli):not(.mobile-icon-adjust):not(.is-ulta), 
                                                .rewards_coupon:not(.is-1):not(.is-2), 
                                                .rewards_bg-coins-wrap {
                                                    display: none !important;
                                                }
                                                
                                                /* Disable pointer events for decorative icons */
                                                .rewards_coupon.is-1, .rewards_coupon.is-2, .rewards_bg-img.is-givingli, .rewards_bg-img.is-extra, .mobile-icon-adjust, .rewards_bg-img.is-ulta {
                                                    pointer-events: none;
                                                }
                                            }
                                            `}
                                        </style>
                                        <div style={{
                                            textAlign: 'center',
                                            padding: '0 2rem',
                                            fontFamily: '"Playfair Display", Georgia, serif',
                                            fontSize: 'clamp(1.05rem, 2.2vw, 1.45rem)',
                                            fontWeight: '700',
                                                                                        lineHeight: '1.7',
                                            letterSpacing: '0.015em',
                                            color: '#ffffff',
                                            textShadow: '0 2px 16px rgba(0,0,0,0.7), 0 1px 6px rgba(0,0,0,0.5)',
                                            animation: 'taglineFloat 5s ease-in-out infinite',
                                            position: 'relative',
                                            zIndex: 5,
                                            maxWidth: '700px',
                                            margin: '1.5rem auto 0'
                                        }}>
                                            {/* <span className="tagline-word w1">As&nbsp;</span>
                                            <span className="tagline-word w2">your&nbsp;</span>
                                            <span className="tagline-word w3">institution's&nbsp;</span>
                                            <span className="tagline-word w4">fintech&nbsp;</span>
                                            <span className="tagline-word w5">partner,&nbsp;</span>
                                            <span className="tagline-word w6"><span className="tagline-gold">Dextro&nbsp;Campus&nbsp;</span></span>
                                            <span className="tagline-word w7">delivers&nbsp;</span>
                                            <span className="tagline-word w8"><span className="tagline-gold">financial&nbsp;solutions&nbsp;</span></span>
                                            <span className="tagline-word w9">built&nbsp;</span>
                                            <span className="tagline-word w10">specifically&nbsp;</span>
                                            <span className="tagline-word w11">for&nbsp;</span>
                                            <span className="tagline-word w12"><span className="tagline-gold">education.</span></span> */}
                                        </div>
                                    </div>
                                    <div className="rewards_gift_clip hide"></div>
                                </div>
                            </div>
                        </div>

                        <div className="rewards_bg-wrap">
                            <div className="rewards_bg-block-wrap">
                                <div rewards-block-1="" className="rewards_bg-block is-1"></div>
                                <div rewards-block-2="" className="rewards_bg-block is-2"></div>
                                <div rewards-block-3="" className="rewards_bg-block is-3"></div>
                                <div rewards-block-4="" className="rewards_bg-block is-4"></div>
                                <div rewards-block-5="" className="rewards_bg-block is-5"></div>
                                <div rewards-block-6="" className="rewards_bg-block is-6"></div>
                                <div rewards-block-7="" className="rewards_bg-block is-7"></div>
                            </div>
                            <div className="rewards_bg-img-wrap">
                                <div rewards-img-1="" className="rewards_bg-img is-ulta">
                                    <div ref={lottieRef2} style={{ width: '100%', height: '100%' }} />
                                </div>
                                {/* <div rewards-img-2="" className="rewards_bg-img is-ribbon">
                                    <img src="/erplogo.png" loading="lazy" alt="ERP Logo" className="img-auto" />
                                </div> */}
                                <div rewards-img-3="" className="rewards_bg-img is-givingli">
                                    <img src="/weblogo.png" loading="lazy" alt="Web Logo" className="img-auto" />
                                </div>
                                {/* Added new image right side of ERP */}
                                <div rewards-img-4="" className="rewards_bg-img is-extra" style={{ position: 'absolute', top: '33%', right: '7%', width: '14%', borderRadius: '1rem', overflow: 'hidden' }}>
                                    <img src="/trophy.png" loading="lazy" alt="Extra Feature" className="img-auto" />
                                </div>
                                {/* Hostel Management Image */}
                                <div rewards-hostel="" className="rewards_bg-img" style={{ position: 'absolute', top: '55%', right: '3%', width: '12%', zIndex: 10 }}>
                                    <img src="/servies_img/bit-mart.png" loading="lazy" alt="Hostel Management" className="img-auto" />
                                </div>

                                {/* New Service Images */}
                                {/* <div rewards-service-1="" style={{ position: 'absolute', top: '15%', left: '15%', width: '12%', zIndex: 10 }}>
                                    <img src="/servies_img/anytime fee machine.png" loading="lazy" alt="Anytime Fee Machine" className="img-auto" />
                                </div> */}
                                <div rewards-service-2="" className="mobile-icon-adjust" style={{ position: 'absolute', bottom: '25%', left: '5%', width: '10%', zIndex: 10 }}>
                                    <img src="/servies_img/cctv.png" loading="lazy" alt="CCTV" className="img-auto" />
                                </div>
                                {/* <div rewards-service-3="" style={{ position: 'absolute', top: '12%', right: '20%', width: '11%', zIndex: 10 }}>
                                    <img src="/servies_img/bit-mart.png" loading="lazy" alt="Digital Marketing" className="img-auto" />
                                </div> */}
                                {/* <div rewards-service-4="" style={{ position: 'absolute', bottom: '20%', right: '15%', width: '13%', zIndex: 10 }}>
                                    <img src="/servies_img/playground.png" loading="lazy" alt="Playground" className="img-auto" />
                                </div> */}
                                {/* <div rewards-service-5="" style={{ position: 'absolute', top: '40%', left: '25%', width: '10%', zIndex: 10 }}>
                                    <img src="/servies_img/university software.png" loading="lazy" alt="University Software" className="img-auto" />
                                </div> */}
                                {/* Bit Mart Image next to Play Store */}
                                {/* <div rewards-bitmart="" className="rewards_bg-img" style={{ position: 'absolute', top: '7%', left: '16%', width: '10%', zIndex: 10 }}>
                                    <img src="/servies_img/bit-mart.png" loading="lazy" alt="Bit Mart" className="img-auto" />
                                </div> */}
                            </div>
                            <div className="rewards_bg-coins-wrap">
                                {/* <div rewards-coin-1="" className="rewards_bg-coin">
                                    <img src="/id-card.png" loading="lazy" alt="ID Card" className="img-auto" style={{ mixBlendMode: 'darken' }} />
                                </div> */}
                                {/* <div rewards-coin-2="" className="rewards_bg-coin is-2" style={{ width: '18%', top: '15%', left: '2%' }}>
                                    <div ref={lottieRef} style={{ width: '100%', height: '100%' }} />
                                </div> */}
                            </div>
                            <div className="rewards_coupons-wrap">
                                <div rewards-item-1="" className="rewards_coupon is-1">
                                    <div className="hide">
                                        <div className="rewards_coupon-score">2,383</div>
                                        <div className="rewards_coupon-title">POINTS</div>
                                        <div className="rewards_coupon-img">
                                            <img src="https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/67e4eb837dfdec41638acc52_image 2832.webp" loading="lazy" alt="" className="img-auto" />
                                        </div>
                                    </div>
                                    <div className="rewards_img_wrap">
                                        <img src="/playlogo.png" loading="lazy" alt="Play Logo" className="img-auto" />
                                    </div>
                                </div>
                                <div rewards-item-2="" className="rewards_coupon is-2">
                                    <div className="hide">
                                        <div className="rewards_coupon-score">3,000 </div>
                                        <div className="rewards_coupon-title">miles</div>
                                        <div className="rewards_coupon-img">
                                            <img src="https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/67e4eb83976d58da6c61ea06_Group 1244838982.webp" loading="lazy" alt="" className="img-auto" />
                                        </div>
                                    </div>
                                    <div className="rewards_img_wrap">
                                        <img src="/logo.png" loading="lazy" alt="Dextro Logo" className="img-auto" />
                                    </div>
                                </div>
                                <div rewards-item-3="" className="rewards_coupon is-3">
                                    <div className="hide">
                                        <div className="rewards_coupon-score">2,500</div>
                                        <div className="rewards_coupon-title">points</div>
                                        <div className="rewards_coupon-img">
                                            <img src="https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/67e4eb839b9a4c82e1e9aad1_Group 1244838983.webp" loading="lazy" alt="" className="img-auto" />
                                        </div>
                                    </div>
                                    <div className="rewards_img_wrap">
                                        <img src="/appstore.png" loading="lazy" alt="App Store Logo" className="img-auto" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Rewards;
