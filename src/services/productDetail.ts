import { Product } from "@/types/services/product";

export async function getProductById(id: string): Promise<Product | null> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/products/${id}`,
      {
        cache: "no-store",
      }
    );
    if (!res.ok) return null;
    const data: Product = await res.json();
    return data;
  } catch (error) {
    console.error("getProductById error:", error);
    return null;
  }
}
