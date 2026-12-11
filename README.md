# KQube Learning Lab

Interactive SQL learning, practice, business case study, and interview preparation platform powered by **SQLite 3 WASM (`sql.js`)**.

## Features
- **Login & Sign Up Gate** with Username/Full Name and Email **or** Phone Number (either one required), saving sign-up records to Excel (`signups.xlsx`).
- **Comprehensive SQL Curriculum (Levels 1–5):**
  1. Beginner (Database fundamentals, `CREATE`, `INSERT`, `SELECT`, `WHERE`, `LIKE`, `ORDER BY`, `UPDATE`, `ALTER`)
  2. Intermediate (Aggregates, `GROUP BY`, `HAVING`, String & Date functions, ETL, Joins)
  3. Advanced (Subqueries, Correlated Subqueries, CTEs, `CASE`, `COALESCE`, `UNION`)
  4. Expert (Window Functions, Recursive CTEs, Optimization & `EXPLAIN QUERY PLAN`, Normalization)
  5. Interview Preparation (Core patterns, edge-case traps, and runnable Q&As)
- **Live SQL Playground & Auto-Evaluated Practice:** 9 domain databases, 48 graded questions, 8 multi-task business challenges, timed self-assessments, and Chart.js progress analytics.

## Run Locally (With Server-Side `signups.xlsx` Sync)
```bash
python server.py
```
Then open `http://localhost:8765/`.

## Host Live on GitHub Pages (Static Mode)
When hosted statically on GitHub Pages, sign-ups automatically save in the browser and download as `signups.xlsx` via SheetJS.
1. Push this repository to GitHub (`main` branch).
2. Open your repository **Settings → Pages**.
3. Set **Source** to **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.
