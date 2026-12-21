# Workforce planning | Interactive service operations model

[Open the interactive model](index.html)

## Objective
Build a seven-day staffing plan around task demand for a generic dispatch/service operation. Identify uncovered assignments and evaluate the budget impact of closing gaps.

[Default simulated shift dataset](weekly-staffing-plan.csv)

## Default assumptions

- Three shifts per day (21 shifts per week).
- Eight paid hours per assignment; seven productive hours.
- Four tasks per productive hour, or 28 tasks per assignment.
- Base labor rate: $27/hour; illustrative premium multiplier: 1.5.
- Required staff = forecast tasks ÷ tasks per assignment, rounded up.
- Coverage = sum of covered required assignments ÷ sum of required assignments, not total scheduled staff ÷ total required staff. Surplus on one shift cannot cancel a shortfall on another.
- Estimated gap closure cost = remaining uncovered assignments × 8 paid hours × rate × premium multiplier.

Change demand, productivity, base staffing and premium coverage to test alternatives. Use the gaps filter to prioritize shifts. The "fill gaps" action adds hypothetical premium assignments; it does not create a real employee schedule.

## Management use

Confirm demand and availability, assess skill and role requirements, reallocate eligible capacity, and then approve incremental coverage. Monitor actual demand, service quality and budget weekly.

The model does not determine employee availability, break coverage, legal overtime, individual work schedules or payroll compliance. All inputs and outputs are fictional.
