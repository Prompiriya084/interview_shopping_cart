import { useMutation, useQueryClient } from "@tanstack/react-query";
import { productApi } from "../../infrastructure/api/productApi";
import { queryKeys } from "../queries/queryKeys";

export function useDeleteProductMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => productApi.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.products });
    },
  });
}
