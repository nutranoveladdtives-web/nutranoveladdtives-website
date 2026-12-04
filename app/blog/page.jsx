import { BlogListPage } from '../../components/Blog';
import { pageMeta } from '../../lib/seo';
import '../../styles/blog.css';

export const revalidate = 300;
export const viewport = { themeColor: '#0B3A33' };
export const metadata = pageMeta({"title": "Blog — Knowledge Hub — Nutranovel Additives", "description": "Insights on phytogenics from Nutranovel Additives.", "path": "/blog"});

export default function Page() {
  return <BlogListPage />;
}
