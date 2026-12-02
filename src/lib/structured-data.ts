import content from "@/data/content.json";
import type { Project } from "@/assets/data";
import type { BlogPost, BlogPostSummary } from "@/lib/blog";
import {
  HASHNODE_PROFILE_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_OG_IMAGE,
  SITE_URL,
} from "@/lib/site";

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

function toAbsoluteUrl(url: string): string {
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }

  return `${SITE_URL}${url.startsWith("/") ? url : `/${url}`}`;
}

export function getPersonSchema() {
  const sameAs = Array.from(
    new Set([
      ...content.socials
        .map((social) => social.url)
        .filter((url) => url.startsWith("https://")),
      HASHNODE_PROFILE_URL,
    ])
  );

  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE_NAME,
    url: SITE_URL,
    image: toAbsoluteUrl(SITE_OG_IMAGE),
    jobTitle: "Head of Engineering & Full-stack Software Engineer",
    description: content.speakerBio,
    email: `mailto:${content.contact.email}`,
    worksFor: {
      "@type": "Organization",
      name: "The Kreativ Studio",
      url: SITE_URL,
    },
    alumniOf: content.education.map((item) => ({
      "@type": "CollegeOrUniversity",
      name: item.institution,
    })),
    knowsAbout: content.skills,
    sameAs,
  };
}

export function getSiteGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      getPersonSchema(),
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: "en-US",
        publisher: {
          "@id": PERSON_ID,
        },
      },
    ],
  };
}

export function getBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

export function getAboutPageSchema() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      url: `${SITE_URL}/about`,
      name: `About | ${SITE_NAME}`,
      mainEntity: {
        "@id": PERSON_ID,
      },
    },
    getBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
    ]),
  ];
}

export function getWorkCollectionSchema(projects: Project[]) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      url: `${SITE_URL}/work`,
      name: `Work | ${SITE_NAME}`,
      description:
        "Client web apps, shipped products, and case studies built by Divine Orji.",
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.title,
          url: `${SITE_URL}/work/${project.slug}`,
        })),
      },
    },
    getBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Work", path: "/work" },
    ]),
  ];
}

export function getProjectSchema(project: Project) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.title,
      headline: project.caseStudy.headline,
      description: project.description.join(" "),
      url: `${SITE_URL}/work/${project.slug}`,
      ...(project.url && project.url !== "#" ? { sameAs: project.url } : {}),
      author: { "@id": PERSON_ID },
      creator: { "@id": PERSON_ID },
      keywords: [...project.tags, ...project.stack],
    },
    getBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Work", path: "/work" },
      { name: project.title, path: `/work/${project.slug}` },
    ]),
  ];
}

export function getBlogCollectionSchema(posts: BlogPostSummary[]) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      url: `${SITE_URL}/blog`,
      name: `Blog | ${SITE_NAME}`,
      description:
        "Practical engineering guides, React and Next.js tutorials, and technical articles by Divine Orji.",
      author: { "@id": PERSON_ID },
      publisher: { "@id": PERSON_ID },
      isPartOf: { "@id": WEBSITE_ID },
      blogPost: posts.slice(0, 10).map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        url: `${SITE_URL}/blog/${post.slug}`,
        datePublished: post.publishedAt,
        ...(post.coverImage?.url ? { image: post.coverImage.url } : {}),
      })),
    },
    getBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
    ]),
  ];
}

export function getBlogPostSchema(post: BlogPost) {
  const postUrl = `${SITE_URL}/blog/${post.slug}`;

  const posting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.brief,
    url: postUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": post.canonicalUrl || postUrl,
    },
    datePublished: post.publishedAt,
    image: post.coverImage?.url || toAbsoluteUrl(SITE_OG_IMAGE),
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
    keywords: post.tags.map((tag) => tag.name),
    timeRequired: `PT${post.readTimeInMinutes}M`,
    inLanguage: "en-US",
  };

  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  return [posting, breadcrumbs] as const;
}

export function getContactPageSchema() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      url: `${SITE_URL}/contact`,
      name: `Contact | ${SITE_NAME}`,
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: { "@id": PERSON_ID },
    },
    getBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ]),
  ];
}
