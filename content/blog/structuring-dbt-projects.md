---
title: "Structuring dbt Projects for Scale"
date: "2023-10-10"
tags: ["dbt", "Data Modeling"]
excerpt: "Moving beyond the starter project structure. How to organize models into staging, intermediate, and marts layers effectively."
readTime: "12 min read"
image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDptxocfLNFitPjebZkeQ-kIn-DT9TDXOdPozPNcJwSLQcuK0X2Q8_Pz12ES76V96s-Kv5IVQ-aR_5L37xJWNrMgxWG1l3H578MrQ3dciwnWnhTi7th3UgEzUyQg92GVNQFTXipsPqqw9cSJ4gqgdDhwXW9s1ziiRmR2LBrQC7TaojnwC_Nuny0LEAJmWuuU-GA6g2f8f-vxVydiP2p-jzAJ45y2TOR9C1sa5YoAp_EbJfi15P8Fr54c4x2rJk4mgEmt_QmCc3wBTE"
---

## Why Structure Matters

When your dbt project grows beyond 50 models, you start feeling the pain of a flat structure. Models become hard to find, dependencies get tangled, and onboarding new team members takes forever.

## The Three-Layer Architecture

### 1. Staging Layer (`models/staging/`)

- One model per source table
- Light transformations: renaming, type casting, basic filtering
- Naming convention: `stg_{source}__{table}`

### 2. Intermediate Layer (`models/intermediate/`)

- Business logic and complex joins
- Reusable building blocks
- Naming convention: `int_{domain}__{description}`

### 3. Marts Layer (`models/marts/`)

- Final consumption models
- Optimized for BI tools and analysts
- Naming convention: `fct_` (facts) and `dim_` (dimensions)

## Best Practices

1. **Never reference sources directly in marts** — always go through staging
2. **Use YAML schema files** at every layer for documentation
3. **Test everything** — not null, unique, accepted values, relationships
4. **Use tags and selectors** for efficient CI/CD builds

## Example Project Structure

```
models/
  staging/
    stripe/
      stg_stripe__payments.sql
      stg_stripe__customers.sql
      _stripe__sources.yml
    shopify/
      stg_shopify__orders.sql
      _shopify__sources.yml
  intermediate/
    finance/
      int_finance__payment_classified.sql
  marts/
    finance/
      fct_revenue.sql
      dim_customers.sql
      _finance__models.yml
```
