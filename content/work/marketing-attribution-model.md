---
title: "Marketing Attribution Model V2"
date: "2023-04-20"
tags: ["Looker", "SQL", "Analytics"]
excerpt: "Redesigned the multi-touch attribution logic moving from last-click to a position-based model. Unlocked $2M in wasted ad spend visibility."
category: "Optimization"
---

## Background

The marketing team was using a last-click attribution model, which heavily over-credited bottom-funnel channels (branded search, retargeting) while under-crediting top-funnel awareness channels (display, social).

## The Position-Based Model

I implemented a position-based (U-shaped) attribution model:

- **First touch**: 40% credit (awareness)
- **Last touch**: 40% credit (conversion)
- **Middle touches**: 20% split evenly (consideration)

## Implementation

### SQL Logic

```sql
WITH touchpoints AS (
  SELECT 
    conversion_id,
    channel,
    touchpoint_time,
    ROW_NUMBER() OVER (PARTITION BY conversion_id ORDER BY touchpoint_time) as touch_order,
    COUNT(*) OVER (PARTITION BY conversion_id) as total_touches
  FROM marketing_touchpoints
)
SELECT 
  channel,
  SUM(CASE
    WHEN touch_order = 1 THEN revenue * 0.4
    WHEN touch_order = total_touches THEN revenue * 0.4
    ELSE revenue * 0.2 / NULLIF(total_touches - 2, 0)
  END) as attributed_revenue
FROM touchpoints
JOIN conversions USING (conversion_id)
GROUP BY channel;
```

### Looker Dashboard

Built a comprehensive Looker dashboard showing:
- Channel performance comparison (last-click vs position-based)
- Time-to-conversion analysis
- Channel interaction paths (Sankey diagram)
- Budget allocation recommendations

## Impact

- Identified **$2M in wasted ad spend** on over-credited channels
- Reallocated budget leading to **15% increase** in ROAS
- Marketing team gained confidence in top-funnel investment decisions
