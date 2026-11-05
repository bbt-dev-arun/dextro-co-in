import React, { useRef } from 'react';

const benefitCards = [
    {
        title: 'Academics Management',
        description: 'Real-time academic tracking, timetables, assignments, and performance analytics.',
    },
    {
        title: 'Admission Management',
        description: 'Digitized enrollment workflows with automated verification and seamless approvals.',
    },
    {
        title: 'Fees Management',
        description: 'Secure online payments, automated reminders, instant receipts, and financial transparency.',
    },
    {
        title: 'Student Management',
        description: 'Centralized records, attendance tracking, and complete academic oversight.',
    }
];

export default function Benefits() {
    const sectionRef = useRef(null);

    // No scroll effects - content is fully visible by default
    // return (
    //     <section className="section_benefits" ref={sectionRef}>
    //         <div className="padding-global-v2 padding-section-large">
    //             <div className="container-large">
    //                 <div className="benefits_grid-wrap">
    //                     <div className="benefits_left">
    //                         <div className="tag is-accent">OUR SOLUTIONS</div>
    //                         <div className="padding-bottom padding-xsmall"></div>
    //                         <h2 className="heading-style-h2">All-in-One School Management</h2>
    //                         <div className="padding-bottom padding-small"></div>
    //                         <p className="text-size-medium opacity-70">
    //                             Streamline your institution’s operations with a powerful, unified ERP platform built to automate processes, improve visibility, and drive institutional growth.
    //                         </p>
    //                         <div className="padding-bottom padding-medium"></div>
    //                         <ul className="benefits_feature-list">
    //                             <li className="benefits_feature-item">
    //                                 <span className="benefits_check-icon">✔</span> Academics Management
    //                             </li>
    //                             <li className="benefits_feature-item">
    //                                 <span className="benefits_check-icon">✔</span> Admission Management
    //                             </li>
    //                             <li className="benefits_feature-item">
    //                                 <span className="benefits_check-icon">✔</span> Fees Management
    //                             </li>
    //                             <li className="benefits_feature-item">
    //                                 <span className="benefits_check-icon">✔</span> Student Management
    //                             </li>
    //                         </ul>
    //                         <div className="padding-bottom padding-large"></div>
    //                         <a href="#" className="button-v2 is-primary w-inline-block">
    //                             <span className="button-v2_bg">
    //                                 <span style={{ '--index': 0 }} className="button-v2_bg-inner is-first"></span>
    //                                 <span style={{ '--index': 1 }} className="button-v2_bg-inner is-second"></span>
    //                             </span>
    //                             <span className="button-v2_inner" data-text="Explore All Modules">
    //                                 <span className="button-v2_text">Explore All Modules</span>
    //                             </span>
    //                         </a>
    //                     </div>
    //                     <div className="benefits_right">
    //                         <div className="benefits_cards-grid">
    //                             {benefitCards.map((card, index) => (
    //                                 <div key={index} className="benefits_card">
    //                                     <h3 className="heading-style-h5 text-weight-bold">{card.title}</h3>
    //                                     <div className="padding-bottom padding-tiny"></div>
    //                                     <p className="text-size-regular opacity-60">
    //                                         {card.description}
    //                                     </p>
    //                                 </div>
    //                             ))}
    //                         </div>
    //                     </div>
    //                 </div>
    //             </div>
    //         </div>
    //     </section>
    // );
}
