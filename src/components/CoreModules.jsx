import React from 'react';

const modules = [
    {
        title: 'Academics Management',
        description: 'Manage curriculum, timetables, assignments, exams, and performance tracking with real-time updates and centralized academic control.',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
            </svg>
        )
    },
    {
        title: 'Admission Management',
        description: 'Automate the entire enrollment lifecycle — from inquiry to approval — with a seamless, paperless, and transparent admission workflow.',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        )
    },
    {
        title: 'Fees Management',
        description: 'Simplify fee collection with automated reminders, secure online payments, real-time tracking, and complete financial transparency.',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <line x1="2" y1="10" x2="22" y2="10" />
            </svg>
        )
    },
    {
        title: 'Student Management',
        description: 'Centralize student records, attendance, academic progress, and communication — ensuring accurate and efficient administration.',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <polyline points="23 21 23 19 23 17" />
                <path d="M17 13.5a6 6 0 0 1 6 6v1.5" />
            </svg>
        )
    }
];

export default function CoreModules() {
    return (
        <section className="section_core-modules">
            <div className="padding-global-v2 padding-section-large">
                <div className="container-large">
                    <div className="core-modules_header">
                        <div className="tag is-text">OUR CORE MODULES</div>
                        <div className="padding-bottom padding-xsmall"></div>
                        <h2 className="heading-style-h2">One Platform. Complete School Control.</h2>
                        <div className="padding-bottom padding-small"></div>
                        <p className="text-size-medium text-color-grey max-width-medium align-center">
                            Manage academics, admissions, fees, and students seamlessly — all from one intelligent system built for modern institutions.
                        </p>
                    </div>

                    <div className="padding-bottom padding-xxlarge"></div>

                    <div className="core-modules_grid">
                        {modules.map((m, i) => (
                            <div key={i} className="core-module_card">
                                <div className="core-module_icon-wrapper">
                                    {m.icon}
                                </div>
                                <h3 className="heading-style-h5 text-weight-bold">{m.title}</h3>
                                <p className="text-size-regular text-color-grey line-clamp-2">
                                    {m.description}
                                </p>
                                <div className="padding-bottom padding-small"></div>
                                <a href="#" className="core-module_link">Learn More →</a>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
