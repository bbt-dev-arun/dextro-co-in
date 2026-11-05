import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Keyboard, Mousewheel } from 'swiper';
import 'swiper/css';

const Star = () => (
    <div className="s-partners_slide_star w-embed">
        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 37 35" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img">
            <path d="M17.4587 1.71265C17.8179 0.60708 19.382 0.607083 19.7412 1.71266L23.0902 12.0199C23.2509 12.5143 23.7116 12.849 24.2315 12.849L35.0691 12.849C36.2316 12.849 36.7149 14.3366 35.7745 15.0199L27.0067 21.3901C26.5861 21.6956 26.4101 22.2373 26.5707 22.7317L29.9197 33.0389C30.279 34.1445 29.0136 35.0638 28.0731 34.3805L19.3053 28.0103C18.8847 27.7048 18.3152 27.7048 17.8946 28.0103L9.12679 34.3805C8.18634 35.0638 6.92096 34.1445 7.28018 33.0389L10.6292 22.7317C10.7898 22.2373 10.6139 21.6956 10.1933 21.3901L1.42544 15.0199C0.484984 14.3366 0.968316 12.849 2.13078 12.849L12.9684 12.849C13.4883 12.849 13.949 12.5143 14.1097 12.0199L17.4587 1.71265Z" fill="currentColor"></path>
        </svg>
    </div>
);

const ParentsTestimonials = () => {
    const testimonials = [
        {
            name: "Mariam Rizwan",
            role: "Parent and zenda user",
            date: "April 17, 2025",
            image: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68dccf4f66c41d7815aacf80_Mariam%20Rizwan.webp",
            imageSizes: "(max-width: 3968px) 100vw, 3968px",
            imageSrcset: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68dccf4f66c41d7815aacf80_Mariam%20Rizwan-p-500.webp 500w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68dccf4f66c41d7815aacf80_Mariam%20Rizwan-p-800.webp 800w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68dccf4f66c41d7815aacf80_Mariam%20Rizwan-p-1080.webp 1080w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68dccf4f66c41d7815aacf80_Mariam%20Rizwan-p-1600.webp 1600w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68dccf4f66c41d7815aacf80_Mariam%20Rizwan-p-2000.webp 2000w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68dccf4f66c41d7815aacf80_Mariam%20Rizwan-p-2600.webp 2600w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68dccf4f66c41d7815aacf80_Mariam%20Rizwan-p-3200.webp 3200w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68dccf4f66c41d7815aacf80_Mariam%20Rizwan.webp 3968w",
            imageClass: "img-cover",
            review: "The zenda app has made fee payments so much easier. It's absolutely convenient and easy to use. As a working parent, I've found it extremely helpful to manage payments on the go. I highly recommend it to other parents."
        },
        {
            name: "Saiqua Jabeen & Mohammad Tarique Ashraf",
            role: "Dubai Scholars Private School Parents",
            date: "",
            image: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68dcd04573aa7436537f37e9_SAIQUA%20JABEEN%20-%20MOHAMMAD%20TARIQUE%20ASHRAF.webp",
            imageSizes: "(max-width: 1063px) 100vw, 1063px",
            imageSrcset: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68dcd04573aa7436537f37e9_SAIQUA%20JABEEN%20-%20MOHAMMAD%20TARIQUE%20ASHRAF-p-500.webp 500w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68dcd04573aa7436537f37e9_SAIQUA%20JABEEN%20-%20MOHAMMAD%20TARIQUE%20ASHRAF-p-800.webp 800w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68dcd04573aa7436537f37e9_SAIQUA%20JABEEN%20-%20MOHAMMAD%20TARIQUE%20ASHRAF.webp 1063w",
            imageClass: "img-cover",
            review: "The app is user-friendly, and the organized dashboard allows me to track payment history and upcoming dues for both children with ease. The real-time payment notifications are a great feature, and the time saved from avoiding school visits or paperwork is incredibly helpful."
        },
        {
            name: "Nader Iskander",
            role: "Clarion School Parent",
            date: "April 10, 2025",
            image: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/690b473181ec8dd185181b49_Nader%20Iskander.webp",
            imageSizes: "(max-width: 853px) 100vw, 853px",
            imageSrcset: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/690b473181ec8dd185181b49_Nader%20Iskander-p-500.webp 500w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/690b473181ec8dd185181b49_Nader%20Iskander-p-800.webp 800w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/690b473181ec8dd185181b49_Nader%20Iskander.webp 853w",
            imageClass: "partners_testimonial_img",
            review: "The app was easy to register on and simple to use. I also appreciated the multiple reminders sent before each payment was due, which helped ensure there were no issues. The one time I reached out to customer service, they were helpful and efficient in resolving my issue. Overall, a great app—highly recommended!"
        },
        {
            name: "Mohamed Nifraz Nazar",
            role: "Parent and zenda user",
            date: "April 8, 2025",
            image: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68dcd14c22f2343ae9ecadd8_Mohamed%20Nifraz%20Nazar.webp",
            imageSizes: "(max-width: 2316px) 100vw, 2316px",
            imageSrcset: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68dcd14c22f2343ae9ecadd8_Mohamed%20Nifraz%20Nazar-p-500.webp 500w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68dcd14c22f2343ae9ecadd8_Mohamed%20Nifraz%20Nazar-p-800.webp 800w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68dcd14c22f2343ae9ecadd8_Mohamed%20Nifraz%20Nazar-p-1080.webp 1080w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68dcd14c22f2343ae9ecadd8_Mohamed%20Nifraz%20Nazar-p-1600.webp 1600w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68dcd14c22f2343ae9ecadd8_Mohamed%20Nifraz%20Nazar-p-2000.webp 2000w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68dcd14c22f2343ae9ecadd8_Mohamed%20Nifraz%20Nazar.webp 2316w",
            imageClass: "img-cover",
            review: (
                <>
                    I've been using the zenda app to manage my kids' school fee payments and updates, and it's been a great experience so far. The app is user-friendly and easy to navigate, making fee tracking and payments much more convenient.<br />
                    Overall, a very helpful app for parents. Keep up the good work!
                </>
            )
        }
    ];

    return (
        <section className="section_parents-voice">
            <div className="padding-global-v2 padding-section-large">
                <div className="container-large">
                    <div className="parents-voices_wrap">
                        <div className="parents-voices_header is-large">
                            <div className="tag is-text">PARENTS VOICE</div>
                            <div className="padding-bottom padding-small"></div>
                            <h2 className="parents-voices_heading heading-style-h2">Loved by parents. Backed by stories - Here's why </h2>
                        </div>
                        <div className="padding-bottom padding-huge"></div>
                        <div className="partners_swiper">
                            <div className="partners_swiper_component">
                                <Swiper
                                    modules={[Keyboard, Mousewheel]}
                                    keyboard={true}
                                    mousewheel={{ forceToAxis: true }}
                                    slidesPerView={"auto"}
                                    spaceBetween={24}
                                    loop={true}
                                    breakpoints={{
                                        280: { slidesPerView: "auto", spaceBetween: 16 },
                                        768: { slidesPerView: 1.2, spaceBetween: 20 },
                                        992: { slidesPerView: 1.4, spaceBetween: 24 }
                                    }}
                                    className="swiper is-partners-voice"
                                >
                                    {testimonials.map((t, i) => (
                                        <SwiperSlide key={i} className="swiper-slide is-partners-voice">
                                            <div className="partners-voice_swiper_slide">
                                                <div className="partners-voice_slide_grid">
                                                    <div className="s-partners_slide_img-bg">
                                                        <img
                                                            src={t.image}
                                                            loading="lazy"
                                                            sizes={t.imageSizes}
                                                            srcSet={t.imageSrcset}
                                                            alt={t.name}
                                                            className={t.imageClass}
                                                        />
                                                    </div>
                                                    <div className="s-partners_slide_content">
                                                        <div className="s-partners_slide_top">
                                                            <div className="s-partners_slide_header">
                                                                <div className="s-partners_slide_heading text-size-xlarge">{t.name}</div>
                                                                <div className="padding-bottom padding-tiny"></div>
                                                                <div className="text-size-small text-weight-normal text-color-light-grey">
                                                                    {t.role}{t.name === "Saiqua Jabeen & Mohammad Tarique Ashraf" ? <br /> : null}
                                                                </div>
                                                            </div>
                                                            {t.date && (
                                                                <div className="s-partners_slide_date">
                                                                    <div>{t.date}{t.name === "Mariam Rizwan" ? <br /> : null}</div>
                                                                </div>
                                                            )}
                                                        </div>
                                                        <div className="s-partners_slide_review">
                                                            <div className="s-partners_slide_rating">
                                                                {[...Array(5)].map((_, j) => <Star key={j} />)}
                                                            </div>
                                                            <p className="text-size-large">{t.review}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            </div>
                        </div>
                        <div className="partners-voice_illustration">
                            <img
                                src="https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68087c06f665b0963282da01_parents-voice_illustration.webp"
                                loading="lazy"
                                sizes="(max-width: 1973px) 100vw, 1973px"
                                srcSet="https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68087c06f665b0963282da01_parents-voice_illustration-p-500.webp 500w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68087c06f665b0963282da01_parents-voice_illustration-p-800.webp 800w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68087c06f665b0963282da01_parents-voice_illustration-p-1080.webp 1080w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68087c06f665b0963282da01_parents-voice_illustration-p-1600.webp 1600w, https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68087c06f665b0963282da01_parents-voice_illustration.webp 1973w"
                                alt=""
                                className="img-auto"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ParentsTestimonials;
