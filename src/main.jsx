import { metadata } from "./seo";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import { router } from "./Routes/Routes/Routes";
import { ToastContainer } from "react-toastify";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AuthProvider from "./AuthProvider/AuthProvider";


function updateHead({ matches, errors }) {
  const path = errors ? "/404" : matches.at(-1)?.route.path;
  const meta = metadata(path?.startsWith("/") ? path : "/" + path);
  document.title = meta.title;
  for (const name of ["description", "robots"]) {
    document.querySelector(`meta[name="${name}"]`).content = meta[name];
  }
  const link = document.querySelector('link[rel="canonical"]');
  if (meta.canonical) {
    const canonical = link ?? document.createElement("link");
    canonical.rel = "canonical";
    canonical.href = meta.canonical;
    if (!link) document.head.append(canonical);
  } else {
    link?.remove();
  }
}

updateHead(router.state);
router.subscribe(updateHead);

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <RouterProvider router={router} />
        <ToastContainer />
      </AuthProvider>
    </QueryClientProvider>
  </StrictMode>
);
