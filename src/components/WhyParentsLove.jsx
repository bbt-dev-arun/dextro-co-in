import React, { useLayoutEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Keyboard } from 'swiper';
import gsap from 'gsap';
import 'swiper/css';
import 'swiper/css/navigation';

const WhyParentsLove = () => {
    const sectionRef = useRef(null);

    const slides = [
        { title: "Single Stop", text: "All school payments on one app", className: "max-width-tiny" },
        { title: "Easy to Use", text: "Automated payments & reminders", className: "max-width is-14rem" },
        { title: "For Digital Natives", text: "Fee payments on fingertips", className: "max-width-tiny" },
        { title: "24/7 Support", text: "Quick support on WhatsApp & call", className: "max-width-tiny" },
        { title: "Secure", text: "End-to-end encrypted transactions", className: "max-width is-14rem" },
        { title: "Rewarding", text: "Earn exclusive rewards on fee payments", className: "max-width is-14rem" },
        { title: "Flexible", text: "Choice of multiple payment modes", className: "max-width-tiny" }
    ];

    const marqueeItems = ["Fast", "Reliable", "Seamless"];

    useLayoutEffect(() => {
        if (!sectionRef.current) return;

        const ctx = gsap.context(() => {
            // Target elements with bare attribute (no value) matching original HTML
            const tracks = sectionRef.current.querySelectorAll('[marquee-track]');
            if (tracks.length) {
                gsap.to(tracks, {
                    x: '-50%',
                    ease: 'none',
                    duration: 44,
                    repeat: -1,
                });
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="section_why-zenda" ref={sectionRef}>
            <div className="padding-global-v2 padding-section-large">
                <div className="container-large">
                    <div className="why-zenda_wrap">
                        <div className="why-zenda_content">
                            <div className="why-zenda_header">
                                <div className="tag is-text">WHY US?</div>
                                <h2 className="why-zenda_heading heading-style-h1">Why Parents love Dextro Campus</h2>
                            </div>
                            <div className="why-zend_spacer">
                                <style>{`
                                    .swiper-slide.is-why-zenda:nth-child(1n) { background-color: white; }
                                    .swiper-slide.is-why-zenda:nth-child(2n) { background-color: #ac6cf4; }
                                    .swiper-slide.is-why-zenda:nth-child(3n) { background-color: #f583a5; }
                                    .swiper-slide.is-why-zenda:nth-child(4n) { background-color: #9bb7f6; }
                                    .swiper-slide.is-why-zenda:nth-child(5n) { background-color: #c9e584; }
                                    .swiper-slide.is-why-zenda:nth-child(6n) { background-color: white; }
                                    .swiper-slide.is-why-zenda:nth-child(7n) { background-color: #33B0EB; }
                                    .swiper-slide.is-why-zenda:nth-child(8n) { background-color: #3CDAD8; }
                                `}</style>
                                <div className="why-zend_marquee_wrap">
                                    <div className="why-zend_marquee_track">
                                        {[...Array(2)].map((_, i) => (
                                            <div key={i} marquee-track="" className="why-zend_marquee_list">
                                                {[...Array(3)].map((_, j) => (
                                                    <div key={j} className="why-zend_marquee_list-item">
                                                        {marqueeItems.map((item, k) => (
                                                            <div key={k} className="why-zend_marquee_item">
                                                                <div className="why-zend_marquee_title">{item}</div>
                                                                <div className="why-zend_marquee_dot"></div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                ))}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="why_zenda_slider_component">
                                    <Swiper
                                        modules={[Navigation, Keyboard]}
                                        grabCursor={true}
                                        keyboard={true}
                                        slidesPerView={1}
                                        spaceBetween={16}
                                        navigation={{
                                            nextEl: '.swiper-next',
                                            prevEl: '.swiper-prev',
                                            disabledClass: 'is-disabled',
                                        }}
                                        className="swiper is-why-zenda"
                                    >
                                        {slides.map((slide, index) => (
                                            <SwiperSlide key={index} className="swiper-slide is-why-zenda">
                                                <div className="why_zenda_slide">
                                                    <div className="why_zenda_icon">
                                                        <div className="icon-embed-medium w-embed">
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 53 53" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img">
                                                                <circle cx="26.6914" cy="26.1248" r="24.9609" stroke="currentColor" strokeWidth="2" />
                                                                <path d="M15.332 27.4895L21.9454 34.1033L40.0904 15.9583" stroke="currentColor" strokeWidth="3" />
                                                            </svg>
                                                        </div>
                                                    </div>
                                                    <div className="why_zenda_slide-header">{slide.title}</div>
                                                    <div className={slide.className}>
                                                        <p className="text-size-large">{slide.text}</p>
                                                    </div>
                                                </div>
                                            </SwiperSlide>
                                        ))}
                                    </Swiper>
                                    <div testimonial-element="" className="why_zenda_slider_btn-wrap">
                                        <a href="#" className="why_zenda_slider_btn swiper-prev w-inline-block">
                                            <div className="icon-embed-small w-embed">
                                                <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" viewBox="0 0 24 24">
                                                    <path fill="currentColor" d="M12.707 17.293L8.414 13H18v-2H8.414l4.293-4.293l-1.414-1.414L4.586 12l6.707 6.707z"></path>
                                                </svg>
                                            </div>
                                        </a>
                                        <a href="#" className="why_zenda_slider_btn swiper-next w-inline-block">
                                            <div className="icon-embed-small w-embed">
                                                <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" viewBox="0 0 24 24">
                                                    <path fill="currentColor" d="m11.293 17.293l1.414 1.414L19.414 12l-6.707-6.707l-1.414 1.414L15.586 11H6v2h9.586z"></path>
                                                </svg>
                                            </div>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="why-zenda_bg"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyParentsLove;
