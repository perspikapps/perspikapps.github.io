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

## Branches

- Work goes to `develop`: open pull requests against it, never against `main`.
- `main` is what the live site serves. Release `develop` to it with the **Release Prod** workflow, which bumps the version, tags it and redeploys the site.
- Lovable commits straight to `main`. The next release merges those commits back into `develop`.
