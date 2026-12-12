<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep original institutional content in src/content/institute.ts and use its confirmed facts across pages; pending facts must remain explicitly unconfirmed.
- Keep the home campus video as one autoplaying, muted, control-free component with CDN-hosted screen-appropriate sources loaded near the viewport: a compact card stacked above the campus photo inside the About section on desktop, and the full-width band between sections on phones; this preserves the affiliation rail and avoids delaying the initial page.
- Share site navigation and footer through the root layout, and give every institute section a dedicated TanStack route for working direct links.
- Keep website palette tokens in src/styles.css and reuse the existing editorial hero styling throughout the institute pages.
- Admission enquiries are user-initiated email drafts, not saved submissions; never display a successful submission without a connected service.
- Application calls to action link to the admission page's application-form anchor and preserve any selected course so visitors arrive at the correct enquiry form.
- Portal dialogs and their overlays must stack above the fixed affiliation rail so gallery photos and controls remain unobstructed.

- Light theme is the default; dark is optional via the circle toggle at the top of the affiliation rail (stored in localStorage as "uiti-theme"). Both palettes are defined centrally in src/styles.css (:root light, .dark dark); keep surface, text, accent, photo-text and logo-background roles separate so institute CSS and portal controls remain readable in both themes.
- Site text switches English/Hindi via LangProvider (src/lib/i18n.tsx): data uses bi(Bi), fixed UI strings use tr("English") looked up in src/content/hindi.ts; add a Hindi entry for every new visible string. Choice stored in localStorage "uiti-lang".
- Cache silk wave geometry on resize and animate continuously through scrolling without reducing strand counts; this keeps the background fluid with less per-frame work.
