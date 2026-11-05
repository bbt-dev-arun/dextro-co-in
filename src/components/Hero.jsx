import React, { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import logoImg from '../assets/logo.png';

const Hero = () => {
    const videoRef = useRef(null);

    useLayoutEffect(() => {
        const isMobile = window.innerWidth < 991;

        const heroLogo = document.querySelector("[hero-logo]");
        const heroVideo = document.querySelector("[hero-video]");
        const heroLinks = document.querySelectorAll("[hero-link]");
        const heroElements = document.querySelectorAll("[hero-element]");
        const heroBtn = document.querySelectorAll("[hero-btn]");

        // Immediately hide all hero text elements before animation starts
        gsap.set(heroElements, { opacity: 0, x: '40%' });
        if (heroBtn.length) gsap.set(heroBtn, { opacity: 0, x: '30%' });

        let tl = gsap.timeline({ defaults: { ease: "power2.out", duration: 1 } });

        if (!isMobile) {
            if (heroLogo) {
                const logoRect = heroLogo.getBoundingClientRect();
                const centerX = (window.innerWidth / 2) - (logoRect.left + logoRect.width / 2);
                tl.from(heroLogo, { x: centerX, duration: .8 }, 1.8);
            }
            if (heroVideo) {
                const videoRect = heroVideo.getBoundingClientRect();
                const videoCenterX = (window.innerWidth / 2) - (videoRect.left + videoRect.width / 2);
                tl.fromTo(heroVideo, { x: videoCenterX, scale: 1.2 }, { x: 0, scale: 1.0, duration: .8, ease: 'power2.out' }, 1.8);
            }
            if (heroLinks.length) tl.to(heroLinks, { opacity: 1, x: "0%", stagger: 0.15, duration: .6 }, ">-.8");
            if (heroElements.length) tl.to(heroElements, { opacity: 1, x: 0, stagger: 0.18, duration: .8 }, "<");
            if (heroBtn.length) tl.to(heroBtn, { opacity: 1, x: 0, duration: .8 }, "<.2");
        } else {
            if (heroElements.length) tl.to(heroElements, { opacity: 1, x: 0, stagger: 0.18, duration: 1.2 }, 0);
            if (heroBtn.length) tl.to(heroBtn, { opacity: 1, x: 0, duration: .8 }, "<.4");
            if (heroVideo) tl.from(heroVideo, { x: "4rem", duration: .8, opacity: 0 }, "<.2");
        }

        // Cleanup
        return () => {
            tl.kill();
        };
    }, []);

    const handleTimeUpdate = () => {
        if (videoRef.current && videoRef.current.duration) {
            // Check if the video is near the end, and restart it to prevent pauses
            if (videoRef.current.currentTime >= videoRef.current.duration - 0.2) {
                videoRef.current.currentTime = 0;
                videoRef.current.play();
            }
        }
    };

    return (
        <header className="section_home-hero">
            <div className="padding-global-v2" style={{ paddingTop: 0 }}>
                <div className="container-large">
                    <header className="home-hero_wrap">
                        <div className="home-hero_content">

                            {/* Main Heading */}
                            <h1 id="hero-header" hero-element="" className="home-hero_heading" style={{ fontSize: 'clamp(1.4rem, 6vw, 3.5rem)', lineHeight: 1.1, fontWeight: 800, color: '#0B1630', letterSpacing: '-0.02em', marginBottom: '1.25rem', fontFamily: 'Montserrat, sans-serif' }}>
                                Transforming<br />Education with<br />
                                <span style={{
                                    background: 'linear-gradient(90deg, #1C3B87 0%, #C49B47 50%, #4DB8E6 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    display: 'inline-block'
                                }}>
                                    Technology
                                </span>
                            </h1>

                            {/* Paragraph */}
                            <div className="max-width" style={{ maxWidth: '35rem', marginBottom: '2rem' }}>
                                <p id="hero-para" hero-element="" className="home-hero_para" style={{ fontSize: 'clamp(1rem, 2.5vw, 1rem)', lineHeight: 1.6, color: '#4b5563' }}>
                                    Dextro Campus software transforms education management with automation, real-time updates, and seamless communication.
                                </p>
                            </div>

                            {/* Get Started Button */}
                            <div hero-btn="" style={{ marginBottom: '2.5rem' }}>
                                <Link to="/contact" className="button-v2 is-primary w-inline-block" style={{ textDecoration: 'none', borderRadius: '10px' }}>
                                    <span className="button-v2_bg">
                                        <span style={{ '--index': 0 }} className="button-v2_bg-inner is-first"></span>
                                        <span style={{ '--index': 1 }} className="button-v2_bg-inner is-second"></span>
                                    </span>
                                    <span className="button-v2_inner" data-text="GET STARTED">
                                        <span className="button-v2_text" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            GET STARTED
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="M12 5l7 7-7 7"></path></svg>
                                        </span>
                                    </span>
                                </Link>
                            </div>

                            {/* Trusted Footer */}
                            {/* <div hero-element="" style={{ color: '#0B1630', fontSize: '1rem' }}>
                                Trusted by 500+ Institutes
                            </div> */}
                        </div>
                        <div hero-video="" className="home-hero_video-wrap" style={{ position: 'relative' }}>


                            <div className="hide">
                                <img
                                    src="https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/67e389fb2b66876ab7433c05_hero-video-placeholder.webp"
                                    loading="eager"
                                    width="921"
                                    height="745"
                                    alt=""
                                    srcSet="https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/67e389fb2b66876ab7433c05_hero-video-placeholder-p-500.png 500w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/67e389fb2b66876ab7433c05_hero-video-placeholder-p-800.png 800w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/67e389fb2b66876ab7433c05_hero-video-placeholder-p-1080.png 1080w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/67e389fb2b66876ab7433c05_hero-video-placeholder-p-1600.png 1600w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/67e389fb2b66876ab7433c05_hero-video-placeholder-p-2000.png 2000w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/67e389fb2b66876ab7433c05_hero-video-placeholder-p-2600.png 2600w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/67e389fb2b66876ab7433c05_hero-video-placeholder.webp 3954w"
                                    sizes="100vw"
                                    className="img-auto"
                                />
                            </div>
                            <div
                                className="home-hero_video w-background-video w-background-video-atom"
                                style={{ overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                                <video
                                    ref={videoRef}
                                    onTimeUpdate={handleTimeUpdate}
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                >
                                    <source src="/looped (1).mp4" type="video/mp4" />
                                </video>
                            </div>
                        </div>
                    </header>
                </div>
            </div>
        </header>
    );
};

export default Hero;
