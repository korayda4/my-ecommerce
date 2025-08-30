"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store";
import { addItem, removeItem, updateQuantity } from "@/store";
import { ShoppingCartSimple, Trash, ArrowLeft } from "phosphor-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import LoadingComponent from "@/components/LoadingComponent";

export default function CartPage() {
    const t = useTranslations();
    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();
    const items = useSelector((state: RootState) => state.cart.items);

    const [loadingIds, setLoadingIds] = useState<number[]>([]);

    const handleAdd = (id: number) => {
        if (loadingIds.includes(id)) return;

        setLoadingIds(prev => [...prev, id]);
        setTimeout(() => setLoadingIds(prev => prev.filter(x => x !== id)), 700); // 0.7s feedback

        const item = items.find((i) => i.id === id);
        if (item) dispatch(addItem({ ...item, quantity: 1 }));
    };

    const handleRemove = (id: number) => {
        if (loadingIds.includes(id)) return;

        setLoadingIds(prev => [...prev, id]);
        setTimeout(() => setLoadingIds(prev => prev.filter(x => x !== id)), 700);

        const item = items.find((i) => i.id === id);
        if (!item) return;
        if (item.quantity <= 1) {
            dispatch(removeItem(id));
        } else {
            dispatch(updateQuantity({ id, quantity: item.quantity - 1 }));
        }
    };

    const handleDelete = (id: number) => {
        dispatch(removeItem(id));
    };

    const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <main className="min-h-screen bg-white py-10 px-4 flex justify-center">
            <div className="w-full max-w-4xl">
                <div className="flex items-center justify-between gap-4 mb-8 border border-gray-200 rounded-xl p-4 shadow-sm bg-gray-50">
                    <button
                        onClick={() => router.back()}
                        className="flex items-center gap-2 p-2 bg-gray-100 rounded-md hover:bg-gray-200 transition"
                        aria-label={t("back")}
                    >
                        <ArrowLeft size={18} weight="regular" color="#000" />
                        <span className="text-black font-medium">{t("back")}</span>
                    </button>
                    <h3 className="text-2xl font-light flex items-center gap-2 text-black">
                        <ShoppingCartSimple size={24} weight="regular" /> {t("cartTitle")}
                    </h3>
                </div>

                {items.length === 0 ? (
                    <p className="text-gray-500 text-lg">{t("cartEmpty")}</p>
                ) : (
                    <div className="flex flex-col gap-6">
                        {items.map((item) => (
                            <div
                                key={item.id}
                                className="flex gap-5 p-5 bg-white border border-gray-200 rounded-xl shadow-sm items-center hover:shadow-md transition"
                            >
                                <div className="relative w-28 h-28 flex-shrink-0 bg-gray-50 rounded-lg overflow-hidden">
                                    <Image
                                        src={item.img}
                                        alt={item.title}
                                        fill
                                        className="object-contain p-2"
                                    />
                                </div>

                                <div className="flex-1 flex flex-col justify-between h-full">
                                    <h2 className="text-base font-semibold text-black line-clamp-2">{item.title}</h2>

                                    <div className="bg-gray-100 border border-gray-300 rounded-2xl p-2 w-fit flex items-center gap-4 mt-3">
                                        <button
                                            onClick={() => handleRemove(item.id)}
                                            className="w-9 h-9 bg-gray-100 text-gray-600 rounded-md flex items-center justify-center hover:bg-gray-200 transition"
                                        >
                                            −
                                        </button>

                                        <span className="px-3 py-1 font-bold text-gray-700 text-sm">
                                            {loadingIds.includes(item.id) ? <LoadingComponent /> : item.quantity}
                                        </span>

                                        <button
                                            onClick={() => handleAdd(item.id)}
                                            className="w-9 h-9 bg-orange-50 text-orange-500 rounded-md flex items-center justify-center hover:bg-orange-500 hover:text-white transition"
                                        >
                                            +
                                        </button>

                                        <button
                                            onClick={() => handleDelete(item.id)}
                                            className="ml-3 p-2 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 transition"
                                            aria-label={t("delete")}
                                        >
                                            <Trash size={20} />
                                        </button>
                                    </div>
                                </div>

                                <div className="text-black font-semibold text-lg">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </div>
                            </div>
                        ))}

                        <div className="mt-6 p-5 bg-gray-50 rounded-xl flex justify-end font-bold text-xl text-black border border-gray-200">
                            {t("total")}: ${totalPrice.toFixed(2)}
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}
