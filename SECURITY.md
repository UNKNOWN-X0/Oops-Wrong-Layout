# Security policy

Oops/Wrong Layout is a static site: two HTML pages, their scripts, styles and bundled fonts, served by GitHub Pages. There is no server code, no account and no database. Both conversions run in the browser.

What matters most here is **privacy of the text**. People paste messages, passwords typed in the wrong layout and other private text, so any way for that text to leave the browser, be stored, or end up in a URL is a vulnerability, not a bug. Only three display settings (`mode`, `paper`, `lang`) are kept in local storage, and the Layout Fix address carries only the two chosen layout names.

## Supported versions

Only the live site and the `main` branch are supported. Fixes go to the live site; old versions are not patched. An installed copy (the offline app) picks up a fix on its next visit online.

## How the code is checked

- **No outside requests:** the Checks workflow fails if any page, stylesheet or script refers to another site, so the pages load only their own files, fonts included.
- **Tests:** the engine and site tests run on every push and pull request, including a check that the offline cache lists exactly the files the pages use.
- **Secrets:** secret scanning and push protection are on.
- **Merging:** `main` is protected. Changes go in only through a pull request with the Checks workflow passing; force pushes and deleting `main` are blocked.

## Reporting a vulnerability

Report it privately through [GitHub's private vulnerability reporting](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/security/advisories/new) (Security tab → Report a vulnerability). Please do not open a public issue. Say which page, which browser, what could leave the browser or be stored, and the steps to reproduce, using made-up text.

You can expect a first reply within a week. Once a fix is live, the advisory is published with credit to you unless you prefer otherwise.
