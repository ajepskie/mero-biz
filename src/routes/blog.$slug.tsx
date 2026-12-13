import { Fragment, type ReactNode } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  Byline,
  CTASection,
  posts,
  type BlogContentBlock,
  type BlogContentPart,
} from "@/components/site";
import { AdSenseAd } from "@/components/adsense-ad";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — Mero Biz` },
          { name: "description", content: loaderData.excerpt },
          { property: "og:title", content: loaderData.title },
          { property: "og:description", content: loaderData.excerpt },
          { property: "og:type", content: "article" },
          { property: "og:url", content: `https://merobiz.online/blog/${loaderData.slug}/` },
          { name: "author", content: loaderData.author },
          ...(loaderData.image
            ? [
                {
                  property: "og:image",
                  content: `https://merobiz.online${loaderData.image.src}`,
                },
                { property: "og:image:alt", content: loaderData.image.alt },
                { name: "twitter:card", content: "summary_large_image" },
                {
                  name: "twitter:image",
                  content: `https://merobiz.online${loaderData.image.src}`,
                },
              ]
            : []),
        ]
      : [{ title: "Post not found — Mero Biz" }, { name: "robots", content: "noindex" }],
    links: loaderData
      ? [{ rel: "canonical", href: `https://merobiz.online/blog/${loaderData.slug}/` }]
      : [],
    scripts: loaderData
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              headline: loaderData.title,
              description: loaderData.excerpt,
              datePublished: new Date(loaderData.date).toISOString().slice(0, 10),
              ...(loaderData.dateModified
                ? {
                    dateModified: new Date(loaderData.dateModified)
                      .toISOString()
                      .slice(0, 10),
                  }
                : {}),
              ...(loaderData.inLanguage ? { inLanguage: loaderData.inLanguage } : {}),
              ...(loaderData.image
                ? { image: `https://merobiz.online${loaderData.image.src}` }
                : {}),
              author: {
                "@type": "Person",
                name: loaderData.author,
                url: loaderData.authorUrl ?? "/about",
                ...(loaderData.authorUrl ? { sameAs: loaderData.authorUrl } : {}),
              },
              publisher: { "@type": "Organization", name: "Mero Biz" },
            }),
          },
          ...(loaderData.faqs
            ? [
                {
                  type: "application/ld+json",
                  children: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    mainEntity: loaderData.faqs.map(({ question, answer }) => ({
                      "@type": "Question",
                      name: question,
                      acceptedAnswer: { "@type": "Answer", text: answer },
                    })),
                  }),
                },
              ]
            : []),
        ]
      : [],
  }),
  component: Post,
});

function Post() {
  const p = Route.useLoaderData();
  return (
    <>
      <article className="mx-auto max-w-3xl px-5 py-16">
        <Link to="/blog" className="text-sm font-semibold text-primary">← Blog</Link>
        <h1 className="mt-6 font-display text-5xl font-bold leading-tight">{p.title}</h1>
        <Byline
          author={p.author}
          date={p.date}
          authorUrl={p.authorUrl}
          authorDescription={p.authorDescription}
        />
        {p.image && (
          <figure className="mt-8">
            <img
              src={p.image.src}
              alt={p.image.alt}
              width={1600}
              height={1067}
              loading="eager"
              decoding="async"
              className="aspect-[3/2] w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-2 text-sm text-muted-foreground">
              Photo by{" "}
              <a
                href={p.image.photoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                {p.image.credit} on Pexels
              </a>
            </figcaption>
          </figure>
        )}
        {p.content ? (
          <BlogContent blocks={p.content} />
        ) : (
          <div className="mt-8 space-y-5 text-lg leading-relaxed">
            {p.body?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        )}
        <div className="mt-12">
          <AdSenseAd type="square" />
        </div>
      </article>
      <CTASection />
    </>
  );
}

function BlogContent({ blocks }: { blocks: BlogContentBlock[] }) {
  return (
    <div className="mt-8 space-y-5 text-lg leading-relaxed">
      {blocks.map((block, index) => {
        let content: ReactNode;
        if (block.type === "paragraph") {
          content = (
            <p key={index}>
              {block.content.map((part, partIndex) => (
                <InlineContent key={partIndex} part={part} />
              ))}
            </p>
          );
        } else if (block.type === "heading") {
          const Heading = block.level === 2 ? "h2" : "h3";
          content = (
            <Heading
              key={index}
              className={
                block.level === 2
                  ? "pt-5 font-display text-3xl font-bold"
                  : "pt-3 font-display text-xl font-bold"
              }
            >
              {block.text}
            </Heading>
          );
        } else if (block.type === "list") {
          const List = block.ordered ? "ol" : "ul";
          content = (
            <List
              key={index}
              className={`space-y-2 pl-6 ${block.ordered ? "list-decimal" : "list-disc"}`}
            >
              {block.items.map((item) => <li key={item}>{item}</li>)}
            </List>
          );
        } else if (block.type === "table") {
          content = (
            <div key={index} className="overflow-x-auto">
              <table className="min-w-full border-collapse text-base">
                <thead>
                  <tr>
                    {block.headers.map((header) => (
                      <th
                        key={header}
                        scope="col"
                        className="border border-border bg-muted px-4 py-3 text-left font-semibold"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {row.map((cell, cellIndex) => (
                        <td
                          key={cellIndex}
                          className="border border-border px-4 py-3 align-top"
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        } else {
          content = <hr key={index} className="border-border" />;
        }

        return (
          <Fragment key={index}>
            {content}
            {index === Math.floor(blocks.length / 2) && (
              <AdSenseAd type="in-article" />
            )}
          </Fragment>
        );
      })}
    </div>
  );
}

function InlineContent({ part }: { part: BlogContentPart }) {
  if (typeof part === "string") return part;

  return (
    <a
      href={part.href}
      target={part.external ? "_blank" : undefined}
      rel={part.external ? "noopener noreferrer" : undefined}
      className="text-primary underline underline-offset-4"
    >
      {part.text}
    </a>
  );
}
