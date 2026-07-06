import { useQuery } from "@tanstack/react-query";
import { productApi } from "../../infrastructure/api/productApi";
import { queryKeys } from "./queryKeys";

export function useProductQuery(id: number) {
  return useQuery({
    queryKey: queryKeys.product(id),
    queryFn: () => productApi.getById(id),
    enabled: Number.isFinite(id),
  });
}
