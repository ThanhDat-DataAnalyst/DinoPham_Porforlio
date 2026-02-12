---
title: "Pandas vs. Polars: A Performance Benchmark"
date: "2023-09-28"
tags: ["Python", "Data Processing"]
excerpt: "I processed 10GB of CSV files to see if the Rust-based Polars library actually lives up to the hype. Spoiler: it does."
readTime: "8 min read"
---

## The Setup

For this benchmark, I used a 10GB CSV dataset of simulated e-commerce transactions with 150 million rows. The tests were run on an M2 MacBook Pro with 16GB RAM.

## Read Performance

```python
# Pandas: 45 seconds
import pandas as pd
df = pd.read_csv("large_data.csv")

# Polars: 4.2 seconds (10.7x faster)
import polars as pl
df = pl.read_csv("large_data.csv")
```

## GroupBy Aggregation

```python
# Pandas: 12 seconds 
df.groupby("category")["amount"].sum()

# Polars: 0.8 seconds (15x faster)
df.group_by("category").agg(pl.col("amount").sum())
```

## Key Takeaways

1. **Polars is significantly faster** for most operations
2. **Memory usage** is much lower due to Apache Arrow backing
3. **API is different** — Polars uses a lazy evaluation model
4. **Pandas is still king** for ecosystem compatibility and documentation
5. **Use Polars** when performance matters and you're willing to learn a new API

## When to Switch

- Processing files > 1GB regularly
- ETL pipelines that need to be fast
- When you're already comfortable with the concept of lazy evaluation
