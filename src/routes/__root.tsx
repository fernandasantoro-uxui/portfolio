import { HeadContent, Outlet, createRootRoute } from "@tanstack/react-router";

import { LanguageProvider } from "@/lib/i18n";
import { RecruiterModeProvider } from "@/lib/recruiter-mode";

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  return (
    <LanguageProvider>
      <RecruiterModeProvider>
        <HeadContent />
        <Outlet />
      </RecruiterModeProvider>
    </LanguageProvider>
  );
}
