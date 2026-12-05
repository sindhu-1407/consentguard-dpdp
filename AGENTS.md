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

## Project rules

- The app is frontend-only: no database, no sign-in, no server functions. Why: it must run immediately as a live demo.
- Audit logic lives in `src/lib/consent/` (`engine.ts` rules, `text.ts` all English/Kannada/Hindi copy, `presets.ts`, `gemini.ts`); UI in `src/components/consent/`. Why: the rule engine stays testable without React.
- The rule engine alone decides scores, risk levels and section statuses; Gemini only rewrites wording (summary, section explanations, erasure draft) and any failure returns `null` so the rule result is shown. Why: results must be reproducible and the demo must never show an error.
- The Gemini call is made from the browser with the visitor's own key from localStorage (`GEMINI_KEY_STORAGE`), not through a server or the Lovable gateway. Why: explicit user requirement.
- Every user-facing audit string is an `L3` (`en`/`kn`/`hi`) in `text.ts`; never hard-code result copy in components. Why: the language toggle must switch everything.
- Score weights sit in `W` in `engine.ts`; `src/test/consent-engine.test.ts` pins the reference demo scores, so re-run it after any rule or weight change.
- Read Aloud text is built in `src/lib/consent/speech.ts` (script, sanitizer, chunking, voice choice; pure and tested) and played by `src/hooks/use-read-aloud.ts`. Pause cancels and Resume re-speaks the current chunk. Why: browser `pause()` is unreliable on Android, and callbacks are guarded by a session counter so a cancelled phrase never advances the report.
- Section `s8c` (Section 8(9) contact) is display-only and has no entry in `W`. Why: the missing contact is already scored under `s12`, and the pinned demo scores must not move.
