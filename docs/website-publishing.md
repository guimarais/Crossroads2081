# Live website publishing

The live Crossroads 2081 website is **https://guimarais.github.io/crossroads2081/**.

## Publishing preference

**Creator instruction, 6 December 2026: always deploy website changes to the live website.** A website task includes publishing the finished changes and verifying the live result unless the creator explicitly requests local-only or draft work. A project commit, a push to `develop`, or a localhost preview does not complete publication.

## Source and destination

- Project source: `guimarais/Crossroads2081`, currently on `develop`.
- Static website source: `research/site-preview/` in this project. No compilation is required.
- Hosting repository: `guimarais/guimarais.github.io`, branch `master`.
- Hosting subdirectory: `crossroads2081/`.
- Existing publishing checkout: `/tmp/crossroads-site-publish-20261205` if still available; otherwise clone the hosting repository into a fresh temporary directory.

## Publish an update

1. Check and update a clean hosting checkout with a fast-forward pull of `origin/master`. Preserve unrelated portfolio content and files maintained only in the hosting repository.
2. Copy the changed website files from `research/site-preview/` to `crossroads2081/`, retaining their relative paths. Include new pages, scripts, stylesheets and required assets. Do not delete unrelated files.
3. Check local links and any changed interactive logic. Commit and push the source project and the hosting repository as appropriate.
4. Wait for GitHub Pages publication. Fetch the changed public pages with a fresh query parameter and verify their expected content; confirm that new pages and required assets respond successfully.
5. Report the live URL and any remaining verification limit. Open or reload the live page when browser access is available.

Keep unpublished research notes and unrelated project files out of the hosting directory. Do not replace the live site with a new hosting service merely because its tools are available.
