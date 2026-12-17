import { HeadContent, Outlet, createRootRoute } from "@tanstack/react-router";

import { RecruiterModeProvider } from "@/lib/recruiter-mode";

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  return (
    <RecruiterModeProvider>
      <HeadContent />
      <Outlet />
    </RecruiterModeProvider>
  );
}
