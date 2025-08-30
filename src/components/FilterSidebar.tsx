"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { FilterSidebarProps } from "@/types/FilterSidebar";

export default function FilterSidebar({
    categories,
    selectedCategory,
    onSelectCategory,
    filters = [],
    minPrice,
    maxPrice,
    setMinPrice,
    setMaxPrice,
    sort,
    setSort,
}: FilterSidebarProps) {
    const t = useTranslations();

    return (
        <aside className="w-64 hidden lg:block">
            <div className="sticky top-6 p-4 bg-white border border-gray-200 rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.05)] h-[calc(100vh-3rem)] overflow-auto transition">
                <h4 className="text-lg font-semibold mb-4 text-gray-700">{t("filter")}</h4>

                <div className="flex flex-col gap-2 mb-6 p-2 bg-gray-100 rounded-md">
                    <button
                        onClick={() => onSelectCategory("all")}
                        className={`text-left px-3 py-2 rounded-md font-medium ${selectedCategory === "all"
                            ? "bg-orange-200 text-black"
                            : "text-gray-700 hover:bg-orange-50"
                            }`}
                    >
                        {t("allCategories")}
                    </button>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => onSelectCategory(cat)}
                            className={`text-left px-3 py-2 rounded-md font-medium ${selectedCategory === cat
                                ? "bg-orange-200 text-black"
                                : "text-gray-700 hover:bg-orange-50"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {(setMinPrice && setMaxPrice) && (
                    <div className="flex flex-col gap-2 mb-6 p-2 bg-white rounded-md border border-gray-200">
                        <h5 className="text-sm font-semibold text-gray-600 mb-2">{t("priceRange")}</h5>
                        <input
                            type="number"
                            placeholder={t("minPrice")}
                            value={minPrice ?? ""}
                            onChange={e => setMinPrice(e.target.value === "" ? "" : Number(e.target.value))}
                            className="outline-0 w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:ring-1 focus:ring-orange-300 text-black"
                        />
                        <input
                            type="number"
                            placeholder={t("maxPrice")}
                            value={maxPrice ?? ""}
                            onChange={e => setMaxPrice(e.target.value === "" ? "" : Number(e.target.value))}
                            className="outline-0 w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:ring-1 focus:ring-orange-300 text-black"
                        />
                    </div>
                )}

                {(sort !== undefined && setSort) && (
                    <div className="flex flex-col gap-2 mb-6 p-2 bg-white rounded-md border border-gray-200">
                        <label htmlFor="sort" className="text-sm font-semibold text-gray-600 mb-2">{t("sortByPrice")}</label>
                        <select
                            value={sort}
                            id="sort"
                            onChange={e => setSort(e.target.value as "asc" | "desc" | "")}
                            className=" outline-0 w-full px-3 py-2 border-1 border-gray-300 rounded-md bg-gray-50 focus:ring-1 focus:ring-orange-300 text-black"
                        >
                            <option value="">{t("none")}</option>
                            <option value="asc">{t("priceAsc")}</option>
                            <option value="desc">{t("priceDesc")}</option>
                        </select>
                    </div>
                )}

                {filters.map(filter => (
                    <div key={filter.title} className="flex flex-col gap-2 mb-6 p-2 bg-white rounded-md border border-gray-200">
                        <h5 className="text-sm font-semibold text-gray-600 mb-2">{t(filter.title)}</h5>
                        {filter.options.map(option => (
                            <button
                                key={option}
                                onClick={() => filter.onSelect(option)}
                                className={`text-left px-3 py-2 rounded-md font-medium ${filter.selected === option
                                    ? "bg-orange-50 text-orange-700"
                                    : "text-gray-700 hover:bg-orange-50"
                                    }`}
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                ))}
            </div>
        </aside>
    );
}
