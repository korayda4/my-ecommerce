import { getProducts } from "@/services/product";
import FilterableProductGrid from "@/components/FilterableProductGrid";
import { Product } from "@/types/services/product";
import { Locale } from "next-intl";
import LoadingComponent from "@/components/LoadingComponent";

interface ProductsPageProps {
  params: { locale: Locale };
}

export const revalidate = 60 * 5;

export default async function ProductsPage({ params }: ProductsPageProps) {
  const { locale } = await params;

  const products: Product[] = await getProducts();
   const categories = Array.from(new Set(products.map(p => p.category)));

  if (!products) return <LoadingComponent />;

  return (
    <main className="mx-auto p-6 bg-white w-full">
      <FilterableProductGrid categories={categories} products={products} locale={locale} />
    </main>
  );
}
