import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider, createMemoryHistory, createRouter } from "@tanstack/react-router";

import { routeTree } from "./routeTree.gen";
import "./styles.css";

// Na prévia do claude.ai o endereço da página não é "/", então usamos histórico em memória.
const history =
  import.meta.env.VITE_ARTIFACT === "1" ? createMemoryHistory({ initialEntries: ["/"] }) : undefined;

const router = createRouter({ routeTree, history, scrollRestoration: true });

// Ao trocar de página (sem âncora), começa do topo — sem a rolagem suave do CSS.
router.subscribe("onResolved", ({ pathChanged, toLocation }) => {
  if (pathChanged && !toLocation.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
