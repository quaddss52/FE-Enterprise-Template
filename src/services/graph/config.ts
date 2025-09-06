import { GraphQLClient } from "graphql-request";
import CookieManager from "@/lib/cookie_manager";
import { ApiError, ApiResponse } from "@/models/shared/api.model";
import { getJWT } from "../shared_utils";
const refresh_token_key = process.env.NEXT_PUBLIC_REFRESH_TOKEN_KEY;
const token_key = process.env.NEXT_PUBLIC_ACCESS_TOKEN_KEY;
const baseURL =
  process.env.NEXT_PUBLIC_BASE_URL || "https://rickandmortyapi.com/graphql";
const graphqlEndpoint = `${baseURL}`;

// Create GraphQL client with dynamic headers
const createGraphQLClient = () => {
  return new GraphQLClient(graphqlEndpoint, {
    headers: {
      Authorization: getJWT(),
    },
  });
};

// GraphQL error handler
export async function handleGraphQLError(error: any) {
  // Check if it's a GraphQL error with authentication issues
  if (
    error.response?.status === 401 ||
    error.response?.errors?.some(
      (err: any) => err.extensions?.code === "UNAUTHENTICATED"
    )
  ) {
    const refreshToken = CookieManager.getCookie(refresh_token_key as string);

    if (refreshToken) {
      try {
        // Use your existing REST endpoint for token refresh
        const response = await fetch(`${baseURL}api/auth/token/refresh`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            token: refreshToken,
          }),
        });

        if (response.ok) {
          const data = await response.json();
          const newAccessToken = data.access_token;
          const newRefreshToken = data.refresh_token;

          CookieManager.setCookie(token_key as string, newAccessToken);
          CookieManager.setCookie(refresh_token_key as string, newRefreshToken);

          // Return a flag indicating token was refreshed
          return { tokenRefreshed: true };
        }
      } catch (refreshError) {
        console.error("GraphQL refresh token failed:", refreshError);
        // Handle refresh failure (redirect to login, etc.)
      }
    }
  }

  // Transform GraphQL error to match your ApiError interface
  const message =
    error.response?.errors?.[0]?.message ||
    error.message ||
    "An unknown GraphQL error occurred";
  const statusCode = error.response?.status;

  return Promise.reject({
    statusCode,
    message,
    stack: error.stack,
  } satisfies ApiError);
}

// GraphQL Client class similar to your HTTPClient
class GraphQLHTTPClient {
  private static async executeWithRetry<T>(
    operation: () => Promise<T>,
    maxRetries: number = 1
  ): Promise<ApiResponse<T>> {
    let attempt = 0;

    while (attempt <= maxRetries) {
      try {
        const client = createGraphQLClient();
        const data = await operation();

        return {
          data: data as T,
        };
      } catch (error) {
        const handledError = await handleGraphQLError(error);

        // If token was refreshed and this isn't the last attempt, retry
        if (handledError?.tokenRefreshed && attempt < maxRetries) {
          attempt++;
          continue;
        }

        // If no token refresh or max retries reached, throw the error
        throw handledError || error;
      }
    }

    throw new Error("Max retries exceeded");
  }

  static async query<T>(
    query: string,
    variables?: object
  ): Promise<ApiResponse<T>> {
    return this.executeWithRetry(async () => {
      const client = createGraphQLClient();
      return await client.request(query, variables);
    });
  }

  static async mutation<T>(
    mutation: string,
    variables?: object
  ): Promise<ApiResponse<T>> {
    return this.executeWithRetry(async () => {
      const client = createGraphQLClient();
      return await client.request(mutation, variables);
    });
  }

  static async subscription<T>(
    subscription: string,
    variables?: object
  ): Promise<ApiResponse<T>> {
    // For subscriptions, you might want to use a WebSocket client
    // This is a placeholder for basic subscription support
    return this.executeWithRetry(async () => {
      const client = createGraphQLClient();
      return await client.request(subscription, variables);
    });
  }
}

export default GraphQLHTTPClient;
