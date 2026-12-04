import { notFound } from 'next/navigation';
import { BlogPostPage, blogMeta, getPosts } from '../../components/Blog';
import { pageMeta } from '../../lib/seo';
import '../../styles/blog.css';

/* Blog articles from Sanity, at /blog-<slug>. Every other unknown address is a 404. */
export const revalidate = 300;
export const dynamicParams = true;
export const viewport = { themeColor: '#0B3A33' };

export async function generateStaticParams() {
  return (await getPosts()).map(p => ({ slug: p.route }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  if (!slug.startsWith('blog-')) return {};
  const m = await blogMeta(slug);
  return m.title ? pageMeta(m) : {};
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (!slug.startsWith('blog-')) notFound();
  const posts = await getPosts();
  if (!posts.some(p => p.route === slug)) notFound();
  return <BlogPostPage route={slug} />;
}
