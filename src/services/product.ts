import axios from "axios";
import { Product } from "@/types/services/product";

export async function getProducts(): Promise<Product[]> {
  try {
    const res = await axios.get<Product[]>(process.env.NEXT_PUBLIC_API_URL+"/products");
    return res.data;
  } catch {
    throw new Error("Failed to fetch products");
  }
}
