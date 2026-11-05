import React, { useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const ForSchoolsPartners = () => {
    const swiperRef = useRef(null);

    const partners = [
        {
            name: "Joanna Fletcher",
            role: "Finance Director",
            org: "Cognita Schools, Middle East",
            image: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68dd02465d180ac2c67e8af8_Joanna%20Fletcher_-min.webp",
            review: "When I first met Ramen and Haseeb, their passion for bridging the education sector’s technology gap was clear. Their consistency and deep knowledge have built our trust, and from the first demo to today, they’ve delivered exactly what they promised...",
            tag: "3Y partnership with Zenda"
        },
        {
            name: "Joseph Nettikaden",
            role: "Chief Information Officer",
            org: "ESOL Education",
            image: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/686fc6aac933c58485c55f0a_Joseph%20Nettikaden.webp",
            review: "\"We have a very lean team in our accounts department. Earlier all our transactions needed to be manually keyed in one by one. But after zenda integrated with our accounting software, it's one click and everything automatically gets loaded...\"",
            tag: "3Y partnership with Zenda"
        },
        {
            name: "Larry Thaxter",
            role: "The Principal",
            org: "Clarion School",
            image: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/686fc6a094f11a7991a034b4_Larry%20Thaxter.webp",
            review: "“Using the zenda application for fees makes our accountant’s life easier and frees them to take up some other tasks. Similarly for other services, like registration for activities and trips...”",
            tag: "3Y partnership with Zenda"
        }
    ];

    return (
        <section className="section_schs-partners">
            <div className="padding-global-v2 padding-section-large">
                <div className="container-large">
                    <div className="schs-partners_wrap">
                        <div className="schs-partners_header">
                            <div className="tag is-text">TESTIMONIALS</div>
                            <div className="padding-bottom padding-xxsmall"></div>
                            <h2 className="schs-partners_heading heading-style-h2">Hear from our Partners</h2>
                        </div>
                        <div className="padding-bottom padding-large"></div>
                        <div className="schs-partners_swiper">
                            <Swiper
                                modules={[Navigation, Pagination]}
                                spaceBetween={30}
                                slidesPerView={1}
                                navigation
                                pagination={{ clickable: true }}
                                className="swiper is-schs-partners"
                            >
                                {partners.map((partner, index) => (
                                    <SwiperSlide key={index} className="swiper-slide is-schs-partners">
                                        <div className="s-partners_swiper_slide">
                                            <div className="s-partners_slide_grid">
                                                <div className="s-partners_slide_img-parent">
                                                    <img src={partner.image} alt={partner.name} className="img-cover" />
                                                </div>
                                                <div className="s-partners_slide_content">
                                                    <div className="s-partners_slide_header">
                                                        <div className="s-partners_slide_name heading-style-h3">{partner.name}</div>
                                                        <div className="padding-bottom padding-tiny"></div>
                                                        <div className="text-size-regular text-weight-normal text-color-light-grey">
                                                            {partner.role}<br />
                                                            <span className="text-weight-bold">{partner.org}</span>
                                                        </div>
                                                    </div>
                                                    <div className="s-partners_slide_review">
                                                        <p className="text-size-medium">{partner.review}</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="s-partners_slide_tag">
                                                <div>{partner.tag}</div>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ForSchoolsPartners;
