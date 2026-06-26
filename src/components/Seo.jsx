import { Helmet } from "react-helmet-async";
import { site } from "../config/site";

// Pro Seite einbinden: <Seo title="..." description="..." path="/..." />
export default function Seo({ title, description, path = "" }) {
  const fullTitle = title ? `${title} – ${site.name}` : site.name;
  const url = `https://DEINE-DOMAIN.ch${path}`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description || site.tagline} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description || site.tagline} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
    </Helmet>
  );
}
