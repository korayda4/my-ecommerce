"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { getProductById } from "@/services/productDetail";
import { Product } from "@/types/services/product";
import { ArrowLeft } from "phosphor-react";
import { useTranslations } from "next-intl";
import LoadingComponent from "@/components/LoadingComponent";
import NotFoundComponent from "@/components/NotFoundComponent";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store";
import { addItem, removeItem, updateQuantity } from "@/store";
import Head from "next/head";

export default function ProductDetailPage() {
    const t = useTranslations();
    const params = useParams();
    const router = useRouter();
    const productId = Array.isArray(params?.id) ? params.id[0] : params?.id ?? "";

    const [product, setProduct] = useState<Product | null>(null);
    const [quantity, setQuantity] = useState<number>(0);
    const [loading, setLoading] = useState<boolean>(true);
    const [feedbackLoading, setFeedbackLoading] = useState<boolean>(false);

    const cartItems = useSelector((state: RootState) => state.cart.items);
    const dispatch = useDispatch<AppDispatch>();

    const productIdNumber = Number(productId);
    const existingItem = cartItems.find(item => item.id === productIdNumber);

    useEffect(() => {
        if (!productId) return;
        setLoading(true);
        getProductById(productId)
            .then(data => {
                setProduct(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [productId]);

    useEffect(() => {
        if (existingItem) {
            setQuantity(existingItem.quantity);
        } else {
            setQuantity(0);
        }
    }, [existingItem?.quantity, existingItem]);

    const handleAdd = () => {
        if (!product) return;
        setFeedbackLoading(true);
        setTimeout(() => setFeedbackLoading(false), 700);

        if (existingItem) {
            dispatch(updateQuantity({ id: productIdNumber, quantity: existingItem.quantity + 1 }));
        } else {
            dispatch(addItem({
                id: productIdNumber,
                title: product.title,
                price: product.price,
                quantity: 1,
                img: product.image
            }));
        }
    };

    const handleRemove = () => {
        if (!existingItem) return;
        setFeedbackLoading(true);
        setTimeout(() => setFeedbackLoading(false), 700);

        if (existingItem.quantity <= 1) {
            dispatch(removeItem(productIdNumber));
        } else {
            dispatch(updateQuantity({ id: productIdNumber, quantity: existingItem.quantity - 1 }));
        }
    };

    if (loading) return (
        <div className="bg-white flex justify-center items-center h-screen">
            <LoadingComponent />
        </div>
    );

    if (!product) return <NotFoundComponent />;

    return (
        <>
            <Head>
                <title>{product.title} | MyShop</title>
                <meta name="description" content={product.description || "Ürün açıklaması mevcut değil."} />
                <meta property="og:title" content={product.title} />
                <meta property="og:description" content={product.description || "Ürün açıklaması mevcut değil."} />
                <meta property="og:image" content={product.image} />
                <meta property="og:type" content="product" />
                <meta name="twitter:card" content="summary_large_image" />
            </Head>
            <div className="flex justify-center items-center min-h-screen p-4 bg-gray-50">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 w-full max-w-5xl p-6 flex flex-col gap-6">

                    <div className="flex flex-col lg:flex-row gap-8">
                        <div className="flex-1 relative w-full h-96 lg:h-auto overflow-hidden">
                            <Image
                                src={product.image}
                                alt={product.title}
                                fill
                                className="object-contain"
                            />
                        </div>

                        <div className="flex-1 flex flex-col justify-start gap-4">
                            <button
                                onClick={() => router.back()}
                                className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
                            >
                                <ArrowLeft size={24} weight="bold" />
                                {t("back")}
                            </button>

                            <h1 className="text-3xl font-semibold text-gray-800">{product.title}</h1>
                            <p className="text-xl text-orange-500 font-bold">${product.price}</p>

                            <div className="flex items-center gap-4 border border-gray-300 rounded-md p-1 w-max bg-orange-50">
                                <button
                                    onClick={handleRemove}
                                    className="px-3 py-1 bg-orange-100 rounded-md hover:bg-orange-200 transition text-orange-700 font-bold"
                                >
                                    −
                                </button>
                                <div className="min-w-[32px] text-center font-medium text-gray-800">
                                    {feedbackLoading ? <LoadingComponent /> : quantity}
                                </div>
                                <button
                                    onClick={handleAdd}
                                    className="px-3 py-1 bg-orange-100 rounded-md hover:bg-orange-200 transition text-orange-700 font-bold"
                                >
                                    +
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="text-gray-600 border-t border-gray-200 pt-4">
                        <h2 className="font-semibold mb-2">{t("description")}</h2>
                        <p>{product.description || t("noDescription")}</p>
                    </div>
                </div>
            </div>
        </>
    );
}
