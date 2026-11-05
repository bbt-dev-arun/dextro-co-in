import React from 'react';

const ForSchoolsBlogs = () => {
    const newsLogos = [
        "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/6877496582532544c98d2526_business-standard-logo-2.webp",
        "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/687749a8440bf16448bc2d0d_logo-forbes-png-transparent-11.webp",
        "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/687749658d3ecfc475d85ba6_278956149_355751999914048_3994504226974835829_n.webp",
        "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/6877496583eb7202a2c961ff_The_National_Newspaper_Logo.webp",
        "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/687749c083eb7202a2c9b1d9_GB-black-1.webp",
        "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68774965f47764d69d287884_cnbc-tv18-logo-B6335AA0FB-seeklogo.com.webp",
        "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68774965d918f613f240c598_transparent-wsj-logo-png-the-wall-street-journal-c-8c851bcb8d9e4624.webp",
        "https://cdn.prod.website-files.com/622da43f87e21836ee21bed6/68774965fb47168c91b17039_TechCrunch-Logo.wine.webp"
    ];

    const blogPosts = [
        {
            title: "The Middle East’s Fintech 50: zenda",
            author: "Forbes Middle East",
            image: "https://cdn.prod.website-files.com/622da43f87e218ff2a21befe/685d4d9cd987d609ab20c114_forbes%20middle%20east.jpg",
            link: "https://www.forbesmiddleeast.com/lists/the-middle-easts-fintech-50-2025/zenda/"
        },
        {
            title: "UAE: No more cheques; now, use direct debit, pay-later options to settle school tuition fees",
            author: "Khaleej times",
            image: "https://cdn.prod.website-files.com/622da43f87e218ff2a21befe/686fce9cbeef98a98a52d3fd__pLnM5HZ7OlXi_XHto4yWD9jHkw.avif",
            link: "https://www.khaleejtimes.com/uae/education/uae-paying-school-fees-gets-easier-for-parents-with-pay-now-or-pay-later-options"
        },
        {
            title: "How zenda Plans To Make It Easier For Families To Pay For Education",
            author: "Forbes",
            image: "https://cdn.prod.website-files.com/622da43f87e218ff2a21befe/62722eecc8b62f18e2286926_62704f0e25401c943a0bfe73_in42img.png",
            link: "https://www.forbes.com/sites/davidprosser/2022/04/25/how-zenda-plans-to-make-it-easier-for-families-to-pay-for-education/"
        }
    ];

    return (
        <section className="section_blogs">
            <div className="padding-global-v2 padding-section-large">
                <div className="container-large">
                    <div className="blog_wrap">
                        <div className="blog_header">
                            <div className="tag is-text">ARTICLES</div>
                            <div className="padding-bottom padding-xxsmall"></div>
                            <h2 className="blog_heading heading-style-h2">In the news</h2>
                        </div>
                        <div className="padding-bottom padding-xlarge"></div>
                        <div className="news_marquee_component">
                            <div className="marquee_component">
                                <div className="marquee_track">
                                    <div className="marquee_list">
                                        <div className="marquee_list_items">
                                            {newsLogos.map((logo, i) => (
                                                <div key={i} className="marquee_item">
                                                    <img src={logo} alt="" className="img-auto" />
                                                </div>
                                            ))}
                                        </div>
                                        <div className="marquee_list_items">
                                            {newsLogos.map((logo, i) => (
                                                <div key={i + 'copy'} className="marquee_item">
                                                    <img src={logo} alt="" className="img-auto" />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="marquee_bg_gradient"></div>
                                <div className="marquee_bg_gradient is-right"></div>
                            </div>
                        </div>
                        <div className="padding-bottom padding-xlarge"></div>
                        <div className="w-dyn-list">
                            <div role="list" className="blog_list-2 w-dyn-items">
                                {blogPosts.map((post, index) => (
                                    <div key={index} role="listitem" className="w-dyn-item">
                                        <a href={post.link} target="_blank" rel="noopener noreferrer" className="blog_link w-inline-block">
                                            <div className="blog_img-wrap">
                                                <img src={post.image} alt={post.title} className="img-cover" />
                                            </div>
                                            <div className="blog_content-wrap">
                                                <div className="blog_content">
                                                    <div className="max-width-medium">
                                                        <h3 className="blog_item_heading heading-style-h4">{post.title}</h3>
                                                    </div>
                                                    <div className="blog_details">
                                                        <div className="blog_read-time heading-style-h5">{post.author}</div>
                                                    </div>
                                                </div>
                                                <div className="blog_read-more">READ</div>
                                            </div>
                                        </a>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ForSchoolsBlogs;
