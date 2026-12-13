// Tax and reference data of the Sankey page, per income year (inkomstenjaar).

// Tax brackets on the annual salary. "upTo" is the top of the bracket.
// The 0% bracket is the exempt amount (belastingvrije som, basisbedrag).
// Key = income year (inkomstenjaar). Aanslagjaar = income year + 1.
// Values: [exempt, 25% up to, 30% up to (null = no 30% bracket), 40% up to, 45% up to]
// Above the 45% limit, the rate is 50%.
// Limits 2016-2025 taken from fiwe.be/belastingen/belastingschijven.
// Limits and basic exempt amounts of all years checked against FPS Finance:
// 2016-2022: indexation notices, https://www.minfin.fgov.be/myminfin-web/pages/public/fisconet/document/bb4788d7-0919-4499-ab0f-f2baf33adea3
// 2023-2024: https://fin.belgium.be/nl/bedragen-voorgaande-jaren
// 2025-2026: https://fin.belgium.be/nl/particulieren/belastingaangifte/inkomsten/belastingtarieven
// A year button is made automatically for each row.
export const YEAR_DATA = {
  2016: [ 7130, 10860, 12470, 20780, 38080],
  2017: [ 7270, 11070, 12720, 21190, 38830],
  2018: [ 7430, 12990,  null, 22290, 39660],
  2019: [ 8860, 13250,  null, 23390, 40480],
  2020: [ 8990, 13440,  null, 23720, 41060],
  2021: [ 9050, 13540,  null, 23900, 41360],
  2022: [ 9270, 13870,  null, 24480, 42370],
  2023: [10160, 15200,  null, 26830, 46440],
  2024: [10570, 15820,  null, 27920, 48320],
  2025: [10910, 16320,  null, 28800, 49840],
  2026: [11550, 16720,  null, 29510, 51070]
};
// Higher exempt amount for low incomes (income years 2016-2018), from the same notices.
// Values: [higher exempt amount, taxable income limit]. Above the limit, each extra
// euro of income takes one euro off, down to the basic amount (art. 131 CIR 92).
export const LOW_INCOME_EXEMPT = {
  2016: [7420, 26510],
  2017: [7570, 27030],
  2018: [7730, 45750]
};
export const DEFAULT_YEAR = Object.keys(YEAR_DATA).at(-1);  // the latest year

// RSZ (social security contribution of the employee), % of the gross salary.
// The tax brackets apply to the salary after RSZ. Change it in "Advanced options".
export const RSZ_DEFAULT = 13.07;

// Reference salaries: gross MONTHLY amounts, as published. The page uses 12 × this value.
// null = no published value. The script then estimates it with INFLATION (see below).
// min:       GGMMI on 1 January (WSI Minimum Wage Database; 2026: nettocalc.com, from 1 Nov 2025)
// avg:       Statbel, average gross monthly wage, full-time employees (October)
// top10:     Statbel, the lowest wage of the 10% best-paid full-time employees
// topJob:    Statbel, average wage of the best-paid occupation (directors of large companies)
export const SALARY_REFS = {
  2016: { min: 1501.82, avg: 3489, top10: null, topJob: null },
  2017: { min: 1531.93, avg: 3558, top10: null, topJob: null },
  2018: { min: 1562.59, avg: 3627, top10: null, topJob: null },
  2019: { min: 1593.81, avg: 3758, top10: 5886, topJob: 10465 },
  2020: { min: 1593.81, avg: 3832, top10: 5991, topJob: 10717 },
  2021: { min: 1625.72, avg: 3886, top10: 5922, topJob: 10788 },
  2022: { min: 1691.40, avg: 4076, top10: 6305, topJob: 11772 },
  2023: { min: 1954.99, avg: null, top10: null, topJob: null },
  2024: { min: 1994.18, avg: null, top10: null, topJob: null },
  2025: { min: 2070.48, avg: null, top10: null, topJob: null },
  2026: { min: 2112.09, avg: null, top10: null, topJob: null }
};

// Belgian inflation (CPI, annual average, %), used to estimate missing values.
// 2016-2025: Statbel CPI, rounded to 0.1 (hoeveelinflatie.nl).
// 2026: year not finished. Year-on-year inflation of November 2026 (Statbel, 5.09%).
export const INFLATION = {
  2016: 2.0, 2017: 2.1, 2018: 2.1, 2019: 1.5, 2020: 0.7,
  2021: 2.5, 2022: 9.6, 2023: 4.1, 2024: 3.2, 2025: 2.5, 2026: 5.09
};
