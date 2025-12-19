import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getGrnById, getGrnList, updateGrnStatus } from "./grn.api";

// 📦 List GRNs
export const useGrnListQuery = () => {
  return useQuery({
    queryKey: ["grn", "list"],
    queryFn: getGrnList,
    staleTime: 2 * 60 * 1000
  });
};

// 📦 Single GRN
export const useGrnByIdQuery = (grnId: string) => {
  return useQuery({
    queryKey: ["grn", grnId],
    queryFn: () => getGrnById(grnId),
    enabled: !!grnId
  });
};

// 🔄 Update GRN Status
export const useUpdateGrnStatusMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateGrnStatus,

    onSuccess: (_, variables) => {
      // Refetch GRN list & detail
      queryClient.invalidateQueries({ queryKey: ["grn", "list"] });
      queryClient.invalidateQueries({
        queryKey: ["grn", variables.grnId]
      });
    }
  });
};
