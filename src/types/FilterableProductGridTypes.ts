import { Product } from "@/types/services/product";

export interface GridTypes {
  products: Product[];
  locale: string;
  loading?: boolean;
  categories: string[] | null;
}
