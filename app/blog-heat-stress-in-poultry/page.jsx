import { BlogPostPage, blogMeta } from '../../components/Blog';
import { pageMeta } from '../../lib/seo';
import '../../styles/blog.css';

export const viewport = { themeColor: '#0B3A33' };
export const metadata = pageMeta(blogMeta('blog-heat-stress-in-poultry'));

export default function Page() {
  return <BlogPostPage route="blog-heat-stress-in-poultry" />;
}
