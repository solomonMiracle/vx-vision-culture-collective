import { createFileRoute, redirect } from "@tanstack/react-router";

// The Manchester 2026 programme has been retired; printed pass codes keep resolving.
export const Route = createFileRoute("/programme")({
  staticData: { sitemap: false },
  beforeLoad: () => { throw redirect({ to: "/highlights", statusCode: 301 }); },
});
