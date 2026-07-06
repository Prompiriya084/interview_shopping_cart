import { useQuery } from "@tanstack/react-query";
import { productApi } from "../../infrastructure/api/productApi";
import { queryKeys } from "./queryKeys";

export function useProductsQuery() {
  return useQuery({
    queryKey: queryKeys.products,
    queryFn: () => productApi.getAll(),
  });
}
