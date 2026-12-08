import { BlogListPage } from '../../components/Blog';
import { pageMeta } from '../../lib/seo';
import '../../styles/blog.css';

export const revalidate = 300;
export const viewport = { themeColor: '#0B3A33' };
export const metadata = pageMeta({"title": "Blog – Nutranovel Additives", "description": "Discover the latest insights, research and expert tips on phytogenics, poultry nutrition, animal health and sustainable livestock production.", "path": "/blog"});

export default function Page() {
  return <BlogListPage />;
}
