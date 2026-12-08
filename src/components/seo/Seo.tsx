import { Helmet } from 'react-helmet-async'
import { absoluteUrl, buildTitle, getSiteOrigin, type SeoConfig } from '@/lib/seo'
import { profile } from '@/lib/data'

type SeoProps = SeoConfig & {
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>
}

export function Seo({
  title,
  description,
  path,
  type = 'website',
  publishedAt,
  tags,
  jsonLd,
}: SeoProps) {
  const fullTitle = buildTitle(title)
  const canonical = absoluteUrl(path)
  const origin = getSiteOrigin()
  const ogImage = absoluteUrl(profile.seo.ogImage) ?? profile.seo.ogImage
  const jsonLdPayload = jsonLd
    ? Array.isArray(jsonLd)
      ? jsonLd
      : [jsonLd]
    : []

  return (
    <Helmet htmlAttributes={{ lang: 'en' }}>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {canonical ? <link rel="canonical" href={canonical} /> : null}

      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      {canonical ? <meta property="og:url" content={canonical} /> : null}
      <meta property="og:image" content={ogImage} />
      {origin ? <meta property="og:site_name" content={profile.name} /> : null}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {type === 'article' && publishedAt ? (
        <meta property="article:published_time" content={publishedAt} />
      ) : null}
      {type === 'article' && tags
        ? tags.map((tag) => <meta property="article:tag" content={tag} key={tag} />)
        : null}

      {jsonLdPayload.map((item, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(item)}
        </script>
      ))}
    </Helmet>
  )
}
