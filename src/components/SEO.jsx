import { Helmet } from 'react-helmet-async';

export default function SEO({ title, description, keywords }) {
    const siteTitle = title ? `${title} | Dextro Campus` : 'Dextro Campus';
    return (
        <Helmet>
            <title>{siteTitle}</title>
            {description && <meta name="description" content={description} />}
            {keywords && <meta name="keywords" content={keywords} />}
            
            <meta property="og:title" content={siteTitle} />
            {description && <meta property="og:description" content={description} />}
            <meta property="og:type" content="website" />
            
            <meta name="twitter:title" content={siteTitle} />
            {description && <meta name="twitter:description" content={description} />}
            <meta name="twitter:card" content="summary_large_image" />
        </Helmet>
    );
}
