"use client";

import { WarningCircle } from "phosphor-react";
import { useTranslations } from "next-intl";

export default function NotFoundComponent() {
    const t = useTranslations();
    return (
        <div className="flex flex-col justify-center items-center h-screen text-gray-600 gap-4">
            <WarningCircle size={48} weight="bold" className="text-orange-500" />
            <p className="text-lg font-medium">{t("productNotFound")}</p>
        </div>
    );
}
