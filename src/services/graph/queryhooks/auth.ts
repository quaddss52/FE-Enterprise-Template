import {
  useMutation,
  useQuery,
  useQueryClient,
  UseQueryOptions,
  UseMutationOptions,
} from "@tanstack/react-query";
import { RegisterUserDto } from "@/models/rest/auth.model";
import GraphQLOnboardingServices from "../apidefinitions/auth.service";
import { TestCharacterResponse } from "@/models/graph/test.model";

// Define your query keys - this helps with caching and invalidation
export const GraphQLQueryKeys = {
  users: ["graphql", "users"],
  user: (id: string) => ["graphql", "users", id],
  filteredUsers: (filters: object) => ["graphql", "users", "filtered", filters],
} as const;

// Mutations
export const useCreateAdminUserGraphQL = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: GraphQLOnboardingServices.createAdminUser,
  });
};

// Queries
export const useGetUserProfileGraphQL = (
  id: string,
  options?: UseQueryOptions
) => {
  return useQuery({
    queryKey: GraphQLQueryKeys.user(id),
    queryFn: () => GraphQLOnboardingServices.getUserProfile(id),
    enabled: !!id, // Only run query if id exists
    ...options,
  });
};

export const useGetAllUsersGraphQL = (
  limit?: number,
  offset?: number,
  options?: UseQueryOptions<TestCharacterResponse>
) => {
  return useQuery<TestCharacterResponse>({
    queryKey: [...GraphQLQueryKeys.users, { limit, offset }],
    queryFn: () => GraphQLOnboardingServices.getAllUsers(limit, offset),
    ...options,
  });
};

export const useGetUsersWithFiltersGraphQL = (
  filters: {
    role?: string;
    status?: string;
    search?: string;
    limit?: number;
    offset?: number;
  },
  options?: UseQueryOptions
) => {
  return useQuery({
    queryKey: GraphQLQueryKeys.filteredUsers(filters),
    queryFn: () => GraphQLOnboardingServices.getUsersWithFilters(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  });
};
