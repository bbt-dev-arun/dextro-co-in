import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ForSchoolsParents = () => {
    const sectionRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Logic for animations if needed (e.g. staggering items as they scroll into view)
            gsap.from('.parents_item', {
                scrollTrigger: {
                    trigger: '.parents_list',
                    start: "top 80%",
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power2.out"
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const reviews = [
        {
            date: "11 April, 2025",
            rating: 5,
            text: "Zenda has been an absolute game changer for our family. Managing school fees and activities used to be so stressful, now it's all in one place.",
            author: "Nader Iskander"
        },
        {
            date: "10 April, 2025",
            rating: 5,
            text: "The autopay feature is fantastic. I don't have to worry about missing deadlines anymore. Highly recommend!",
            author: "Shah Ali Rashdi"
        }
    ];

    return (
        <section section-parents="true" className="section_parents" ref={sectionRef}>
            <div className="padding-global-v2 padding-section-large">
                <div className="container-medium">
                    <div className="parents_wrap">
                        <div className="parents_grid">
                            <div className="parents_track">
                                <div className="parents_sticky-wrap">
                                    <div className="parents_header">
                                        <div className="tag is-text">PARENTS</div>
                                        <div className="padding-bottom padding-xsmall"></div>
                                        <h2 className="parents_heading heading-style-h2">What makes parents smile with us</h2>
                                    </div>
                                    <div className="parents_gallery-parent">
                                        <div className="parents_gallery-wrap">
                                            <div className="parents_gallery-grid">
                                                <div id="w-node-_6e9eead8-ce84-1092-a373-a9e0a157e694-88eab2cb" className="parents_img-item">
                                                    <div className="parents_img-wrap">
                                                        <img src="https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68dcd0c3dbc612f0f9f5646e_8b9c1ac351e0f590bd8bc923c08b40c3_Nader%20Iskander.webp" alt="Nader Iskander" className="img-cover" />
                                                    </div>
                                                </div>
                                                {/* More images could go here */}
                                            </div>
                                            <div className="parents_telescope-wrap">
                                                <img src="https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/67da7e672525f92ae2c877cb_telescope.webp" alt="" className="img-auto" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="parents_list-wrap">
                                <div className="parents_list">
                                    {reviews.map((review, index) => (
                                        <div key={index} parent-item="true" className="parents_item">
                                            <div className="parents_review_wrap">
                                                <div className="text-size-medium text-weight-normal text-color-grey">{review.date}</div>
                                                <div className="parents_review_rating">
                                                    {Array.from({ length: review.rating }).map((_, i) => (
                                                        <div key={i} className="parents_review_star">
                                                            <svg width="20" height="20" viewBox="0 0 37 35" fill="currentColor">
                                                                <path d="M17.4587 1.71265C17.8179 0.60708 19.382 0.607083 19.7412 1.71266L23.0902 12.0199C23.2509 12.5143 23.7116 12.849 24.2315 12.849L35.0691 12.849C36.2316 12.849 36.7149 14.3366 35.7745 15.0199L27.0067 21.3901C26.5861 21.6956 26.4101 22.2373 26.5707 22.7317L29.9197 33.0389C30.279 34.1445 29.0136 35.0638 28.0731 34.3805L19.3053 28.0103C18.8847 27.7048 18.3152 27.7048 17.8946 28.0103L9.12679 34.3805C8.18634 35.0638 6.92096 34.1445 7.28018 33.0389L10.6292 22.7317C10.7898 22.2373 10.6139 21.6956 10.1933 21.3901L1.42544 15.0199C0.484984 14.3366 0.968316 12.849 2.13078 12.849L12.9684 12.849C13.4883 12.849 13.949 12.5143 14.1097 12.0199L17.4587 1.71265Z" />
                                                            </svg>
                                                        </div>
                                                    ))}
                                                </div>
                                                <div className="padding-bottom padding-xsmall"></div>
                                                <p className="text-size-regular text-weight-normal text-color-light-grey">{review.text}</p>
                                                <div className="padding-bottom padding-small"></div>
                                                <div className="parents_review_author">{review.author}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ForSchoolsParents;
