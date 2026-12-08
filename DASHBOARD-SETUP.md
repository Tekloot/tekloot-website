# TekLoot analytics dashboard setup

This website sends consented GA4 events. Once GA4 has real data:

1. Open Looker Studio and create a report using the Google Analytics connector.
2. Select the TekLoot GA4 property.
3. Add scorecards for Users, Sessions, Views and Engagement rate.
4. Add a time-series chart for Sessions by date.
5. Add a table for Session source / medium and campaign.
6. Add a landing-page table with Views and Engagement rate.
7. Add event tables/scorecards filtered to `guide_view`, `product_view` and `affiliate_click`.
8. Add a date range control and compare-period control.

GA4 events are only collected after analytics consent. The dashboard will remain empty or sparse until visitors opt in and the property receives traffic. Use retailer affiliate dashboards for confirmed orders, revenue and commission; do not treat outbound clicks as sales.

Suggested UTM naming:
- `utm_source=instagram`, `tiktok`, or `reddit`
- `utm_medium=social`
- `utm_campaign=launch_2026` (replace with your actual campaign)
- Keep naming lowercase and consistent.
