import React from 'react';
import { useParentsEaseAnimation } from '../hooks/useParentsEaseAnimation';

const Checkmark = () => (
    <div className="parents-ease_checkmark">
        <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 40 40" fill="none" className="svg">
            <circle cx="19.7673" cy="19.7635" r="19.7204" fill="#614D76"></circle>
            <path d="M11.7383 20.1998L16.7974 25.2589L27.7891 14.2672" stroke="white" strokeWidth="3.50069"></path>
        </svg>
    </div>
);

const itemMap = {
    uniform: { title: "Uniform", image: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/6867975634e62752187c1916_Uniform.webp", imgMaxW: 2000 },
    activities: { title: "Activities", image: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68679756ac63d771a9c9c186_Activities.webp", imgMaxW: 2000 },
    trips: { title: "Trips & Tours", image: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68679756eea7690a68ee86c5_Trips%20%26%20Tours.webp", imgMaxW: 2059 },
    exams: { title: "Exams", image: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68679756e2b0f0d6ae25f8ac_Exams.webp", imgMaxW: 2001 },
    transport: { title: "Transport", image: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/6867975648238adf82a284b1_Transport.webp", imgMaxW: 2001 },
    canteen: { title: "Canteen", image: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/686797567af7337bdb2df58f_Canteen.webp", imgMaxW: 2036 },
    events: { title: "Events", image: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68679756f98f24df717873bf_Events.webp", imgMaxW: 2001 },
    supplies: { title: "Supplies", image: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/6867975632821274f4974d10_Supplies.webp", imgMaxW: 2001 },
    counselling: { title: "Counselling", image: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/686797565fede87d9e3f3757_Counselling.webp", imgMaxW: 2001 },
    fees: { title: "Fees", image: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/686797561f3e70cccc8b7150_Fees.webp", imgMaxW: 2001 }
};

const ItemContent = ({ id }) => {
    const item = itemMap[id];
    let srcSet = `${item.image.replace('.webp', '-p-500.webp')} 500w, ${item.image.replace('.webp', '-p-800.webp')} 800w, ${item.image.replace('.webp', '-p-1080.webp')} 1080w, ${item.image.replace('.webp', '-p-1600.webp')} 1600w, ${item.image.replace('.webp', '-p-2000.webp')} 2000w, ${item.image} ${item.imgMaxW}w`;
    if (item.imgMaxW <= 2000) {
        srcSet = `${item.image.replace('.webp', '-p-500.webp')} 500w, ${item.image.replace('.webp', '-p-800.webp')} 800w, ${item.image.replace('.webp', '-p-1080.webp')} 1080w, ${item.image.replace('.webp', '-p-1600.webp')} 1600w, ${item.image} ${item.imgMaxW}w`;
    }

    return (
        <div className="parents-ease_item">
            <div className="parents-ease_img-wrap">
                <img src={item.image} loading="lazy" sizes={`(max-width: ${item.imgMaxW}px) 100vw, ${item.imgMaxW}px`} srcSet={srcSet} alt="" className="img-auto" />
            </div>
            <div className="parents-ease_title">{item.title}</div>
        </div>
    );
};

const MarqueeItem = ({ id }) => (
    <div className="parents-ease_marquee_item">
        <ItemContent id={id} />
        <Checkmark />
    </div>
);

const ParentsEase = () => {
    const sectionRef = React.useRef(null);
    useParentsEaseAnimation(sectionRef);

    const firstListGroup1 = ['uniform', 'activities', 'trips', 'exams', 'transport', 'canteen'];
    const firstListGroup2 = ['events', 'supplies', 'counselling', 'fees', 'uniform', 'activities'];
    const firstListGroup3 = ['trips', 'exams', 'transport', 'canteen', 'events', 'supplies'];
    
    // As per the HTML, the second track is a duplicated nested div 
    const secondListGroup1 = ['counselling', 'fees', 'uniform', 'activities', 'trips', 'exams'];
    const secondListGroup2 = ['transport', 'canteen', 'events', 'supplies', 'counselling', 'fees'];

    return (
        <section ref={sectionRef} section-parents-ease="true" className="section_parents-ease">
            <div className="padding-global-v2 padding-section-large">
                <div className="container-large">
                    <div className="parents-ease_wrap">
                        <div parents-ease-header="true" className="parents-ease_header">
                            <div className="parents-ease_left-block">
                                <h2 className="parents-ease_heading heading-style-h2">Less Stress</h2>
                            </div>
                            <div className="parents-ease_right-block">
                                <h2 className="parents-ease_heading heading-style-h2">More Ease</h2>
                                <div className="padding-bottom padding-xxsmall"></div>
                                <p parents-ease-para="true" className="heading-style-h5">a simple, smart way to pay</p>
                            </div>
                        </div>
                        <div className="parents-ease_marquee-component">
                            <div className="parents-ease_marquee_wrap">
                                <div parents-ease-marquee="true" className="parents-ease_marquee_list-wrap">
                                    <div className="parents-ease_marquee_track">
                                        <div className="parents-ease_marquee_list">
                                            {firstListGroup1.map((id, index) => <MarqueeItem key={`first1-${index}`} id={id} />)}
                                        </div>
                                        <div className="parents-ease_marquee_list">
                                            {firstListGroup2.map((id, index) => <MarqueeItem key={`first2-${index}`} id={id} />)}
                                        </div>
                                        <div className="parents-ease_marquee_list">
                                            {firstListGroup3.map((id, index) => <MarqueeItem key={`first3-${index}`} id={id} />)}
                                        </div>
                                    </div>
                                    <div className="parents-ease_marquee_track">
                                        <div className="parents-ease_marquee_list">
                                            {secondListGroup1.map((id, index) => <MarqueeItem key={`second1-${index}`} id={id} />)}
                                        </div>
                                        <div className="parents-ease_marquee_list">
                                            {secondListGroup2.map((id, index) => <MarqueeItem key={`second2-${index}`} id={id} />)}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="parents-ease_gradient is-bottom"></div>
                            <div className="parents-ease_ground-wrap">
                                <img src="https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/685573ecd43d1904eee1127d_Group%202147226852.svg" loading="lazy" alt="" className="img-auto" />
                            </div>
                            <div className="parents-ease_gradient"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ParentsEase;
