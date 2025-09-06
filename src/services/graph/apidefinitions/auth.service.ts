import { gql } from "graphql-request";
import { RegisterUserDto } from "@/models/rest/auth.model";
import GraphQLHTTPClient from "../config";
import {
  CREATE_ADMIN_USER,
  DELETE_USER,
  GET_ALL_USERS,
  GET_FILTERED_USERS,
  GET_USER_PROFILE,
  UPDATE_USER,
} from "./queries";
import { TestCharacterResponse } from "@/models/graph/test.model";

// GraphQL Services class similar to your REST services
export default class GraphQLOnboardingServices {
  // Mutations
  static async createAdminUser(data: RegisterUserDto) {
    const response = await GraphQLHTTPClient.mutation(CREATE_ADMIN_USER, {
      input: data,
    });
    return response.data;
  }

  static async updateUser(id: string, data: Partial<RegisterUserDto>) {
    const response = await GraphQLHTTPClient.mutation(UPDATE_USER, {
      id,
      input: data,
    });
    return response.data;
  }

  static async deleteUser(id: string) {
    const response = await GraphQLHTTPClient.mutation(DELETE_USER, {
      id,
    });
    return response.data;
  }

  // Queries
  static async getUserProfile(id: string) {
    const response = await GraphQLHTTPClient.query(GET_USER_PROFILE, {
      id,
    });
    return response.data;
  }

  static async getAllUsers(
    limit?: number,
    offset?: number
  ): Promise<TestCharacterResponse> {
    const response = await GraphQLHTTPClient.query<TestCharacterResponse>(
      GET_ALL_USERS
    );
    return response.data;
  }

  // Example of a more complex query with caching considerations
  static async getUsersWithFilters(filters: {
    role?: string;
    status?: string;
    search?: string;
    limit?: number;
    offset?: number;
  }) {
    const response = await GraphQLHTTPClient.query(GET_FILTERED_USERS, filters);
    return response.data;
  }
}
