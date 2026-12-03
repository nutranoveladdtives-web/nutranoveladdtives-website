import ProductPage, { productMeta } from '../../components/ProductPage';
import { pageMeta } from '../../lib/seo';
import '../../styles/product.css';

export const viewport = { themeColor: '#0B3A4A' };
export const metadata = pageMeta(productMeta('pathoblock'));

export default function Page() {
  return <ProductPage route="pathoblock" />;
}
