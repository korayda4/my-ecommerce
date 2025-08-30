import { Product } from "@/types/services/product";

export interface ProductGridProps {
  products?: Product[] | null;
  sortedProducts: Product[];
  loading?: boolean;
  locale: string;
}
