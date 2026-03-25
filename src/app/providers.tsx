import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BannerInitializer } from "@/init/BannerInitializer";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false },
  },
});

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <BannerInitializer />
        <TooltipProvider delayDuration={50}> {children}</TooltipProvider>

        <Toaster richColors position="top-right" />
      </QueryClientProvider>
    </HelmetProvider>
  );
}
