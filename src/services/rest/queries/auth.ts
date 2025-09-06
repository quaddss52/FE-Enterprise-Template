import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import OnboardingServices from "../apidefinitions/auth.services";

// Guide
// Use this file to define mutations related to authentication.
// Each mutation should be a function that performs an API call.
// useMutation is used to handle data modification operations like login, logout, and registration.
// useQuery is used for fetching data

export const useCreateAdminUser = () => {
  return useMutation({
    mutationFn: OnboardingServices.createAdminUser,
  });
};
