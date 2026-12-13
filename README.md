# CyberEd Course Search

This page lists open-enrollment online engineering courses from programs accredited by the Canadian Engineering Accreditation Board (CEAB) or ABET (and other Washington Accord programs), each rated against engineering examination syllabi so someone filling gaps in their education can see which courses may cover a technical exam.

## Build

Install dependencies and build the static page:

```bash
npm ci
npm run build
```

The build writes one self-contained file, `dist/index.html`, with the script and the embedded course data inlined. That file is what GitHub Actions publishes. On every push to `main`, `.github/workflows/pages.yml` builds the site and deploys it with `actions/configure-pages`, `actions/upload-pages-artifact`, and `actions/deploy-pages`. In the repository settings, Pages must use **Source: GitHub Actions**.

The live page is [https://edwindoetzel.github.io/CyberEd_Course_Search/](https://edwindoetzel.github.io/CyberEd_Course_Search/).

## Embed

```html
<iframe
  src="https://edwindoetzel.github.io/CyberEd_Course_Search/"
  title="Open-enrollment online engineering course search"
  style="width: 100%; min-width: 360px; height: 900px; border: 0;"
></iframe>
```

## Licence

The code in this repository is released under the MIT licence; see [LICENSE](LICENSE). Course descriptions are quoted from the schools' official catalogs and remain copyright of their institutions. Ratings, and the rules in [RULES.md](RULES.md), are for information only and are not an official assessment.
