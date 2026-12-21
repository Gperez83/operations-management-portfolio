# Demo data dictionary

All records are fictional monthly observations for three hypothetical service venues, June–November 2026. Each row is one venue and month.

| Column | Definition |
|---|---|
| month | Calendar month (YYYY-MM) |
| location | Fictional venue |
| revenue | Gross operating revenue in USD |
| labor_cost | Wages, overtime and employer labor costs in USD |
| other_cost | Other operating costs in USD (not including labor) |
| service_orders | Completed service transactions |
| on_time_orders | Completed orders meeting the local service-time standard |
| surveys | Count of returned customer surveys |
| positive_surveys | Count of surveys rated positively |
| required_hours | Planned staffing hours required to meet service levels |
| staffed_hours | Planned staffing hours actually covered (capped at required hours) |
| incidents | Recorded service or safety exceptions requiring follow-up |

## KPIs

- Revenue = sum of revenue.
- Labor cost ratio = sum of labor cost / sum of revenue. Target ≤ 30%.
- Operating profit = sum of revenue − sum of labor cost − sum of other cost (illustrative, before taxes and non-operating items).
- Operating margin = operating profit / revenue. Target ≥ 18%.
- On-time service = sum of on-time orders / sum of completed orders. Target ≥ 95%.
- Customer satisfaction = sum of positive surveys / sum of surveys. Target ≥ 90%.
- Staffing coverage = sum of covered required hours / sum of required hours. Target ≥ 95%.
- Incidents = sum of recorded exceptions; review all incidents. This is a count, not a safety-rate measure.

All percentages are weighted ratios calculated from total numerators and denominators, not averages of location percentages. Targets are illustrative management choices for this fictional business. They are not industry benchmarks.
