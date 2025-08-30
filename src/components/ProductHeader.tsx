"use client";

import { ShoppingCartSimple } from "phosphor-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { ProductHeaderProps } from "@/types/ProductHeader";

export default function ProductHeader({ locale, onLocaleChange }: ProductHeaderProps) {
    const t = useTranslations();
    const router = useRouter();

    const handleLocaleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newLocale = e.target.value;
        if (onLocaleChange) {
            onLocaleChange(newLocale);
        } else {
            router.push(`/${newLocale}`);
        }
    };

    return (
        <div className="flex items-center justify-between mb-6 p-4 bg-white border border-gray-200 rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition">
            <h2 className="text-2xl font-semibold text-gray-800">{t("products")}</h2>

            <div className="flex items-center gap-4">
                <select
                    value={locale}
                    onChange={handleLocaleChange}
                    className="border border-gray-300 rounded-md px-2 py-1 text-gray-700"
                    aria-label={"language"}
                >
                    <option value="tr">Türkçe</option>
                    <option value="en">English</option>
                </select>

                <button
                    aria-label="Sepetim"
                    onClick={() => router.push(`/${locale}/cart`)}
                    className="flex items-center gap-2 bg-white text-orange-800 px-4 py-2 rounded-lg border border-gray-200 hover:bg-orange-100 transition"
                >
                    <ShoppingCartSimple size={20} weight="regular" aria-hidden="true" />
                    Sepetim
                </button>
            </div>
        </div>
    );
}
