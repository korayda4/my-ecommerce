"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem, updateQuantity } from "@/store";
import type { AppDispatch, RootState } from "@/store";
import { Plus, Minus } from "phosphor-react";
import LoadingComponent from "./LoadingComponent";
import { ProductCardProps } from "@/types/ProductCard";

export default function ProductCard({ product, locale }: ProductCardProps) {
    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();
    const cartItems = useSelector((state: RootState) => state.cart.items);

    const existingItem = cartItems.find(item => item.id === product.id);
    const quantity = existingItem?.quantity || 0;
    const showPopup = quantity > 0;

    const [feedback, setFeedback] = useState<"add" | "remove" | null>(null);

    const handleAdd = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (feedback) return;

        dispatch(
            addItem({
                id: product.id,
                title: product.title,
                price: product.price,
                quantity: 1,
                img: product.image,
            })
        );
        setFeedback("add");
        setTimeout(() => setFeedback(null), 700);
    };

    const handleRemove = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (feedback) return;

        if (quantity <= 1) {
            dispatch(removeItem(product.id));
        } else {
            dispatch(updateQuantity({ id: product.id, quantity: quantity - 1 }));
        }
        setFeedback("remove");
        setTimeout(() => setFeedback(null), 700);
    };

    const goToDetail = () => {
        router.push(`/${locale}/product/${product.id}`);
    };

    return (
        <article
            onClick={goToDetail}
            className="relative bg-white rounded-md shadow-sm hover:shadow-md transition overflow-visible cursor-pointer flex flex-col w-52"
        >
            <div className="relative w-full h-40 bg-gray-50 flex items-center justify-center">
                <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    priority
                    className="object-contain p-4"
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                />
            </div>

            <div className="absolute -top-4 -right-4 z-20">
                {showPopup ? (
                    <div
                        className="bg-white border border-gray-200 rounded-md shadow-lg flex flex-col items-center py-2 px-1 w-14"
                        onClick={e => e.stopPropagation()}
                    >
                        <button
                            onClick={handleAdd}
                            className="w-10 h-10 bg-orange-50 text-orange-500 rounded-sm flex items-center justify-center font-bold shadow hover:bg-orange-500 hover:text-white transition mb-1"
                        >
                            <Plus size={20} />
                        </button>

                        <div className="text-gray-600 font-medium mb-1">
                            {feedback ?
                                <LoadingComponent />
                                :
                                quantity
                            }
                        </div>

                        <button
                            onClick={handleRemove}
                            className="w-10 h-10 bg-gray-100 text-gray-600 border border-gray-200 rounded-sm flex items-center justify-center hover:bg-gray-200 transition"
                        >
                            <Minus size={20} />
                        </button>
                    </div>
                ) : (
                    <button
                        onClick={handleAdd}
                        aria-label="Add to cart"
                        className="w-10 h-10 bg-orange-50 text-orange-500 rounded-sm flex items-center justify-center font-bold shadow hover:bg-orange-500 hover:text-white transition"
                    >
                        <Plus size={20} />
                    </button>
                )}
            </div>

            <div className="p-3 flex flex-col gap-1 flex-1">
                <h3 className="flex-1 text-sm text-gray-600 font-medium line-clamp-2">
                    {product.title}
                </h3>
                <span className="text-green-700 font-semibold text-base">
                    ${product.price}
                </span>
            </div>
        </article>
    );
}
