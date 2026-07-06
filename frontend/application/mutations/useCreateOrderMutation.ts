import { useMutation, useQueryClient } from "@tanstack/react-query";
import { orderApi } from "../../infrastructure/api/orderApi";
import { CreateOrderRequestDto } from "../dtos/CreateOrderRequestDto";
import { queryKeys } from "../queries/queryKeys";

export function useCreateOrderMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: CreateOrderRequestDto) => orderApi.create(request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.products });
    },
  });
}
