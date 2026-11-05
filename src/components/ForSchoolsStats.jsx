import React from 'react';

const ForSchoolsStats = () => {
    const stats = [
        {
            number: "61%",
            text: "parents prefer the flexibility to defer school fee payments by a few months."
        },
        {
            number: "75%",
            text: "parents want to pay fees digitally, from their homes or workplaces",
            isSecond: true
        },
        {
            number: "71%",
            text: "parents agree that digital fee payment systems are more efficient",
            isThird: true
        }
    ];

    return (
        <section className="section_stats">
            <div className="padding-global-v2 padding-section-large">
                <div className="container-large">
                    <div className="stats_wrap">
                        {stats.map((stat, index) => (
                            <div key={index} className={`stats_item ${stat.isSecond ? 'is-second' : stat.isThird ? 'is-third' : ''}`}>
                                <h2 className="stats_numbers">{stat.number}</h2>
                                <p className="heading-style-h4 text-color-grey">{stat.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ForSchoolsStats;
