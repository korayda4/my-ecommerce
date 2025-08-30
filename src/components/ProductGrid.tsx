// ProductGrid.tsx
import NotFoundComponent from "./NotFoundComponent";
import ProductCard from "./ProductCard";
import { ProductGridProps } from "@/types/ProductGrid";

const ProductGrid = ({ products, sortedProducts, loading = false, locale }: ProductGridProps) => {
    if (loading || !products) {
        return (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-4">
                {Array.from({ length: 8 }).map((_, i) => (
                    <div
                        key={i}
                        className="h-52 bg-gray-100 animate-pulse rounded-xl mx-auto"
                    />
                ))}
            </div>
        );
    }

    if (sortedProducts.length === 0) {
        return <NotFoundComponent />;
    }

    const featured = sortedProducts.slice(0, 4);
    const normal = sortedProducts.slice(4);

    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-center">
                <div className="border border-gray-300 p-4 flex gap-4 w-fit rounded-2xl">
                    {featured.map(p => (
                        <ProductCard
                            key={p.id}
                            product={p}
                            locale={locale}
                        />
                    ))}
                </div>
            </div>

            {normal.length > 0 && (
                <div className="grid grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-4">
                    {normal.map(p => (
                        <ProductCard
                            key={p.id}
                            product={p}
                            locale={locale}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProductGrid;
