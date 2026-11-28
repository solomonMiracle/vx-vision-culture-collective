import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/program")({
  staticData: { sitemap: false },
  beforeLoad: () => { throw redirect({ to: "/programme", statusCode: 301 }); },
});