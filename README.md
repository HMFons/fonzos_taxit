# fonzos_taxit

Belgian salary calculator that shows gross salary flowing through social security
(NSSO/RSZ) and the federal tax brackets to tax and net pay, as a Sankey chart.

**Live:** https://hmfons.github.io/fonzos_taxit/

## Files

- `index.html`: the page, styles and logic
- `translations.js`: English, Dutch, French and German text
- `year-data.js`: tax brackets and reference salaries per income year
- `tax.js`: the tax calculation
- `test/`: tests of the calculation and the translations

## Test and publish

```powershell
npm test
```

A push to `main` runs the tests and publishes the site only when they pass
(`.github/workflows/pages.yml`).

## Run

The page loads its scripts as modules, so it must be served over HTTP:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Then open http://localhost:8000.

## Visitor statistics

The page can count visits with [GoatCounter](https://www.goatcounter.com), which
uses no cookies. The site code is `GOATCOUNTER_CODE` in `index.html`. Set it to
your own code if you host a copy, or leave it empty to turn statistics off.

Besides page views, it counts these events: the language (`lang-en`, `lang-nl`,
`lang-fr`, `lang-de`), `compare-add`, `export` and `import`. Salaries and other
settings are never sent. Visits from localhost are not counted.
