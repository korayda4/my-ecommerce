"use client";

import { useState, useMemo } from "react";
import FilterSidebar from "./FilterSidebar";
import ProductHeader from "./ProductHeader";
import ProductGrid from "./ProductGrid";
import { GridTypes } from "../types/FilterableProductGridTypes"

export default function FilterableProductGrid({ categories, products, locale, loading = false }: GridTypes) {
    const [category, setCategory] = useState<string>("all");
    const [minPrice, setMinPrice] = useState<number | "">("");
    const [maxPrice, setMaxPrice] = useState<number | "">("");
    const [sort, setSort] = useState<"asc" | "desc" | "">("");

    const filtered = useMemo(() => {
        return (products || [])
            .filter(p => (category === "all" ? true : p.category === category))
            .filter(p => (minPrice === "" ? true : p.price >= minPrice))
            .filter(p => (maxPrice === "" ? true : p.price <= maxPrice));
    }, [products, category, minPrice, maxPrice]);

    const sorted = useMemo(() => {
        if (sort === "asc") return [...filtered].sort((a, b) => a.price - b.price);
        if (sort === "desc") return [...filtered].sort((a, b) => b.price - a.price);
        return filtered;
    }, [filtered, sort]);

    return (
        <div className="flex gap-6">
            <FilterSidebar
                categories={categories || []}
                selectedCategory={category}
                onSelectCategory={setCategory}
                minPrice={minPrice}
                maxPrice={maxPrice}
                setMinPrice={setMinPrice}
                setMaxPrice={setMaxPrice}
                sort={sort}
                setSort={setSort}
            />

            <div className="flex-1">
                <ProductHeader locale={locale} />

                <ProductGrid
                    products={products}
                    sortedProducts={sorted}
                    loading={loading}
                    locale={locale}
                />

            </div>
        </div>
    );
}
