import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://www.helpandhappinesss.com').replace(
  /\/$/,
  ''
);
const GA4_ID = import.meta.env.VITE_GA4_MEASUREMENT_ID || '';
const GSC_CODE = import.meta.env.VITE_GSC_VERIFICATION_CODE || '';

const SeoHead = ({
  title,
  description,
  keywords = '',
  image = '/images/hero-logistics.jpg',
  type = 'website',
  noIndex = false,
}) => {
  const { pathname } = useLocation();
  const canonicalUrl = `${SITE_URL}${pathname === '/' ? '' : pathname}`;
  const ogImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={canonicalUrl} />

      {noIndex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow" />
      )}

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="HELP AND HAPPINESS Warehouse & Logistics" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Google Search Console verification readiness */}
      {GSC_CODE && <meta name="google-site-verification" content={GSC_CODE} />}

      {/* Google Analytics 4 readiness */}
      {GA4_ID && (
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
        />
      )}
      {GA4_ID && (
        <script>{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA4_ID}');
        `}</script>
      )}
    </Helmet>
  );
};

export default SeoHead;
