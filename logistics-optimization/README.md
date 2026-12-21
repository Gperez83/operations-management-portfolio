# Logistics optimization | Dispatch capacity and exception handling

**Simulated dispatch scenario.** A service team must complete 48 work orders in three geographic zones. Each order requires one vehicle stop; each available route can realistically support six stops per shift under the assumed conditions.

| Zone | Work orders | Initially assigned routes | Capacity | Uncovered stops |
|---|---:|---:|---:|---:|
| North | 18 | 2 | 12 | 6 |
| Central | 12 | 3 | 18 | 0 |
| South | 18 | 3 | 18 | 0 |
| Total | 48 | 8 | 48 | 6 |

## Decision
One Central route has capacity for six more stops than its zone needs. If vehicle availability, route geography, driver hours, travel times, job windows and qualifications allow, reassign that route to North before the schedule is locked.

| Zone | Proposed routes | Capacity | Uncovered stops |
|---|---:|---:|---:|
| North | 3 | 18 | 0 |
| Central | 2 | 12 | 0 |
| South | 3 | 18 | 0 |

The model illustrates a reduction from six uncovered stops to zero with no additional routes. This is a capacity scenario, not a validated route optimization or actual employer result.

## Operating procedure
1. Validate demand, time windows, vehicle readiness and resource eligibility.
2. Assign by zone and service commitments, checking route feasibility before release.
3. Monitor dispatch exceptions and assign an owner for each delay.
4. Update customers when commitments change; escalate high-risk issues promptly.
5. Conduct an end-of-shift review of planned versus completed stops.

## Measures
Track on-time completion, stops per route, route utilization, exception aging and customer escalations. Review any labor, travel and service tradeoffs before adopting the plan.
