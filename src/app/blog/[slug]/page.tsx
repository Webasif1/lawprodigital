import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticle } from "@/components/blog/BlogArticle";
import { getPost, getPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";

/** Blog posts, e.g. /blog/how-to-market-a-law-firm/. Source: src/content/blog/{slug}.md. Unknown slugs are a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({ title: post.title, description: post.description, path: post.href, type: "article", publishedTime: post.published });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  return <BlogArticle post={post} />;
}
