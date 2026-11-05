import React from 'react';

const ForSchoolsFeatures = () => {
    const features = [
        {
            title: <>Fully<br />Integrated</>,
            image: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/686790ecdc9060a068ad0909_fully_integrated.webp",
            class: "is-integrated",
            nodeId: "w-node-_6e9eead8-ce84-1092-a373-a9e0a157e751-88eab2cb"
        },
        {
            title: <>Smarter<br />Control</>,
            image: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/686790ec0e9d95bce914c3a1_smarter_control.webp",
            class: "is-insights",
            nodeId: "w-node-_6e9eead8-ce84-1092-a373-a9e0a157e758-88eab2cb",
            isHorizontal: true
        },
        {
            title: <>Highly<br />Secure</>,
            image: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/686790ec6b933246dd5bb8a5_highly_secure.webp",
            class: "is-security",
            nodeId: "w-node-_6e9eead8-ce84-1092-a373-a9e0a157e75f-88eab2cb",
            isHorizontal: true
        },
        {
            title: <>Real Time<br />Support</>,
            image: "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/686790ecb62293aeed05197b_real-time_support.webp",
            class: "is-support",
            nodeId: "w-node-_6e9eead8-ce84-1092-a373-a9e0a157e766-88eab2cb",
            isSupport: true
        }
    ];

    return (
        <section className="section_schs-features">
            <div className="padding-global-v2 padding-section-large">
                <div className="container-large">
                    <div why-zenda-wrap="true" className="schs-features_wrap">
                        <div className="max-width-medium">
                            <h2 why-zenda-element="true" className="schs-features_heading heading-style-h2">Why Schools love zenda?</h2>
                        </div>
                        <div className="padding-bottom padding-large"></div>
                        <div className="schs-features_grid">
                            {features.map((feature, index) => (
                                <div
                                    key={index}
                                    id={feature.nodeId}
                                    className={`schs-features_block ${feature.isHorizontal ? 'is-horizontal' : ''} ${feature.isSupport ? 'is-support' : ''}`}
                                >
                                    <div className={`schs-features_img-wrap ${feature.class}`}>
                                        <img src={feature.image} loading="lazy" alt="" className="img-auto" />
                                    </div>
                                    <h3 className="schs-features_title">{feature.title}</h3>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ForSchoolsFeatures;
