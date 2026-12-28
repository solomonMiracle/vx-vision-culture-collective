<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Presentation rules

- Present homepage category images above their editorial captions and reuse shared pillar images on detail pages; this keeps engineering subjects inspectable rather than hidden beneath text overlays.

- Show the VX meaning words beneath the header logo in the same Vision, Experience, Expectation, Expression order and colour roles as the footer's MeaningLine.

- Use the shared SectionHeading and editorial-card styles for content sections and repeated cards so the numbered, outlined presentation stays consistent across VX pages.
- Keep pillar imagery in the shared pillar data so the homepage and each pillar page show the same subject specific gallery image.
- Keep next edition details, destinations, partner opportunities and contributor dispatches in the shared platform data read by the homepage, partner page, Insights and assistant; an unannounced date or city must never differ between them.

## Search discovery

- Ground the public conference assistant in shared local website data and a reviewed document programme, and adapt Gateway Responses events into UIMessage text parts without saved history; this prevents invented details and keeps model credentials server side.
- Keep /programme, /program and /agenda as permanent redirects to /highlights; printed pass codes must keep resolving after an event is retired.
- Fetch Insights headlines server side from the named publisher feeds and show only the title, date and link to the publisher; this keeps the page current without copying articles or inventing news.
- Use the shared social link list for visible links and Organization sameAs so attendee navigation and search identity remain aligned.

- Keep team biographies in the shared team data and render named members at dedicated profile URLs so crawlers can read their VX affiliation without clicking a dialog.
- Use explicit sitemap decisions on every route and the router-derived sitemap helper, adding public dynamic destinations from the same local content sources.
- Put self-referencing canonical URLs and page-specific metadata on leaf routes only to prevent duplicated or inherited page identity.
- Keep the website disclaimer on a dedicated public leaf route linked from the footer; describe only the privacy and tracking behaviour actually used by the site.

- Keep event gallery photographs and the curated homepage selection in shared highlights data so captions and image references stay aligned.
- Keep the fixed Manchester reflection collection in a shared local module with standalone article routes; move an expanding editorial archive into stored content so server imports stay bounded.
