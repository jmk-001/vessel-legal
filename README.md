# Vessel legal

This repository hosts Vessel’s public privacy-policy and support pages.

The site is intentionally framework-free. GitHub Pages publishes the contents
of `docs/` using the included GitHub Actions workflow.

## Public pages

- Privacy Policy: `https://jmk-001.github.io/vessel-legal/`
- Support: `https://jmk-001.github.io/vessel-legal/contact/`

## Local preview

Run the following from the repository root:

```sh
python3 -m http.server 8080 --directory docs
```

Then open `http://localhost:8080`.

## Updating the policy

Keep the six policies in `docs/index.html` aligned with the bundled policies in
Vessel's `assets/legal` directory. Use `?lang=en`, `?lang=ko`, `?lang=es`,
`?lang=ja`, `?lang=zh-Hans`, or `?lang=zh-Hant` to link to a language. The
previous policy remains available at `previous-policy.html` for earlier versions.
Commit and push changes to `main`;
the workflow publishes the update after GitHub Pages has been enabled once in
the repository settings.
