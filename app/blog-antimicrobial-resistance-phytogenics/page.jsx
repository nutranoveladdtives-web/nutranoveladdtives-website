import { BlogPostPage, blogMeta } from '../../components/Blog';
import { pageMeta } from '../../lib/seo';
import '../../styles/blog.css';

export const viewport = { themeColor: '#0B3A33' };
export const metadata = pageMeta(blogMeta('blog-antimicrobial-resistance-phytogenics'));

export default function Page() {
  return <BlogPostPage route="blog-antimicrobial-resistance-phytogenics" />;
}
