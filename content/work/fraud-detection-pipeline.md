---
title: "Real-time Fraud Detection Pipeline"
date: "2023-06-15"
tags: ["dbt", "Snowflake", "Python"]
excerpt: "Engineered a low-latency streaming pipeline processing 50k events/sec. Reduced false positives by 40% using dbt materializations and custom Python models."
image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBwNZjoeWxNT8g3Mk9ugCuKdZdco9kCFZEyn7UBYvJGJvi4eEHoeRaJt447EABF0_r8VeIo2chTHiBQrhk-h1Bcjwf7BDhRqV4fAFDjjNQ4A4SoQcP-2I5PNAp4AUeESVcfl1fmV7qGbmJAKR6Lc_WypMEiEezDuCassOT75Ae66KIw_JSlJe7b3BmpY4z35Lqz0DeabH4A7xDkF-VoCCeijWdbJSg1Guc-OuUynowG0EzA_-fHa_nuftcezMCZacgVfAkvkuUTq-0"
category: "Case Study"
---

## The Challenge

Our fintech client was experiencing a 30% false positive rate in their fraud detection system, leading to legitimate transactions being blocked and customer frustration.

## My Approach

### 1. Data Pipeline Architecture

I designed a streaming pipeline using:
- **Kafka** for real-time event ingestion (50k events/sec)
- **Snowflake Snowpipe** for near-real-time loading
- **dbt** for feature engineering and model materialization
- **Python** for custom ML scoring models

### 2. Feature Engineering with dbt

Created incremental dbt models that computed rolling window features:
- Transaction velocity (count per hour/day)
- Geographic anomaly scores
- Device fingerprint clustering
- Historical spending pattern deviations

### 3. Model Integration

Integrated a gradient boosting model trained on historical fraud data, deployed as a Snowflake UDF for in-warehouse scoring.

## Results

- **40% reduction** in false positives
- **50k events/sec** sustained throughput
- **< 2 second** end-to-end latency
- **$1.2M** estimated annual savings from reduced manual review

## Tech Stack

| Tool | Purpose |
|------|---------|
| Kafka | Event streaming |
| Snowflake | Data warehouse |
| dbt | Data transformation |
| Python | ML model training |
| Airflow | Orchestration |
