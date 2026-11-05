import React from 'react';

const ForSchoolsZenda = () => {
    return (
        <section className="section_schs-zenda">
            <div className="padding-global-v2 padding-section-medium">
                <div className="schs-zenda_parent">
                    <div className="schs-zenda_wrap">
                        {/* The Lottie from Hero will flip into this zone */}
                        <div js-scrollflip-element="zone" className="schs-zenda_img-wap"></div>

                        <div className="schs-zenda_content">
                            <div className="tag is-text">ZENDA FOR SCHOOLS</div>
                            <div className="padding-bottom padding-xsmall"></div>
                            <h2 className="schs-zenda_heading heading-style-h2">
                                Organise, track and connect everything in one place
                            </h2>
                            <div className="padding-bottom padding-medium"></div>
                            <p className="text-size-large text-weight-normal">
                                A fully digitized system that streamlines workflows, reduces manual effort while providing stronger control on cash flows. All in one seamless dashboard
                            </p>
                        </div>
                        <div className="schs-zenda_bg-layer"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ForSchoolsZenda;
