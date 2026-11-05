import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

const BASE = '/softwarepic-solution';

// Each item maps label → image filename
const row1Items = [
    { label: 'Website Development',  img: `${BASE}/webdevelopmet.png` },
    { label: 'ERP Solution',          img: `${BASE}/erp.png` },
    { label: 'SMS Solution',          img: `${BASE}/sms.png` },
    { label: 'Payroll Management',    img: `${BASE}/payroolmanagemet.png` },
    { label: 'Bus Tracking',          img: `${BASE}/bus.png` },
    { label: 'Digital Marketing',     img: `${BASE}/digitalmarketing.png` },
    { label: 'University Software',   img: `${BASE}/university software.png` },
    { label: 'Hostel Management',     img: `${BASE}/hostalmanagement.png` },
    { label: 'App Developments',      img: `${BASE}/appdeveolpment.png` },
    { label: 'BIT Smart',            img: `${BASE}/bit-mart.png` },
    { label: 'Bio Matrix',            img: `${BASE}/bio-matrix.png` },
];

const row2Items = [
    { label: 'Interactive Panel',       img: `${BASE}/interacitvepannel.png` },
    { label: 'CCTV Solution',           img: `${BASE}/cctv.png` },
    { label: 'Digital School',          img: `${BASE}/digital  scool broadcast.png` },
    { label: 'ID Card',                 img: `${BASE}/id care solution.png` },
    { label: 'Badges',                  img: `${BASE}/badges.png` },
    { label: 'Brochures',               img: `${BASE}/brochures.png` },
    { label: 'Computer Solution',       img: `${BASE}/computersolution.png` },
    { label: 'All Type Printers',       img: `${BASE}/all type printer.png` },
    { label: 'Any Time Fees Machine',   img: `${BASE}/anytime fee machine.png` },
    { label: 'Play Ground Material',    img: `${BASE}/playground.png` },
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
                duration: 80,
                ease: 'none',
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
        <div
            ref={trackRef}
            className={`flex whitespace-nowrap items-center w-max ${reverse ? 'flex-row-reverse' : ''} mb-4 sm:mb-8`}
        >
            {doubleItems.map((item, idx) => (
                <div
                    key={idx}
                    className="flex items-center mx-3 sm:mx-6 md:mx-10"
                    style={{ gap: '0.4rem' }}
                >
                    {/* Image */}
                    <div style={{
                        width: 'clamp(36px, 5vw, 60px)',
                        height: 'clamp(36px, 5vw, 60px)',
                        flexShrink: 0,
                        borderRadius: '10px',
                        overflow: 'hidden',
                        background: '#f0f2f7',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 1px 4px rgba(0,0,0,0.10)'
                    }}>
                        <img
                            src={item.img}
                            alt={item.label}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            loading="lazy"
                        />
                    </div>

                    {/* Label */}
                    <span
                        className="text-sm sm:text-xl lg:text-3xl xl:text-4xl font-semibold tracking-wide"
                        style={{ color: '#0B1630', fontFamily: 'inherit' }}
                    >
                        {item.label}
                    </span>

                </div>
            ))}
        </div>
    );
};

const HomeMarquee = () => {
    const containerRef = useRef(null);

    return (
        <section ref={containerRef} className="pt-4 pb-2 sm:pb-12 lg:pt-6 lg:pb-20 overflow-hidden bg-transparent relative">
            <div className="relative max-w-[100%] mx-auto">
                {/* Fade edges */}
                <div className="absolute inset-y-0 left-0 w-24 sm:w-48 bg-gradient-to-r from-[#F8F9FA] to-transparent z-10 pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-24 sm:w-48 bg-gradient-to-l from-[#F8F9FA] to-transparent z-10 pointer-events-none" />

                <div className="flex flex-col justify-center w-full">
                    <MarqueeRow items={row1Items} reverse={false} />
                    <MarqueeRow items={row2Items} reverse={true} />
                </div>
            </div>
        </section>
    );
};

export default HomeMarquee;
