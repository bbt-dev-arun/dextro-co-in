import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

const MarqueeRow = ({ items, reverse = false }) => {
    const trackRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const track = trackRef.current;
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

    // Double the items for seamless loop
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

const ForSchoolsMarquee = () => {
    const sectionRef = useRef(null);

    const row1 = [
        { title: "Activities" },
        { title: "Trips & Tours", dotClass: "is-blue" },
        { title: "Canteen", dotClass: "is-pink" },
        { title: "Uniforms", dotClass: "is-orange" },
        { title: "School Fees", dotClass: "is-purple" },
        { title: "Supplies", dotClass: "is-blue" }
    ];

    const row2 = [
        { title: "Exams", dotClass: "is-blue" },
        { title: "Payments" },
        { title: "Activities", dotClass: "is-blue" },
        { title: "Counselling", dotClass: "is-pink" },
        { title: "Donations", dotClass: "is-orange" },
        { title: "Transport", dotClass: "is-purple" }
    ];

    const row3 = [
        { title: "Uniforms" },
        { title: "Trips & Tours", dotClass: "is-blue" },
        { title: "Canteen", dotClass: "is-orange" },
        { title: "Supplies", dotClass: "is-purple" },
        { title: "School Fees", dotClass: "is-blue" },
        { title: "Activities", dotClass: "is-pink" }
    ];

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const target = sectionRef.current.querySelector('[schs-marquee-wrap]');
            if (target) {
                gsap.from(target, {
                    y: "-200%",
                    opacity: 0,
                    scale: 2,
                    duration: 1.4,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 80%",
                        end: "bottom center",
                        scrub: 1,
                    }
                });
            }
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} section-schs-marquee="" className="section_schs-marquee">
            <div className="padding-section-small">
                <div className="schs-marquee_container">
                    <div schs-marquee-wrap="" className="schs-marquee_component">
                        <MarqueeRow items={row1} />
                        <MarqueeRow items={row2} reverse={true} />
                        <MarqueeRow items={row3} />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ForSchoolsMarquee;
