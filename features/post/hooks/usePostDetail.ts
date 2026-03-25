import { useQuery } from "@tanstack/react-query";
import { postKeys } from "@/lib/queryKeys";
import { getPostDetail } from "../services/postApi";

export function usePostDetail(id: number | null) {
  return useQuery({
    queryKey: postKeys.detail(id!),
    queryFn: () => getPostDetail(id!),
    enabled: id !== null,
  });
}
