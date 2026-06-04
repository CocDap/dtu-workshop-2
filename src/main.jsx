import React from "react";
import ReactDOM from "react-dom/client";

import {
  QueryClient,
  QueryClientProvider
} from "@tanstack/react-query";

import { WagmiProvider } from "wagmi";

import { Toaster } from "react-hot-toast";

import { config } from "./config/wagmi";

import "./styles/global.css";

import App from "./App";

const queryClient = new QueryClient();

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <App />

        <Toaster position="top-right" />
      </QueryClientProvider>
    </WagmiProvider>
  </React.StrictMode>
);