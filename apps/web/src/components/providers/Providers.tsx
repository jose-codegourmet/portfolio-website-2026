"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ThemeProvider, useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { type AppStore, makeStore } from "@/store";
import { useAppSelector } from "@/store/hooks";
import { LenisProvider } from "./LenisProvider";

function ThemeSync() {
  const mode = useAppSelector((s) => s.theme.mode);
  const { setTheme } = useTheme();

  useEffect(() => {
    setTheme(mode);
  }, [mode, setTheme]);

  return null;
}

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
      },
    },
  });
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [store] = useState<AppStore>(makeStore);
  const [queryClient] = useState<QueryClient>(makeQueryClient);

  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          storageKey="jab-theme"
          disableTransitionOnChange={false}
        >
          <ThemeSync />
          <LenisProvider>{children}</LenisProvider>
        </ThemeProvider>
        {process.env.NODE_ENV === "development" && <ReactQueryDevtools initialIsOpen={false} />}
      </QueryClientProvider>
    </Provider>
  );
}
