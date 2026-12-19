# Missed-Call Revenue Calculator

[![Calculator tests](https://github.com/nivey1997-hash/missed-call-revenue-calculator/actions/workflows/ci.yml/badge.svg)](https://github.com/nivey1997-hash/missed-call-revenue-calculator/actions/workflows/ci.yml)

Estimate how much revenue a service business might recover by following up on missed calls. [Try the live calculator](https://nivey1997-hash.github.io/missed-call-revenue-calculator/).

## Run locally

Clone or download this repository and open [index.html](index.html) in a browser. No installs, API keys, or backend are required. The inputs are used only in the browser.

## How it works

```text
expected jobs = missed calls × follow-up recovery rate × close rate
estimated monthly revenue = expected jobs × average job value
```

For example, 40 missed calls, 25% recovery, a 35% close rate, and $350 per job gives 3.5 expected jobs and $1,225 in estimated monthly revenue. The estimate is gross revenue, not profit, and not a report of actual bookings.

## Checks

Run `node --test calculator.test.mjs` with Node.js 20+ to check the default calculation, input-driven recalculation, blank and negative values, and rate caps. The tests execute the script in the published HTML with a minimal DOM stub.

Built by [Nathen Ivey](https://github.com/nivey1997-hash) at [LeadFlow AI](https://leadflow-ai.org/).
