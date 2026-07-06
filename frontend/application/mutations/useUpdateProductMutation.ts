import { useMutation, useQueryClient } from "@tanstack/react-query";
import { productApi } from "../../infrastructure/api/productApi";
import { UpdateProductRequestDto } from "../dtos/UpdateProductRequestDto";
import { queryKeys } from "../queries/queryKeys";

export function useUpdateProductMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, request }: { id: number; request: UpdateProductRequestDto }) =>
      productApi.update(id, request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.products });
    },
  });
}
