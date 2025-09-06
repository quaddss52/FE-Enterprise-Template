import { ComponentType, PropsWithChildren } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        retry: false,
      },
      mutations: {
        retry: false,
      },
    },
  });
}

let browserQueryClient: QueryClient | undefined = undefined;

function getQueryClient() {
  if (typeof window === "undefined") {
    return makeQueryClient();
  } else {
    if (!browserQueryClient) browserQueryClient = makeQueryClient();
    return browserQueryClient;
  }
}

const QueryClientWrapper = ({ children }: PropsWithChildren) => {
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

const withProviders =
  (...providers: ComponentType<PropsWithChildren>[]) =>
  (Component: ComponentType<PropsWithChildren>) => {
    return providers.reduceRight((PrevComponent, Provider) => {
      function WrappedComponent(props: PropsWithChildren) {
        return (
          <Provider>
            <PrevComponent {...props} />
          </Provider>
        );
      }
      WrappedComponent.displayName = `With${
        Provider.displayName || Provider.name
      }`;
      return WrappedComponent;
    }, Component);
  };
const OuterProviders = withProviders(QueryClientWrapper)(
  ({ children }) => children
);
export default OuterProviders;
