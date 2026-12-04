import { notFound } from 'next/navigation';
import { BlogPostPage, blogMeta, getPosts } from '../../components/Blog';
import ProductPage, { productMeta } from '../../components/ProductPage';
import { getProducts } from '../../lib/products';
import { pageMeta } from '../../lib/seo';
import '../../styles/blog.css';
import '../../styles/product.css';

/* Pages edited in Sanity that live at the top level of the site:
   products (/prokool, /lamissure …) and blog articles (/blog-<slug>). Every other unknown address is a 404. */
export const revalidate = 300;
export const dynamicParams = true;

const isBlog = slug => slug.startsWith('blog-');

export async function generateStaticParams() {
  const [posts, products] = await Promise.all([getPosts(), getProducts()]);
  return [...posts.map(p => ({ slug: p.route })), ...products.map(p => ({ slug: p.route }))];
}

export async function generateViewport({ params }) {
  const { slug } = await params;
  return { themeColor: isBlog(slug) ? '#0B3A33' : '#0B3A4A' };
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  if (isBlog(slug)) {
    const m = await blogMeta(slug);
    return m.title ? pageMeta(m) : {};
  }
  const m = await productMeta(slug);
  return m ? pageMeta(m) : {};
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (isBlog(slug)) {
    const posts = await getPosts();
    if (!posts.some(p => p.route === slug)) notFound();
    return <BlogPostPage route={slug} />;
  }
  const products = await getProducts();
  if (!products.some(p => p.route === slug)) notFound();
  return <ProductPage route={slug} />;
}
