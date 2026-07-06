import { useMutation, useQueryClient } from "@tanstack/react-query";
import { productApi } from "../../infrastructure/api/productApi";
import { CreateProductRequestDto } from "../dtos/CreateProductRequestDto";
import { queryKeys } from "../queries/queryKeys";

export function useCreateProductMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: CreateProductRequestDto) => productApi.create(request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.products });
    },
  });
}
