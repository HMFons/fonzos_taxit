# fonzos_taxit

Belgian salary calculator that shows gross salary flowing through social security
(NSSO/RSZ) and the federal tax brackets to tax and net pay, as a Sankey chart.

## Files

- `index.html`: the page, styles and logic
- `translations.js`: English, Dutch, French and German text
- `year-data.js`: tax brackets and reference salaries per income year

## Run

The page loads its scripts as modules, so it must be served over HTTP:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Then open http://localhost:8000.
