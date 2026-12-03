import { BlogPostPage, blogMeta } from '../../components/Blog';
import { pageMeta } from '../../lib/seo';
import '../../styles/blog.css';

export const viewport = { themeColor: '#0B3A33' };
export const metadata = pageMeta(blogMeta('blog-stress-biomarkers-heat-shock-proteins-broilers'));

export default function Page() {
  return <BlogPostPage route="blog-stress-biomarkers-heat-shock-proteins-broilers" />;
}
