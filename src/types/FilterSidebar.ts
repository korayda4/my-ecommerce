export interface FilterOption {
  title: string;
  options: string[];
  selected: string;
  onSelect: (val: string) => void;
}

export interface FilterSidebarProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  filters?: FilterOption[];
  minPrice?: number | "";
  maxPrice?: number | "";
  setMinPrice?: (val: number | "") => void;
  setMaxPrice?: (val: number | "") => void;
  sort?: "asc" | "desc" | "";
  setSort?: (val: "asc" | "desc" | "") => void;
}
