const CURRICULUM = [
  // ==================== LEVEL 1: BEGINNER ====================
  {
    id: "day1-m1",
    module: "Day 1: SQL Fundamentals, CREATE, INSERT & SELECT",
    sourceType: "PPTX Course Material",
    sourceFile: "Data _Analysis_Day1.pptx",
    slides: "Slides 1–12",
    title: "Data, Relational Databases, Keys & SQL Workflow",
    level: 1,
    levelName: "Beginner",
    topicTag: "Database Fundamentals",
    intro: "Start from zero: learn what data is, how relational databases organize tables with Primary and Foreign Keys, and how analysts turn raw facts into business decisions using SQL.",
    definition: {
      formal: "SQL (Structured Query Language) is the standard declarative language used to define, manipulate, and query data stored in a Relational Database Management System (RDBMS), where data is organized into linked tables of rows and columns.",
      simple: "Think of a relational database as a smart digital filing cabinet made of linked spreadsheets. SQL is simply the plain-English-like language you use to ask that cabinet questions like 'How many customers live in Kanpur?' or 'Which product sold the most?'",
      whyItMatters: "Almost every company stores its customers, orders, payments, and user logs in relational databases (MySQL, PostgreSQL, SQL Server, SQLite). Excel slows down or crashes past a million rows; SQL handles millions of rows in milliseconds and guarantees data stays consistent.",
      whenUsed: "Used every day by Data Analysts, Business Analysts, Backend Engineers, Product Managers, and Data Scientists whenever data needs to be stored reliably, cleaned, or analyzed for reports and dashboards."
    },
    detailedSections: [
      {
        heading: "1. The 4-Step Data Analysis Workflow (Question → Query → Result → Insight)",
        analogy: "Think of visiting a doctor: you start with a Question ('Why do I have a fever?'), run a Test/Query (blood test), read the Result (lab numbers), and act on the Insight (take the right medicine). Data analysis works the exact same way.",
        explanation: "Raw data alone—like a list of order IDs, product prices, and dates—doesn't create value until you ask a question. In our shop_db example: Question = 'Which city has the most customers?' → Query = count customers per city → Result = Kanpur (2), Lucknow (1), Delhi (1), Mumbai (1) → Insight = Kanpur is our largest market, so local delivery offers will perform best there.",
        keyTerms: [
          { term: "Data", desc: "Recorded facts such as names, order amounts, prices, and timestamps (e.g., Order 1001, Laptop, 55000, 2024-05-01)." },
          { term: "Insight", desc: "A practical business decision derived from reading query results, not just raw numbers." }
        ]
      },
      {
        heading: "2. Databases, Tables, Rows & Columns",
        analogy: "A Database (shop_db) is an entire Excel workbook; each Table (customers, products, orders) is one worksheet tab; each Column is a field header (name, city); and each Row is one individual record (e.g., Asha Verma).",
        explanation: "Unlike spreadsheets where someone might accidentally type 'abc' into a Price column, database tables enforce strict column types and relationships so every row follows the exact same structure.",
        keyTerms: [
          { term: "Database", desc: "An organized container holding related tables (e.g., shop_db)." },
          { term: "Row (Record / Tuple)", desc: "One horizontal entry representing a single entity, like one customer or one order." },
          { term: "Column (Field / Attribute)", desc: "One vertical category storing one type of fact across all rows, like city or price." }
        ]
      },
      {
        heading: "3. Primary Keys, Foreign Keys & Bridge Tables",
        analogy: "Your National ID or Student Roll Number is a Primary Key—nobody else has yours, and it can never be blank. When a library slip writes down your Roll Number to record which book you borrowed, that Roll Number on the slip is a Foreign Key.",
        explanation: "A Primary Key (PK) uniquely identifies each row in its own table and cannot be NULL or duplicated. A Foreign Key (FK) is a column in a child table that points to a PK in a parent table. When two tables have a many-to-many relationship (one order has many products, and one product appears in many orders), we add a Bridge Table (order_items) containing two Foreign Keys (order_id and product_id).",
        keyTerms: [
          { term: "Primary Key (PK)", desc: "Unique, non-NULL row identifier inside its own table (e.g., customers.customer_id)." },
          { term: "Foreign Key (FK)", desc: "Column referencing a parent table's PK to enforce referential integrity (e.g., orders.customer_id)." },
          { term: "Bridge / Junction Table", desc: "An intermediate table like order_items that breaks a many-to-many link into two clean 1-to-many links." }
        ]
      },
      {
        heading: "4. Database Server vs Client Tool (Engine vs Interface)",
        analogy: "The Database Server (MySQL Server or SQLite WASM) is the kitchen that actually cooks the food. The Client Tool (MySQL Workbench, pgAdmin, or this KQube Learning Lab editor) is the menu and waiter that sends your order and displays the plate.",
        explanation: "SQL is declarative: you describe WHAT result you want, not HOW to loop through disk files. The same core SQL syntax works across MySQL, PostgreSQL, SQL Server, Oracle, and SQLite."
      }
    ],
    definitions: [
      { term: "RDBMS", desc: "Relational Database Management System (MySQL, PostgreSQL, SQLite, SQL Server) that stores data in linked tables." },
      { term: "Primary Key (PK)", desc: "Uniquely identifies each row; cannot repeat or be NULL (e.g., customers.customer_id)." },
      { term: "Foreign Key (FK)", desc: "Links a child table row to a valid parent table PK (e.g., orders.customer_id)." },
      { term: "Bridge Table", desc: "Resolves many-to-many relationships using two foreign keys (e.g., order_items)." },
      { term: "Declarative Language", desc: "You specify what data you want, and the database engine figures out the fastest way to fetch it." }
    ],
    syntax: "-- Return a friendly literal label\nSELECT 'Hello SQL' AS message;\n\n-- Check engine version in SQLite (live here) vs MySQL:\nSELECT sqlite_version() AS sqlite_ver;\n-- MySQL equivalent: SELECT VERSION();",
    syntaxExplanation: "SQL keywords (SELECT, AS) are case-insensitive, though UPPERCASE is standard best practice for readability. Always terminate each SQL statement with a semicolon (;).",
    syntaxBreakdown: [
      { part: "SELECT 'Hello SQL'", meaning: "Tells the engine to return a single text value 'Hello SQL'." },
      { part: "AS message", meaning: "Names the output column header 'message' instead of showing the raw expression." },
      { part: ";", meaning: "Semicolon marks the end of the SQL statement." }
    ],
    examples: [
      {
        title: "Example 1: Your First SQL Query (Slide 12)",
        sql: "SELECT 'Hello SQL' AS message;",
        sqliteSql: "SELECT 'Hello SQL' AS message;",
        sampleInputNote: "No table needed—tests database connectivity.",
        stepByStep: "1. Engine parses SELECT literal. 2. Applies alias 'message'. 3. Returns a 1-row, 1-column result grid.",
        note: "Returns 1 row with column 'message' = 'Hello SQL'."
      },
      {
        title: "Example 2: Inspecting Customers & Their Cities",
        sql: "SELECT customer_id, name, city\nFROM customers;",
        sqliteSql: "SELECT customer_id, name, city\nFROM customers;",
        sampleInputNote: "Reads from shop_db.customers (5 rows).",
        stepByStep: "1. FROM customers locates the customers table. 2. SELECT picks only customer_id, name, and city columns. 3. Displays all 5 customer rows.",
        note: "Notice Kanpur appears twice (Asha Verma and Imran Khan)."
      }
    ],
    executionExample: "SELECT customer_id, name, city FROM customers;",
    expectedOutput: {
      columns: ["customer_id", "name", "city"],
      rows: [[1, "Asha Verma", "Kanpur"], [2, "Rahul Singh", "Lucknow"], [3, "Meera Joshi", "Delhi"], [4, "Imran Khan", "Kanpur"], [5, "Priya Nair", "Mumbai"]]
    },
    mistakesComparison: [
      {
        mistake: "Forgetting the semicolon (;) between two statements",
        wrongSql: "SELECT 'Hello' AS a\nSELECT * FROM customers;",
        fixedSql: "SELECT 'Hello' AS a;\nSELECT * FROM customers;",
        why: "Without a semicolon, the SQL parser treats both lines as one invalid sentence and throws a syntax error."
      },
      {
        mistake: "Using double quotes for text literals instead of single quotes",
        wrongSql: "SELECT * FROM customers WHERE city = \"Kanpur\";",
        fixedSql: "SELECT * FROM customers WHERE city = 'Kanpur';",
        why: "In standard SQL (and PostgreSQL/Oracle), double quotes are for identifiers (column/table names), while single quotes are for text strings."
      }
    ],
    commonMistakes: [
      "Forgetting the semicolon (;) at the end of statements.",
      "Confusing Primary Key (unique ID in its own table) with Foreign Key (reference to a parent table).",
      "Assuming SQL is case-sensitive for keywords—it isn't, though string values inside single quotes ('Kanpur' vs 'kanpur') often are!"
    ],
    takeaways: [
      "Always follow Question → Query → Result → Insight so every SQL query answers a real decision.",
      "Every table should have a Primary Key; every parent-child relationship uses a Foreign Key.",
      "Many-to-many relationships (Orders ↔ Products) require a bridge table like order_items."
    ],
    confusedConcepts: [
      { pair: "Database vs Table", difference: "A Database (shop_db) is the whole container; a Table (customers) is one grid of rows and columns inside it." },
      { pair: "Primary Key vs Foreign Key", difference: "PK uniquely identifies rows in its own table (never NULL/duplicate); FK points to a parent table's PK (can repeat and can be NULL if optional)." }
    ],
    realWorld: "E-commerce sites, banks, hospitals, and SaaS apps store operational transactions in relational tables so millions of records can be queried accurately in milliseconds.",
    interviewQuestions: [
      {
        q: "What is the difference between a Primary Key and a Foreign Key?",
        a: "A Primary Key uniquely identifies every row in its own table and cannot be NULL or duplicated. A Foreign Key references a Primary Key in another table to enforce parent-child referential integrity.",
        sql: "SELECT o.order_id, c.name FROM orders o JOIN customers c ON o.customer_id = c.customer_id;"
      },
      {
        q: "Why does an e-commerce schema need a bridge table like order_items?",
        a: "Because orders and products have a many-to-many relationship: one order can include multiple products, and one product can appear in multiple orders. order_items stores one line item per (order_id, product_id) pair along with quantity.",
        sql: "SELECT * FROM order_items WHERE order_id = 1001;"
      }
    ],
    relatedQuestionIds: ["q1", "q2", "q3"]
  },

  {
    id: "day1-m2",
    module: "Day 1: SQL Fundamentals, CREATE, INSERT & SELECT",
    sourceType: "PPTX Course Material",
    sourceFile: "Data _Analysis_Day1.pptx",
    slides: "Slides 13–28",
    title: "DDL & Data Insertion: CREATE TABLE, Data Types, Constraints & INSERT INTO",
    level: 1,
    levelName: "Beginner",
    topicTag: "CREATE & INSERT",
    intro: "Learn how to design tables from scratch, pick the right data types (INT, DECIMAL, VARCHAR, DATE), protect data quality with constraints, and insert rows cleanly in parent-before-child order.",
    definition: {
      formal: "DDL (Data Definition Language) commands such as CREATE DATABASE and CREATE TABLE define database structure and constraints, while the DML (Data Manipulation Language) command INSERT INTO adds new rows into a table.",
      simple: "Before you can put books on a shelf, you have to build the shelf and label what fits where. CREATE TABLE builds the empty shelf with rules (e.g., 'Prices must be numbers'), and INSERT INTO places the actual records onto that shelf.",
      whyItMatters: "Choosing wrong data types (like storing prices as text or dates as '15-01-2024' strings) breaks sorting, math, and date filters later. Constraints catch bad data at the door before it corrupts reports.",
      whenUsed: "Used by backend/data engineers when setting up schemas, and by analysts when creating staging tables or loading CSV datasets."
    },
    detailedSections: [
      {
        heading: "1. The 7-Step Parent-Before-Child Loading Order",
        analogy: "You cannot enroll a student into a course that hasn't been created yet, and you cannot record an order for a customer who doesn't exist yet. Always build the parents before the children!",
        explanation: "Follow this sequence: (1) CREATE DATABASE shop_db; (2) USE shop_db; (3) CREATE parent tables with no Foreign Keys (customers, products); (4) CREATE child tables (orders, then order_items); (5) INSERT into parents; (6) INSERT into children; (7) Verify with SELECT *. When dropping tables, go in reverse order (drop children before parents).",
        keyTerms: [
          { term: "Parent Table", desc: "A table referenced by another table's Foreign Key (e.g., customers, products)." },
          { term: "Child Table", desc: "A table holding a Foreign Key pointing to a parent (e.g., orders, order_items)." }
        ]
      },
      {
        heading: "2. Core SQL Data Types",
        analogy: "Just like a kitchen uses separate jars for liquids, spices, and grains, SQL uses specialized data types so numbers add accurately and dates sort chronologically.",
        explanation: "INT stores whole numbers (customer_id, quantity). DECIMAL(10,2) stores exact currency up to 10 total digits with 2 decimals (never use FLOAT for money because binary rounding creates penny errors!). VARCHAR(n) stores variable-length text up to n characters. DATE stores calendar dates strictly in ISO 'YYYY-MM-DD' format.",
        keyTerms: [
          { term: "DECIMAL(10,2)", desc: "Exact base-10 decimal up to 99,999,999.99—ideal for prices and financial balances." },
          { term: "ISO Date ('YYYY-MM-DD')", desc: "Standard SQL date format so alphabetical order matches chronological order." }
        ]
      },
      {
        heading: "3. Constraints & Understanding NULL",
        analogy: "Constraints are bouncers at a club door: NOT NULL says 'No blank names allowed!', PRIMARY KEY says 'No duplicate IDs!', and FOREIGN KEY says 'Show me a valid customer_id in the customers table!'",
        explanation: "NULL means 'missing or unknown'—it is NOT zero (0) and NOT an empty string (''). For example, Meera Joshi has email = NULL because she didn't share one. Always write NULL without quotes (writing 'NULL' stores the literal word 'NULL'!).",
        keyTerms: [
          { term: "NOT NULL", desc: "Prevents a column from storing missing/NULL values." },
          { term: "NULL", desc: "Special marker meaning unknown or absent data—written without quotes." }
        ]
      }
    ],
    definitions: [
      { term: "DDL (Data Definition Language)", desc: "Commands that define or change table structures: CREATE, ALTER, DROP, TRUNCATE." },
      { term: "DML (Data Manipulation Language)", desc: "Commands that insert or modify row data: INSERT, UPDATE, DELETE." },
      { term: "DECIMAL(p, s)", desc: "Exact numeric type with p total digits and s digits after the decimal point." },
      { term: "UNIQUE / CHECK / DEFAULT", desc: "Additional constraints ensuring no duplicates (UNIQUE), valid value ranges (CHECK), or fallback values (DEFAULT)." }
    ],
    syntax: "-- Create Parent Table\nCREATE TABLE customers (\n    customer_id INT PRIMARY KEY,\n    name VARCHAR(100) NOT NULL,\n    email VARCHAR(100),\n    city VARCHAR(50),\n    signup_date DATE\n);\n\n-- Multi-Row INSERT\nINSERT INTO customers (customer_id, name, email, city, signup_date)\nVALUES\n(1, 'Asha Verma', 'asha@example.com', 'Kanpur', '2024-01-15'),\n(3, 'Meera Joshi', NULL, 'Delhi', '2024-03-05');",
    syntaxExplanation: "Each column definition has a name, data type, and optional constraint, separated by commas—never put a comma after the very last column before ). In INSERT INTO, the order and count of VALUES must match the column list.",
    syntaxBreakdown: [
      { part: "INT PRIMARY KEY", meaning: "Makes customer_id a whole number that must be unique and non-NULL." },
      { part: "VARCHAR(100) NOT NULL", meaning: "Requires a text name up to 100 characters; empty NULLs are rejected." },
      { part: "NULL (unquoted)", meaning: "Explicitly records a missing email for Meera Joshi." }
    ],
    examples: [
      {
        title: "Example 1: Child Table with Foreign Key (Slide 17)",
        sql: "CREATE TABLE orders (\n    order_id INT PRIMARY KEY,\n    customer_id INT,\n    order_date DATE,\n    status VARCHAR(20),\n    FOREIGN KEY (customer_id) REFERENCES customers(customer_id)\n);",
        sqliteSql: "SELECT * FROM orders;",
        sampleInputNote: "orders references customers(customer_id), so customers must already exist.",
        stepByStep: "1. Defines order_id as PK. 2. Links customer_id to customers(customer_id). 3. Any insert with an unknown customer_id (e.g., 99) is rejected.",
        note: "In SQLite, PRAGMA foreign_keys = ON enables FK enforcement (already enabled in KQube Learning Lab!)."
      },
      {
        title: "Example 2: Inspecting the Pre-Loaded students Table (Slide 34)",
        sql: "SELECT * FROM students;",
        sqliteSql: "SELECT * FROM students;",
        sampleInputNote: "Pre-populated in shop_db with 5 students.",
        stepByStep: "1. Reads all 5 student rows inserted during database setup.",
        note: "Columns: student_id, student_name, course, marks."
      }
    ],
    executionExample: "SELECT * FROM products;",
    expectedOutput: {
      columns: ["product_id", "product_name", "category", "price"],
      rows: [[101, "Laptop", "Electronics", 55000], [102, "Headphones", "Electronics", 2500], [103, "Notebook", "Stationery", 60], [104, "Pen Pack", "Stationery", 120], [105, "Backpack", "Accessories", 1800]]
    },
    mistakesComparison: [
      {
        mistake: "Trailing comma before closing parenthesis in CREATE TABLE",
        wrongSql: "CREATE TABLE test (\n  id INT PRIMARY KEY,\n  name VARCHAR(50),\n);",
        fixedSql: "CREATE TABLE test (\n  id INT PRIMARY KEY,\n  name VARCHAR(50)\n);",
        why: "SQL forbids a comma after the final column/constraint definition."
      },
      {
        mistake: "Using non-ISO date format DD-MM-YYYY",
        wrongSql: "INSERT INTO orders VALUES (1007, 1, '15-01-2024', 'Shipped');",
        fixedSql: "INSERT INTO orders VALUES (1007, 1, '2024-01-15', 'Shipped');",
        why: "SQL DATE expects 'YYYY-MM-DD'; DD-MM-YYYY fails in MySQL or sorts incorrectly as plain text."
      }
    ],
    commonMistakes: [
      "Forgetting USE shop_db; in MySQL before creating tables ('No database selected' error).",
      "Inserting rows into child table (orders) before the parent row exists in customers.",
      "Writing 'NULL' in quotes—that stores the 4-letter text word 'NULL' instead of an actual missing value."
    ],
    takeaways: [
      "Always create and populate parent tables before child tables; drop in reverse order.",
      "Use DECIMAL for money, DATE ('YYYY-MM-DD') for dates, INT for whole counts/IDs, and VARCHAR for text.",
      "NULL is not 0 and not '' (empty string)—it represents unknown/missing data."
    ],
    confusedConcepts: [
      { pair: "NULL vs 0 vs ''", difference: "0 is a known number; '' is a known zero-length string; NULL means the value is unknown or missing." },
      { pair: "DECIMAL vs FLOAT", difference: "DECIMAL stores exact base-10 decimals (use for money); FLOAT uses binary approximation and can introduce tiny rounding errors." }
    ],
    realWorld: "Data engineers design normalized schemas with strict constraints so invalid orders, negative quantities, or missing customer links never corrupt downstream financial dashboards.",
    interviewQuestions: [
      {
        q: "What happens if you try to INSERT an order for customer_id = 99 when customer 99 is not in customers?",
        a: "The database rejects the INSERT with a Foreign Key constraint failure, preserving referential integrity. You must insert customer 99 first or use a valid existing customer_id.",
        sql: "SELECT customer_id FROM customers;"
      },
      {
        q: "Why should prices use DECIMAL(10,2) rather than FLOAT?",
        a: "FLOAT stores binary floating-point approximations (e.g., 0.1 + 0.2 = 0.30000000000000004), whereas DECIMAL stores exact base-10 digits required for billing and accounting.",
        sql: "SELECT product_name, price FROM products;"
      }
    ],
    relatedQuestionIds: ["q1", "q2", "q4"]
  },

  {
    id: "day1-m3",
    module: "Day 1: SQL Fundamentals, CREATE, INSERT & SELECT",
    sourceType: "PPTX Course Material",
    sourceFile: "Data _Analysis_Day1.pptx",
    slides: "Slides 29–42",
    title: "Querying Basics: SELECT, FROM, Column Aliases (AS) & DISTINCT",
    level: 1,
    levelName: "Beginner",
    topicTag: "SELECT & DISTINCT",
    intro: "Master the bread-and-butter reading query: picking exact columns, renaming headers cleanly with AS, removing duplicates with DISTINCT, and understanding how the SQL engine actually reads your query.",
    definition: {
      formal: "SELECT specifies the expressions or columns to project in the output, FROM identifies the source table(s), AS assigns temporary column aliases, and DISTINCT eliminates duplicate rows from the final result set.",
      simple: "Imagine looking at a huge product catalog. SELECT chooses which columns you want to read, AS puts nicer labels on the column headers, and DISTINCT hides repeats so you see each unique value only once.",
      whyItMatters: "90% of analyst work is reading data safely without modifying it. Selecting only the columns you need makes queries faster, and DISTINCT prevents double-counting lists of cities, categories, or statuses.",
      whenUsed: "Every time you explore a new table, build a dropdown list of unique categories, or format clean column names for a CSV export or BI dashboard."
    },
    detailedSections: [
      {
        heading: "1. SELECT * vs Explicit Column Lists",
        analogy: "SELECT * is like asking a warehouse to ship EVERY item in an aisle just so you can check two prices. Naming explicit columns picks only what you need.",
        explanation: "Use SELECT * when exploring a small table for the first time. In real dashboards and production queries, explicitly list columns (e.g., SELECT name, city) so queries stay fast, readable, and resilient if new columns are added later.",
        keyTerms: [
          { term: "Projection", desc: "Choosing specific columns in the SELECT clause." },
          { term: "Wildcard (*)", desc: "Shorthand meaning 'every column in the table'." }
        ]
      },
      {
        heading: "2. Renaming Headers with Column Aliases (AS)",
        analogy: "Think of AS like putting a temporary sticky-note label on a folder for a presentation—the original folder label inside the cabinet does not change.",
        explanation: "AS renames a column only in the query output (e.g., product_name AS item, price AS cost). Prefer snake_case aliases like customer_name without spaces; if you must use spaces, wrap in double quotes (\"Customer Name\").",
        keyTerms: [
          { term: "Column Alias", desc: "A temporary output column heading created with AS." }
        ]
      },
      {
        heading: "3. Removing Duplicates with DISTINCT & Logical Execution Order",
        analogy: "If 500 students come from 4 cities, SELECT city prints a 500-line list with repeats, while SELECT DISTINCT city prints a neat 4-line list of unique cities.",
        explanation: "DISTINCT applies across ALL selected columns combined and never deletes rows from the stored table. Logical Read Order: Even though you write SELECT first, the engine runs: 1. FROM (locate table) → 2. SELECT (pick columns) → 3. DISTINCT (deduplicate rows).",
        keyTerms: [
          { term: "DISTINCT", desc: "Keyword placed immediately after SELECT to return only unique row combinations." }
        ]
      }
    ],
    definitions: [
      { term: "SELECT *", desc: "Returns every column from the specified table." },
      { term: "AS (Alias)", desc: "Renames an output column or table temporarily for that query." },
      { term: "DISTINCT", desc: "Removes duplicate rows from the output result set (does not modify the stored table)." }
    ],
    syntax: "SELECT DISTINCT column1 AS friendly_name, column2\nFROM table_name;",
    syntaxExplanation: "DISTINCT must appear right after SELECT (before any column names) and applies to the entire combination of columns in the SELECT list.",
    syntaxBreakdown: [
      { part: "SELECT DISTINCT", meaning: "Projects columns and removes duplicate output rows." },
      { part: "column1 AS friendly_name", meaning: "Outputs column1 under the heading friendly_name." },
      { part: "FROM table_name", meaning: "Specifies which table to read from." }
    ],
    examples: [
      {
        title: "Example 1: Column Aliases on products (Slide 30 / Q1)",
        sql: "SELECT product_name AS item, price AS cost\nFROM products;",
        sqliteSql: "SELECT product_name AS item, price AS cost\nFROM products;",
        sampleInputNote: "Input: products (5 rows: Laptop, Headphones, Notebook, Pen Pack, Backpack).",
        stepByStep: "1. FROM products loads the 5 rows. 2. SELECT extracts product_name and price. 3. AS renames headers to 'item' and 'cost'.",
        note: "Stored column names in products remain product_name and price."
      },
      {
        title: "Example 2: Unique Cities (Slide 31)",
        sql: "SELECT DISTINCT city\nFROM customers;",
        sqliteSql: "SELECT DISTINCT city\nFROM customers;",
        sampleInputNote: "Input: 5 customers (2 in Kanpur, 1 Lucknow, 1 Delhi, 1 Mumbai).",
        stepByStep: "1. FROM customers reads 5 rows. 2. SELECT extracts city. 3. DISTINCT collapses the two 'Kanpur' rows into one, returning 4 unique cities.",
        note: "Great for finding all active markets."
      }
    ],
    executionExample: "SELECT DISTINCT category FROM products;",
    expectedOutput: {
      columns: ["category"],
      rows: [["Electronics"], ["Stationery"], ["Accessories"]]
    },
    mistakesComparison: [
      {
        mistake: "Putting DISTINCT on a second column instead of right after SELECT",
        wrongSql: "SELECT category, DISTINCT product_name FROM products;",
        fixedSql: "SELECT DISTINCT category, product_name FROM products;",
        why: "DISTINCT is not a per-column function; it applies to the entire output row and must follow SELECT."
      },
      {
        mistake: "Using an unquoted alias with spaces",
        wrongSql: "SELECT name AS customer name FROM customers;",
        fixedSql: "SELECT name AS customer_name FROM customers;",
        why: "Spaces split the alias into an unexpected token; use underscores (customer_name) or double quotes."
      }
    ],
    commonMistakes: [
      "Thinking SELECT DISTINCT deletes duplicate rows from the database—it only deduplicates the returned view.",
      "Placing DISTINCT in the middle of the column list instead of immediately after SELECT."
    ],
    takeaways: [
      "Databases read FROM before SELECT, even though SELECT is written first.",
      "Use AS with snake_case names (like total_spent) for clean report columns.",
      "DISTINCT removes duplicate combinations across all selected columns."
    ],
    confusedConcepts: [
      { pair: "DISTINCT vs GROUP BY", difference: "Both can return unique values, but DISTINCT simply removes duplicate rows while GROUP BY buckets rows so you can compute aggregates (COUNT, SUM, AVG) per group." }
    ],
    realWorld: "Exploring new tables, building filter dropdowns (distinct cities, categories, order statuses), and formatting clean analytics exports.",
    interviewQuestions: [
      {
        q: "In what logical order does SQL evaluate SELECT DISTINCT city FROM customers?",
        a: "1. FROM customers (locate table), 2. SELECT city (project column), 3. DISTINCT (remove duplicates), 4. Return result grid.",
        sql: "SELECT DISTINCT city FROM customers;"
      },
      {
        q: "If you run SELECT DISTINCT city, name FROM customers, when is a row considered a duplicate?",
        a: "Only when BOTH city AND name match another row. DISTINCT evaluates the full tuple of all selected columns together.",
        sql: "SELECT DISTINCT city, name FROM customers;"
      }
    ],
    relatedQuestionIds: ["q1", "q2", "q3", "q4"]
  },

  {
    id: "day2-m1",
    module: "Day 2: Filtering, Sorting, UPDATE & ALTER",
    sourceType: "PPTX Course Material",
    sourceFile: "Data_Analysis_Day2.pptx",
    slides: "Slides 1–20",
    title: "Filtering Rows: WHERE, AND/OR/NOT, IN, BETWEEN, LIKE & IS NULL",
    level: 1,
    levelName: "Beginner",
    topicTag: "WHERE & Filtering",
    intro: "Zoom in on the exact rows you need: filter with comparison operators, avoid the #1 AND/OR precedence bug, match lists with IN, ranges with BETWEEN, text patterns with LIKE, and missing data with IS NULL.",
    definition: {
      formal: "The WHERE clause specifies boolean search predicates that filter individual rows before grouping or projection; only rows evaluating to TRUE are retained in the result.",
      simple: "WHERE is like a sieve or search filter on a shopping site (e.g., 'Electronics under ₹5,000'). Rows that match pass through; rows that don't match are hidden from the result (never deleted from the table).",
      whyItMatters: "Real tables have millions of rows. Filtering early with WHERE ensures your reports only include valid orders (excluding 'Cancelled'), recent dates, or specific customer segments—and makes queries dramatically faster.",
      whenUsed: "Nearly every analytical query uses WHERE to slice by date range, exclude cancelled/test records, find missing NULL data, or search text patterns."
    },
    detailedSections: [
      {
        heading: "1. Comparison Operators & Quotes",
        analogy: "WHERE works like an if-check run on every row one by one: 'Is this product's price > 1000? Yes → keep it. No → skip it.'",
        explanation: "Use = (single equals, NOT ==), <> or != (not equal), >, <, >=, <=. Numbers need no quotes (price > 1000); text and dates MUST use single quotes (city = 'Kanpur', order_date >= '2024-05-01').",
        keyTerms: [
          { term: "= vs <>", desc: "Single = tests equality; <> or != tests inequality." }
        ]
      },
      {
        heading: "2. Logical Operators (AND, OR, NOT) & Precedence Trap",
        analogy: "Just as multiplication runs before addition in math (2 + 3 × 4 = 14, not 20), SQL ALWAYS evaluates AND before OR unless you add parentheses!",
        explanation: "Without parentheses, WHERE city = 'Kanpur' OR city = 'Delhi' AND signup_date > '2024-03-01' is read as: city = 'Kanpur' OR (city = 'Delhi' AND signup_date > '2024-03-01'), which accidentally includes Asha Verma from Kanpur who signed up in January! Always wrap OR conditions in parentheses: WHERE (city = 'Kanpur' OR city = 'Delhi') AND signup_date > '2024-03-01'.",
        keyTerms: [
          { term: "Operator Precedence", desc: "NOT runs first, then AND, then OR. Use parentheses () whenever mixing AND and OR." }
        ]
      },
      {
        heading: "3. IN, BETWEEN & LIKE Pattern Matching",
        analogy: "IN is a checklist ('Is your city on this list?'); BETWEEN is a closed gate ('Between ₹100 and ₹3,000, gates included!'); LIKE is a wildcard search ('Starts with Lap...').",
        explanation: "WHERE city IN ('Kanpur', 'Delhi', 'Mumbai') is cleaner than chaining ORs. WHERE price BETWEEN 100 AND 3000 is INCLUSIVE on both ends (same as price >= 100 AND price <= 3000)—always put the smaller value first! LIKE searches partial text using % (zero or more characters) and _ (exactly one character): 'Lap%' matches 'Laptop', '%@example.com' matches example emails.",
        keyTerms: [
          { term: "BETWEEN a AND b", desc: "Inclusive range check (a <= col <= b). Smaller bound must come first." },
          { term: "LIKE ('%' and '_')", desc: "% matches any sequence of characters; _ matches any single character." }
        ]
      },
      {
        heading: "4. The NULL Trap: Always Use IS NULL / IS NOT NULL",
        analogy: "Imagine two sealed mystery boxes. Can you say Box A equals Box B? No—you don't know what's inside! That is why NULL = NULL is UNKNOWN, not TRUE.",
        explanation: "SQL uses three-valued logic: TRUE, FALSE, and UNKNOWN. Any comparison with NULL (= NULL, <> NULL) returns UNKNOWN, and WHERE drops UNKNOWN rows! To find Meera Joshi's missing email, you MUST write WHERE email IS NULL (or IS NOT NULL to find valid emails).",
        keyTerms: [
          { term: "IS NULL / IS NOT NULL", desc: "The only valid SQL operators for testing whether a value is missing." }
        ]
      }
    ],
    definitions: [
      { term: "WHERE Clause", desc: "Filters rows individually right after FROM, keeping only rows where the condition is TRUE." },
      { term: "Three-Valued Logic", desc: "SQL conditions evaluate to TRUE, FALSE, or UNKNOWN (caused by NULL)." },
      { term: "IN / NOT IN", desc: "Tests whether a value matches any item in a list or subquery." },
      { term: "LIKE Wildcards", desc: "% matches 0+ characters; _ matches exactly 1 character." }
    ],
    syntax: "SELECT product_name, price\nFROM products\nWHERE category IN ('Electronics', 'Accessories')\n  AND price BETWEEN 1000 AND 60000\n  AND product_name LIKE '%o%';",
    syntaxExplanation: "WHERE comes immediately after FROM and before GROUP BY or ORDER BY. Multiple conditions combine cleanly with AND, OR, parentheses, IN, BETWEEN, and LIKE.",
    syntaxBreakdown: [
      { part: "category IN (...)", meaning: "Matches rows whose category is either Electronics or Accessories." },
      { part: "price BETWEEN 1000 AND 60000", meaning: "Includes prices >= 1000 and <= 60000." },
      { part: "product_name LIKE '%o%'", meaning: "Matches any product name containing the letter 'o'." }
    ],
    examples: [
      {
        title: "Example 1: Parentheses Fix AND/OR Precedence (Slide 14)",
        sql: "SELECT customer_id, name, city, signup_date\nFROM customers\nWHERE (city = 'Kanpur' OR city = 'Delhi')\n  AND signup_date > '2024-03-01';",
        sqliteSql: "SELECT customer_id, name, city, signup_date\nFROM customers\nWHERE (city = 'Kanpur' OR city = 'Delhi')\n  AND signup_date > '2024-03-01';",
        sampleInputNote: "Kanpur has Asha (Jan 15) & Imran (Mar 20); Delhi has Meera (Mar 05).",
        stepByStep: "1. Parentheses evaluate (city = 'Kanpur' OR city = 'Delhi') → Asha, Meera, Imran. 2. AND signup_date > '2024-03-01' drops Asha, leaving Meera & Imran.",
        note: "Without brackets, Asha would wrongly appear!"
      },
      {
        title: "Example 2: Finding Missing Emails with IS NULL (Slide 19)",
        sql: "SELECT name, city\nFROM customers\nWHERE email IS NULL;",
        sqliteSql: "SELECT name, city\nFROM customers\nWHERE email IS NULL;",
        sampleInputNote: "Meera Joshi (customer_id 3) has NULL email.",
        stepByStep: "1. Checks every customer's email. 2. Only Meera Joshi passes IS NULL.",
        note: "Step 1 of every data-quality audit."
      }
    ],
    executionExample: "SELECT product_name, price FROM products WHERE price > 1000;",
    expectedOutput: {
      columns: ["product_name", "price"],
      rows: [["Laptop", 55000], ["Headphones", 2500], ["Backpack", 1800]]
    },
    mistakesComparison: [
      {
        mistake: "Testing NULL with = instead of IS NULL",
        wrongSql: "SELECT name FROM customers WHERE email = NULL;",
        fixedSql: "SELECT name FROM customers WHERE email IS NULL;",
        why: "= NULL evaluates to UNKNOWN for every row, returning 0 rows even when NULLs exist."
      },
      {
        mistake: "Reversing bounds in BETWEEN",
        wrongSql: "SELECT * FROM products WHERE price BETWEEN 3000 AND 100;",
        fixedSql: "SELECT * FROM products WHERE price BETWEEN 100 AND 3000;",
        why: "BETWEEN a AND b means >= a AND <= b; if a > b, no number can satisfy both."
      }
    ],
    commonMistakes: [
      "Writing == instead of single = for equality.",
      "Mixing AND and OR without parentheses.",
      "Using = NULL instead of IS NULL."
    ],
    takeaways: [
      "WHERE filters rows before aggregation and never modifies stored table data.",
      "Always wrap OR conditions in parentheses () when combined with AND.",
      "BETWEEN is inclusive on both endpoints; LIKE uses % and _ wildcards; NULL checks require IS NULL / IS NOT NULL."
    ],
    confusedConcepts: [
      { pair: "= vs IN", difference: "= compares against one single value; IN compares against a list of multiple values." },
      { pair: "= '' vs IS NULL", difference: "= '' finds empty text strings of length 0; IS NULL finds missing/unknown NULL values." }
    ],
    realWorld: "Filtering active non-cancelled orders, flagging customers missing contact info, slicing monthly financial periods, and searching product catalogs.",
    interviewQuestions: [
      {
        q: "Why does WHERE email <> 'asha@example.com' also hide rows where email IS NULL?",
        a: "Because NULL <> 'asha@example.com' evaluates to UNKNOWN, not TRUE! To keep NULL rows as well, write WHERE email <> 'asha@example.com' OR email IS NULL (or use COALESCE).",
        sql: "SELECT name, email FROM customers WHERE email <> 'asha@example.com' OR email IS NULL;"
      },
      {
        q: "Are endpoints included in SQL BETWEEN?",
        a: "Yes, BETWEEN 100 AND 3000 is inclusive on both sides (100 <= price <= 3000). Be careful with DATETIME columns: BETWEEN '2024-06-01' AND '2024-06-30' excludes June 30 afternoon timestamps unless you use < '2024-07-01'.",
        sql: "SELECT * FROM orders WHERE order_date BETWEEN '2024-06-01' AND '2024-06-30';"
      }
    ],
    relatedQuestionIds: ["q4", "q5", "q6", "q8"]
  },

  {
    id: "day2-m2",
    module: "Day 2: Filtering, Sorting, UPDATE & ALTER",
    sourceType: "PPTX Course Material",
    sourceFile: "Data_Analysis_Day2.pptx",
    slides: "Slides 21–45",
    title: "Sorting (ORDER BY), LIMIT, Safe UPDATE/DELETE & ALTER TABLE",
    level: 1,
    levelName: "Beginner",
    topicTag: "ORDER BY, UPDATE & ALTER",
    intro: "Sort results across multiple columns, restrict output size with LIMIT/OFFSET, modify row data safely without wiping entire tables, and evolve table structures with ALTER TABLE.",
    definition: {
      formal: "ORDER BY sorts output rows by one or more columns (ASC or DESC); LIMIT/OFFSET restricts returned rows; UPDATE/DELETE modify existing rows (DML); and ALTER TABLE modifies the table's schema definition (DDL).",
      simple: "ORDER BY arranges your report from best to worst or newest to oldest. LIMIT grabs just the 'Top 3'. UPDATE edits values inside existing rows (like changing one employee's salary), while ALTER TABLE changes the table's blueprint (like adding a new 'phone' column for everyone).",
      whyItMatters: "Without ORDER BY, databases make zero promises about row order. And knowing the Safe UPDATE/DELETE habit protects you from the most infamous database disaster: updating or deleting every row in production by forgetting WHERE.",
      whenUsed: "Used in Top-N leaderboards, pagination, salary/status updates, and schema migrations as business requirements grow."
    },
    detailedSections: [
      {
        heading: "1. Multi-Column Sorting (ORDER BY) & LIMIT / OFFSET",
        analogy: "Think of a school leaderboard: sort first by Grade (highest first), and if two students tie, break the tie alphabetically by Name.",
        explanation: "ASC (lowest to highest, A–Z, oldest to newest) is the default; DESC sorts highest to lowest. ORDER BY city ASC, name ASC sorts cities A–Z and breaks ties inside Kanpur so Asha Verma comes before Imran Khan. LIMIT N returns only the first N rows (ideal for Top-3 queries), and OFFSET M skips M rows for pagination.",
        keyTerms: [
          { term: "ASC / DESC", desc: "Ascending (default) vs Descending sort direction." },
          { term: "LIMIT / OFFSET", desc: "Restricts how many rows are returned (MySQL/PostgreSQL/SQLite; SQL Server uses TOP)." }
        ]
      },
      {
        heading: "2. The Safe UPDATE & DELETE Habit",
        analogy: "Before cutting a wire, an electrician tests it first. Before running UPDATE or DELETE, always run a SELECT with the exact same WHERE clause to inspect which rows will be touched!",
        explanation: "UPDATE employees SET salary = 35000 WHERE emp_id = 1; modifies one row. Leaving out WHERE overwrites EVERY row in the table! Safe 4-step habit: (1) SELECT * FROM table WHERE condition; (2) Verify exact rows; (3) Run UPDATE or DELETE with the same WHERE; (4) SELECT to confirm.",
        keyTerms: [
          { term: "Safe UPDATE Habit", desc: "Previewing target rows with SELECT + WHERE before executing UPDATE or DELETE." }
        ]
      },
      {
        heading: "3. UPDATE vs ALTER TABLE (Row Data vs Table Structure)",
        analogy: "UPDATE changes the numbers written inside an existing spreadsheet cell. ALTER TABLE inserts a brand-new column header or deletes an entire column.",
        explanation: "ALTER TABLE supports 4 operations: ADD COLUMN (existing rows get NULL for the new column), MODIFY COLUMN (MySQL: change type/size), RENAME COLUMN old TO new, and DROP COLUMN (permanently deletes the column and all its values!).",
        keyTerms: [
          { term: "ALTER TABLE", desc: "DDL command to add, rename, modify, or drop columns in an existing table." }
        ]
      }
    ],
    definitions: [
      { term: "ORDER BY", desc: "Final sorting clause; runs after SELECT so it CAN reference column aliases." },
      { term: "UPDATE", desc: "DML statement modifying values in existing rows matching WHERE." },
      { term: "DELETE", desc: "DML statement removing existing rows matching WHERE (omitting WHERE deletes all rows!)." },
      { term: "ALTER TABLE", desc: "DDL statement changing table schema (ADD, RENAME, MODIFY, DROP COLUMN)." }
    ],
    syntax: "-- Sorting & Top-N\nSELECT product_name, price\nFROM products\nORDER BY price DESC\nLIMIT 3;\n\n-- Safe UPDATE (always include WHERE!)\nUPDATE employees\nSET department = 'Finance', salary = 33000\nWHERE emp_id = 2;\n\n-- Schema Evolution\nALTER TABLE employees ADD COLUMN email VARCHAR(100);",
    syntaxExplanation: "Fixed clause order: SELECT → FROM → WHERE → ORDER BY → LIMIT. Placing ORDER BY before WHERE causes an immediate syntax error.",
    syntaxBreakdown: [
      { part: "ORDER BY price DESC", meaning: "Sorts products from most expensive to cheapest." },
      { part: "LIMIT 3", meaning: "Returns only the top 3 rows after sorting." },
      { part: "SET col1 = val1, col2 = val2", meaning: "Updates multiple columns in one statement separated by commas." }
    ],
    examples: [
      {
        title: "Example 1: Multi-Column Sort on customers (Slide 23)",
        sql: "SELECT customer_id, name, city\nFROM customers\nORDER BY city ASC, name ASC;",
        sqliteSql: "SELECT customer_id, name, city\nFROM customers\nORDER BY city ASC, name ASC;",
        sampleInputNote: "Kanpur has Asha Verma and Imran Khan.",
        stepByStep: "1. Sorts by city A–Z (Delhi, Kanpur, Kanpur, Lucknow, Mumbai). 2. Breaks Kanpur tie by name A–Z (Asha before Imran).",
        note: "Always specify explicit tie-breakers for deterministic reports."
      },
      {
        title: "Example 2: Top 3 Most Expensive Products",
        sql: "SELECT product_name, price\nFROM products\nORDER BY price DESC\nLIMIT 3;",
        sqliteSql: "SELECT product_name, price\nFROM products\nORDER BY price DESC\nLIMIT 3;",
        sampleInputNote: "5 products in shop_db.products.",
        stepByStep: "1. Sorts all 5 prices descending (55000, 2500, 1800, 120, 60). 2. LIMIT 3 keeps Laptop, Headphones, Backpack.",
        note: "If you omit ORDER BY, LIMIT 3 returns 3 arbitrary rows!"
      }
    ],
    executionExample: "SELECT product_name, price FROM products ORDER BY price DESC;",
    expectedOutput: {
      columns: ["product_name", "price"],
      rows: [["Laptop", 55000], ["Headphones", 2500], ["Backpack", 1800], ["Pen Pack", 120], ["Notebook", 60]]
    },
    mistakesComparison: [
      {
        mistake: "Running UPDATE without a WHERE clause",
        wrongSql: "UPDATE employees SET salary = 50000;",
        fixedSql: "UPDATE employees SET salary = 50000 WHERE emp_id = 4;",
        why: "Without WHERE, every single employee in the company gets overwritten with salary 50000!"
      },
      {
        mistake: "Putting ORDER BY before WHERE",
        wrongSql: "SELECT * FROM orders ORDER BY order_date DESC WHERE status = 'Delivered';",
        fixedSql: "SELECT * FROM orders WHERE status = 'Delivered' ORDER BY order_date DESC;",
        why: "SQL enforces strict clause order: SELECT → FROM → WHERE → ORDER BY → LIMIT."
      }
    ],
    commonMistakes: [
      "Running UPDATE or DELETE without testing the WHERE clause with SELECT first.",
      "Using LIMIT without ORDER BY—gives unpredictable rows.",
      "Confusing UPDATE (edits cell values) with ALTER TABLE (changes table columns)."
    ],
    takeaways: [
      "Clause order is fixed: SELECT → FROM → WHERE → ORDER BY → LIMIT.",
      "Never run UPDATE or DELETE without a verified WHERE clause (unless intentionally wiping a staging table).",
      "ALTER TABLE changes structure (DDL) and affects all rows; UPDATE changes data (DML) in matching rows."
    ],
    confusedConcepts: [
      { pair: "UPDATE vs ALTER TABLE", difference: "UPDATE modifies existing row data (uses WHERE); ALTER TABLE modifies table columns/structure (no WHERE)." },
      { pair: "DELETE vs DROP TABLE", difference: "DELETE removes rows (table remains); DROP TABLE destroys the table structure and all data." }
    ],
    realWorld: "Paginating search results, displaying Top-5 products, correcting customer cities, and adding new schema columns during feature releases.",
    interviewQuestions: [
      {
        q: "What is the difference between UPDATE and ALTER TABLE?",
        a: "UPDATE is a DML command that modifies data values inside existing rows matching a WHERE filter. ALTER TABLE is a DDL command that changes the table's schema (adding, renaming, modifying, or dropping columns).",
        sql: "SELECT emp_id, emp_name, salary FROM employees ORDER BY salary DESC;"
      },
      {
        q: "Can ORDER BY use a column alias created in SELECT?",
        a: "Yes! Because ORDER BY executes AFTER SELECT in SQL's logical query order, ORDER BY total_spent DESC is completely valid—unlike WHERE.",
        sql: "SELECT product_name, price * 1.18 AS price_with_gst FROM products ORDER BY price_with_gst DESC;"
      }
    ],
    relatedQuestionIds: ["q7", "q8", "q9"]
  },

  // ==================== LEVEL 2: INTERMEDIATE ====================
  {
    id: "day3-m1",
    module: "Day 3: Aggregation, String & Date Functions",
    sourceType: "PPTX Course Material",
    sourceFile: "Data_Analysis_Day3.pptx",
    slides: "Slides 1–18",
    title: "Aggregate Functions, GROUP BY, HAVING & Query Execution Order",
    level: 2,
    levelName: "Intermediate",
    topicTag: "Aggregations & GROUP BY",
    intro: "Turn hundreds of detail rows into executive KPIs using COUNT, SUM, AVG, MIN, and MAX, segment metrics by category or city with GROUP BY, filter summary groups with HAVING, and master the 6-step SQL execution order.",
    definition: {
      formal: "Aggregate functions compute a single summary value across a set of rows; GROUP BY partitions rows into groups sharing identical key values; and HAVING filters those aggregated groups after computation.",
      simple: "Instead of reading 10,000 individual receipts, you want one summary sheet: 'Total Sales = ₹5,00,000, Sales by City: Kanpur ₹2,00,000, Delhi ₹3,00,000, only showing cities above ₹1,00,000.' Aggregate functions calculate the totals, GROUP BY creates the city buckets, and HAVING filters the buckets.",
      whyItMatters: "Business dashboards are built on grouped metrics—revenue per month, orders per customer, average ticket size. Understanding GROUP BY and execution order prevents silent miscounts and syntax errors.",
      whenUsed: "Used in every KPI report, cohort summary, pivot table, and executive dashboard."
    },
    detailedSections: [
      {
        heading: "1. The 5 Core Aggregate Functions & The COUNT(*) vs COUNT(col) Rule",
        analogy: "Think of a class attendance sheet: COUNT(*) counts every student line on the roster even if their phone number is blank, while COUNT(phone) counts only students who actually wrote down a phone number.",
        explanation: "COUNT(*) counts ALL rows (including NULLs). COUNT(col), SUM(col), AVG(col), MIN(col), and MAX(col) automatically IGNORE NULLs! On shop_db.customers: COUNT(*) = 5, but COUNT(email) = 4 because Meera Joshi's email is NULL. Also note how outliers affect AVG: on products, AVG(price) = 11,896 only because Laptop (55,000) pulls up the 4 cheaper items.",
        keyTerms: [
          { term: "COUNT(*) vs COUNT(col)", desc: "COUNT(*) counts all rows; COUNT(col) skips NULL values in that column." },
          { term: "COUNT(DISTINCT col)", desc: "Counts only unique non-NULL values." }
        ]
      },
      {
        heading: "2. Segmenting Data with GROUP BY & The Golden Rule",
        analogy: "Imagine sorting a mixed pile of coins into separate jars by coin value (₹1 jar, ₹2 jar, ₹5 jar) before counting how many are in each jar.",
        explanation: "GROUP BY creates one summary row per unique group value. GOLDEN RULE: Every column in SELECT that is NOT inside an aggregate function (COUNT/SUM/AVG/MIN/MAX) MUST appear in GROUP BY! Writing SELECT category, product_name, AVG(price) FROM products GROUP BY category is invalid because a category has multiple product names.",
        keyTerms: [
          { term: "GROUP BY", desc: "Buckets rows with identical values so aggregates run once per bucket." }
        ]
      },
      {
        heading: "3. WHERE vs HAVING & The 6-Step Execution Order",
        analogy: "Think of a tournament: WHERE eliminates ineligible players BEFORE the match begins (faster!), while HAVING eliminates teams AFTER their group scores are added up.",
        explanation: "SQL evaluates clauses in a strict 6-step pipeline: 1. FROM → 2. WHERE (filters raw rows) → 3. GROUP BY (forms buckets) → 4. HAVING (filters buckets) → 5. SELECT (computes output & aliases) → 6. ORDER BY (sorts). Because WHERE runs at Step 2 before GROUP BY (Step 3), WHERE can NEVER use aggregate functions like COUNT(*) > 1. And because SELECT runs at Step 5, WHERE cannot use SELECT aliases!",
        keyTerms: [
          { term: "HAVING", desc: "Filters groups AFTER GROUP BY using aggregated values (e.g., HAVING COUNT(*) >= 2)." }
        ]
      }
    ],
    definitions: [
      { term: "Aggregate Function", desc: "Many rows in → one summary value out (COUNT, SUM, AVG, MIN, MAX)." },
      { term: "GROUP BY", desc: "Collapses rows sharing key values into one summary row per group." },
      { term: "HAVING", desc: "Group-level filter evaluated after GROUP BY; supports aggregates." },
      { term: "Logical Execution Order", desc: "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT." }
    ],
    syntax: "SELECT customer_id, COUNT(*) AS order_count\nFROM orders\nWHERE status <> 'Cancelled'\nGROUP BY customer_id\nHAVING COUNT(*) >= 2\nORDER BY order_count DESC;",
    syntaxExplanation: "Filter out individual cancelled orders cheaply in WHERE first, then bucket remaining orders by customer_id, then keep only repeat buyers in HAVING, then sort.",
    syntaxBreakdown: [
      { part: "WHERE status <> 'Cancelled'", meaning: "Step 2: drops order 1004 before grouping." },
      { part: "GROUP BY customer_id", meaning: "Step 3: puts remaining orders into one bucket per customer." },
      { part: "HAVING COUNT(*) >= 2", meaning: "Step 4: keeps only customers with 2 or more non-cancelled orders." }
    ],
    examples: [
      {
        title: "Example 1: Average Price by Category (Slide 12)",
        sql: "SELECT category, AVG(price) AS avg_price\nFROM products\nGROUP BY category;",
        sqliteSql: "SELECT category, AVG(price) AS avg_price\nFROM products\nGROUP BY category;",
        sampleInputNote: "5 products across Electronics (55000, 2500), Stationery (60, 120), Accessories (1800).",
        stepByStep: "1. Groups rows into 3 category buckets. 2. Computes AVG(price) inside each bucket: Electronics = 28750, Stationery = 90, Accessories = 1800.",
        note: "Produces 3 summary rows from 5 input rows."
      },
      {
        title: "Example 2: Repeat Non-Cancelled Buyers (Slide 17)",
        sql: "SELECT customer_id, COUNT(*) AS order_count\nFROM orders\nWHERE status <> 'Cancelled'\nGROUP BY customer_id\nHAVING COUNT(*) >= 2\nORDER BY customer_id;",
        sqliteSql: "SELECT customer_id, COUNT(*) AS order_count\nFROM orders\nWHERE status <> 'Cancelled'\nGROUP BY customer_id\nHAVING COUNT(*) >= 2\nORDER BY customer_id;",
        sampleInputNote: "6 orders in shop_db.orders (1004 is Cancelled).",
        stepByStep: "1. WHERE removes order 1004 (customer 3). 2. GROUP BY counts: cust 1 = 2, cust 2 = 2, cust 4 = 1. 3. HAVING keeps cust 1 and cust 2.",
        note: "Combines WHERE + GROUP BY + HAVING cleanly."
      }
    ],
    executionExample: "SELECT category, COUNT(*) AS product_count FROM products GROUP BY category HAVING COUNT(*) > 1;",
    expectedOutput: {
      columns: ["category", "product_count"],
      rows: [["Electronics", 2], ["Stationery", 2]]
    },
    mistakesComparison: [
      {
        mistake: "Putting an aggregate condition inside WHERE",
        wrongSql: "SELECT customer_id, COUNT(*) FROM orders WHERE COUNT(*) >= 2 GROUP BY customer_id;",
        fixedSql: "SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id HAVING COUNT(*) >= 2;",
        why: "WHERE runs before GROUP BY, so COUNT(*) doesn't exist yet. Group filters belong in HAVING."
      },
      {
        mistake: "Using COUNT(*) when you want to count non-missing emails",
        wrongSql: "SELECT COUNT(*) AS emails_on_file FROM customers;",
        fixedSql: "SELECT COUNT(email) AS emails_on_file FROM customers;",
        why: "COUNT(*) returns 5 (includes Meera's NULL); COUNT(email) accurately returns 4."
      }
    ],
    commonMistakes: [
      "Putting aggregate functions in WHERE instead of HAVING.",
      "Selecting a non-grouped, non-aggregated column in SELECT.",
      "Forgetting that AVG(col) ignores NULLs (e.g., AVG of [10, 20, NULL] is 15, NOT 10!)."
    ],
    takeaways: [
      "Memorize the 6-step execution order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.",
      "All aggregates skip NULLs except COUNT(*).",
      "Use WHERE to filter individual rows before grouping (better performance) and HAVING to filter groups after grouping."
    ],
    confusedConcepts: [
      { pair: "WHERE vs HAVING", difference: "WHERE filters individual rows BEFORE GROUP BY (no aggregates allowed); HAVING filters groups AFTER GROUP BY (aggregates allowed)." },
      { pair: "COUNT(*) vs COUNT(col)", difference: "COUNT(*) counts every row regardless of NULLs; COUNT(col) counts only non-NULL values in col." }
    ],
    realWorld: "Monthly revenue KPIs, customer segmentation, product category summaries, and identifying high-frequency buyers or high-spend accounts.",
    interviewQuestions: [
      {
        q: "What is the exact logical execution order of a SQL query, and why can't WHERE use a SELECT alias?",
        a: "FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT. Because WHERE executes in step 2 before SELECT in step 5, any alias created in SELECT does not exist yet when WHERE runs.",
        sql: "SELECT category, COUNT(*) AS cnt FROM products WHERE price > 100 GROUP BY category HAVING cnt >= 1;"
      },
      {
        q: "How does AVG(col) handle NULL values compared to COALESCE(col, 0)?",
        a: "AVG(col) ignores NULL rows completely in both the numerator and denominator. If NULL means 0 (e.g., ₹0 bonus), wrap it as AVG(COALESCE(col, 0)) so those rows are included in the denominator.",
        sql: "SELECT COUNT(*) AS all_rows, COUNT(email) AS non_null_emails FROM customers;"
      }
    ],
    relatedQuestionIds: ["q10", "q11", "q12", "q13"]
  },

  {
    id: "day3-m2",
    module: "Day 3: Aggregation, String & Date Functions",
    sourceType: "PPTX Course Material",
    sourceFile: "Data_Analysis_Day3.pptx",
    slides: "Slides 19–48",
    title: "String Functions, Date Functions & ETL Data Cleaning",
    level: 2,
    levelName: "Intermediate",
    topicTag: "String, Date & ETL",
    intro: "Real-world data is messy: extra spaces, mixed uppercase/lowercase, and text dates break reports. Learn string and date functions plus an end-to-end ETL cleaning pipeline on staging_customers.",
    definition: {
      formal: "Scalar string and date functions transform individual field values row-by-row, forming the Transform step in ETL (Extract, Transform, Load) pipelines that convert raw staging data into clean analytical tables.",
      simple: "Imagine importing customer signups from three different forms: one says '  asha verma ', another says 'ASHA@Example.com', and dates are written as '15-01-2024'. String and date functions act like an automated car wash—trimming spaces, fixing capitalization, and standardizing dates so reports don't split one city into three.",
      whyItMatters: "Without cleaning, GROUP BY treats 'Kanpur', 'kanpur', and 'Kanpur ' as 3 completely separate cities! Clean text and ISO dates are mandatory before any trustworthy analysis.",
      whenUsed: "Used whenever ingesting CSVs, cleaning CRM exports, extracting year/month trends, or computing delivery delays and customer tenure."
    },
    detailedSections: [
      {
        heading: "1. Essential String Functions & Nested Calls",
        analogy: "String functions work like nested Russian dolls—SQL runs the innermost function first, then passes its result outward.",
        explanation: "UPPER(s) and LOWER(s) standardize letter case. TRIM(s) strips leading and trailing spaces (while keeping spaces between words like 'asha verma'). LENGTH(s) counts characters. SUBSTRING(s, start, len) (SUBSTR in SQLite) is 1-INDEXED: SUBSTR('Laptop', 1, 3) returns 'Lap'! REPLACE(s, old, new) swaps substrings. Concatenate text with CONCAT(a, b) in MySQL/Postgres or a || b in SQLite/Postgres.",
        keyTerms: [
          { term: "1-Indexed SUBSTRING", desc: "Unlike Python/JS (which start at 0), SQL strings start counting at position 1." },
          { term: "Concatenation NULL Trap", desc: "Joining any string with NULL via || (or MySQL CONCAT) produces NULL—wrap nullable fields in COALESCE!" }
        ]
      },
      {
        heading: "2. Date Extraction, Formatting & Dialect Differences",
        analogy: "Dates look identical to humans ('May 2024'), but MySQL, PostgreSQL, and SQLite each have their own helper functions to extract the year or month.",
        explanation: "MySQL uses YEAR(d), MONTH(d), DAY(d), DATEDIFF(later, earlier), DATE_FORMAT(d, '%Y-%m'), and STR_TO_DATE('15-01-2024', '%d-%m-%Y'). SQLite (live in this lab) uses strftime('%Y-%m', d) and julianday(later) - julianday(earlier). CRITICAL RULE: Always group monthly reports by BOTH Year and Month ('2024-05'), never just Month ('05'), or May 2024 and May 2025 will merge together!",
        keyTerms: [
          { term: "strftime('%Y-%m', d)", desc: "SQLite function extracting '2024-05' for safe multi-year monthly grouping." }
        ]
      },
      {
        heading: "3. ETL Pipeline: Cleaning staging_customers",
        analogy: "ETL is like preparing groceries: Extract (bring bags home), Transform (wash, peel, chop), Load (store neatly in labeled containers).",
        explanation: "In shop_db.staging_customers, row 1 has raw_name = '  asha verma ', raw_email = 'ASHA@Example.com', raw_city = 'kanpur', raw_signup = '15-01-2024'. Nesting LOWER(TRIM(raw_email)) removes trailing spaces AND lowercases the email in one pass.",
        keyTerms: [
          { term: "ETL (Extract, Transform, Load)", desc: "The 3-stage pipeline that turns raw staging data into clean production tables." },
          { term: "Staging Table", desc: "A raw landing table (like staging_customers) where uncleaned imports are inspected and transformed." }
        ]
      }
    ],
    definitions: [
      { term: "TRIM / UPPER / LOWER", desc: "Standardize whitespace and letter casing before grouping or joining." },
      { term: "SUBSTR / SUBSTRING", desc: "Extracts a slice of text starting at 1-based position start for length len." },
      { term: "ETL", desc: "Extract raw data → Transform (clean/standardize) → Load into clean target tables." }
    ],
    syntax: "-- MySQL 8.0 ETL Cleaning (Slide 36)\nSELECT id,\n       TRIM(raw_name) AS name,\n       LOWER(TRIM(raw_email)) AS email,\n       UPPER(TRIM(raw_city)) AS city,\n       STR_TO_DATE(raw_signup, '%d-%m-%Y') AS signup_date\nFROM staging_customers;\n\n-- SQLite WASM Live Equivalent:\nSELECT id,\n       TRIM(raw_name) AS name,\n       LOWER(TRIM(raw_email)) AS email,\n       UPPER(TRIM(raw_city)) AS city,\n       SUBSTR(raw_signup,7,4)||'-'||SUBSTR(raw_signup,4,2)||'-'||SUBSTR(raw_signup,1,2) AS signup_date\nFROM staging_customers;",
    syntaxExplanation: "TRIM runs first inside LOWER(TRIM(...)) so trailing spaces are removed before lowercasing. Reordering DD-MM-YYYY via SUBSTR converts string dates into sortable ISO 'YYYY-MM-DD' format.",
    syntaxBreakdown: [
      { part: "LOWER(TRIM(raw_email))", meaning: "Nested call: trims leading/trailing spaces first, then converts to lowercase." },
      { part: "SUBSTR(raw_signup, 7, 4)", meaning: "Extracts the 4-digit year starting at character 7 of '15-01-2024'." },
      { part: "|| '-' ||", meaning: "SQLite/PostgreSQL string concatenation operator." }
    ],
    examples: [
      {
        title: "Example 1: Full ETL Cleaning on staging_customers (Slide 36)",
        sql: "SELECT id,\n       TRIM(raw_name) AS name,\n       LOWER(TRIM(raw_email)) AS email,\n       UPPER(TRIM(raw_city)) AS city,\n       SUBSTR(raw_signup,7,4)||'-'||SUBSTR(raw_signup,4,2)||'-'||SUBSTR(raw_signup,1,2) AS signup_date\nFROM staging_customers;",
        sqliteSql: "SELECT id,\n       TRIM(raw_name) AS name,\n       LOWER(TRIM(raw_email)) AS email,\n       UPPER(TRIM(raw_city)) AS city,\n       SUBSTR(raw_signup,7,4)||'-'||SUBSTR(raw_signup,4,2)||'-'||SUBSTR(raw_signup,1,2) AS signup_date\nFROM staging_customers;",
        sampleInputNote: "staging_customers has 3 messy rows with extra spaces and DD-MM-YYYY dates.",
        stepByStep: "1. TRIM removes leading/trailing spaces on name, email, city. 2. LOWER/UPPER standardize casing. 3. SUBSTR rebuilds ISO YYYY-MM-DD dates.",
        note: "Outputs clean, standardized records ready for INSERT INTO customers."
      },
      {
        title: "Example 2: Monthly Order Volume Report (Slide 31)",
        sql: "SELECT strftime('%Y-%m', order_date) AS order_month,\n       COUNT(*) AS total_orders\nFROM orders\nGROUP BY order_month\nORDER BY order_month;",
        sqliteSql: "SELECT strftime('%Y-%m', order_date) AS order_month,\n       COUNT(*) AS total_orders\nFROM orders\nGROUP BY order_month\nORDER BY order_month;",
        sampleInputNote: "orders has 3 orders in May 2024 and 3 orders in June 2024.",
        stepByStep: "1. strftime('%Y-%m', order_date) converts '2024-05-01' → '2024-05'. 2. GROUP BY counts 3 orders per month.",
        note: "Using '%Y-%m' keeps May 2024 separate from May 2025."
      }
    ],
    executionExample: "SELECT id, TRIM(raw_name) AS name, LOWER(TRIM(raw_email)) AS email, UPPER(TRIM(raw_city)) AS city FROM staging_customers;",
    expectedOutput: {
      columns: ["id", "name", "email", "city"],
      rows: [[1, "asha verma", "asha@example.com", "KANPUR"], [2, "rahul singh", "rahul@example.com", "LUCKNOW"], [3, "meera joshi", "meera@example.com", "DELHI"]]
    },
    mistakesComparison: [
      {
        mistake: "Assuming SUBSTR starts at index 0",
        wrongSql: "SELECT SUBSTR(product_name, 0, 3) FROM products;",
        fixedSql: "SELECT SUBSTR(product_name, 1, 3) FROM products;",
        why: "SQL uses 1-based indexing. Position 0 gives only 2 characters in SQLite or empty in some dialects."
      },
      {
        mistake: "Grouping monthly sales only by MONTH without YEAR",
        wrongSql: "SELECT strftime('%m', order_date) AS m, COUNT(*) FROM orders GROUP BY m;",
        fixedSql: "SELECT strftime('%Y-%m', order_date) AS ym, COUNT(*) FROM orders GROUP BY ym;",
        why: "Grouping only by month merges May 2024 and May 2025 into a single bucket."
      }
    ],
    commonMistakes: [
      "Using 0-based indexing in SUBSTRING/SUBSTR instead of 1-based.",
      "Concatenating a nullable column without COALESCE—turns the entire output NULL.",
      "Forgetting TRIM before GROUP BY on messy user-entered city/category strings."
    ],
    takeaways: [
      "Clean messy strings with TRIM + UPPER/LOWER before joining or grouping.",
      "SQL string positions are 1-indexed (position 1 = first character).",
      "Always include both Year and Month ('YYYY-MM') in monthly trend reports."
    ],
    confusedConcepts: [
      { pair: "TRIM vs REPLACE", difference: "TRIM only removes spaces at the outer start and end of text; REPLACE swaps matching characters everywhere inside the text." },
      { pair: "CHAR_LENGTH vs LENGTH", difference: "In MySQL, LENGTH counts bytes (Hindi/emoji = multiple bytes), while CHAR_LENGTH counts characters. SQLite LENGTH counts characters." }
    ],
    realWorld: "Standardizing CRM imports, parsing SKU codes, building monthly financial trends, and computing shipment SLA delays.",
    interviewQuestions: [
      {
        q: "Why does messy whitespace or inconsistent casing break GROUP BY reports?",
        a: "SQL treats 'Kanpur', 'kanpur', and 'Kanpur ' as three distinct strings, splitting one city's metrics across three rows. Standardize with UPPER(TRIM(city)) or LOWER(TRIM(city)) first.",
        sql: "SELECT UPPER(TRIM(raw_city)) AS clean_city FROM staging_customers;"
      },
      {
        q: "What happens if you concatenate name || ' (' || email || ')' when email is NULL?",
        a: "The entire expression becomes NULL! Wrap the nullable column in COALESCE: name || ' (' || COALESCE(email, 'No Email') || ')'.",
        sql: "SELECT name || ' (' || COALESCE(email, 'No Email') || ')' AS label FROM customers;"
      }
    ],
    relatedQuestionIds: ["q14", "q15", "q22"]
  },

  {
    id: "day4-m1",
    module: "Day 4: Joins & Multi-Table Analysis",
    sourceType: "PPTX Course Material",
    sourceFile: "Data_Analysis_Day4.pptx",
    slides: "Slides 1–38",
    title: "SQL Joins (INNER, LEFT, RIGHT, SELF, Anti-Join) & Multi-Table Analytics",
    level: 2,
    levelName: "Intermediate",
    topicTag: "SQL Joins",
    intro: "Unlock the real power of relational databases: recombine normalized tables using INNER, LEFT, RIGHT, and SELF joins, find missing relationships with Anti-Joins, and avoid the two classic LEFT JOIN traps.",
    definition: {
      formal: "A JOIN clause combines columns from two or more tables into a unified result set by matching rows that satisfy a join predicate (typically Primary Key = Foreign Key in an ON clause).",
      simple: "Relational databases keep customer names in one table and orders in another so they don't repeat 'Asha Verma, Kanpur' on every receipt. A JOIN acts like a zipper—matching customer_id in both tables to stitch the customer's name onto each order.",
      whyItMatters: "Real business questions almost never live in a single table. Calculating 'Revenue per Customer' or 'Paid Revenue by Hospital Department' requires joining 3 to 4 tables accurately.",
      whenUsed: "Used daily in reporting, customer analytics, finding inactive/unmatched users, and building flat analytical views from normalized schemas."
    },
    detailedSections: [
      {
        heading: "1. Table Aliases & The 4 Core Join Types",
        analogy: "Think of two guest lists (Customers and Orders). INNER JOIN invites only people on BOTH lists. LEFT JOIN invites EVERYONE on the Customers list (leaving order columns blank if they never ordered). RIGHT JOIN keeps everyone on the right list. CROSS JOIN pairs every item with every other item.",
        explanation: "Always assign short aliases (customers c, orders o) and prefix columns (c.customer_id = o.customer_id) so SQL knows which table a column comes from. In shop_db: customers ⋈ orders (INNER JOIN) returns 6 rows—Priya Nair disappears because she has 0 orders. customers LEFT JOIN orders returns 7 rows—Priya Nair appears with order_id = NULL!",
        keyTerms: [
          { term: "INNER JOIN", desc: "Returns only rows that have a match in BOTH tables." },
          { term: "LEFT JOIN", desc: "Keeps ALL rows from the left table, filling unmatched right columns with NULL." },
          { term: "RIGHT JOIN", desc: "Mirror of LEFT JOIN—keeps all rows from the right table (rarely needed; just put main table on the left!)." },
          { term: "SELF JOIN", desc: "Joining a table to itself (e.g., employees e JOIN employees mgr ON e.manager_id = mgr.emp_id)." }
        ]
      },
      {
        heading: "2. The Anti-Join Pattern (Finding What Did NOT Happen)",
        analogy: "If you want to know which invited guests did NOT show up, put the full invite list on the left, check off attendees on the right, and look for blank checkmarks.",
        explanation: "To find customers who NEVER placed an order: start with customers c LEFT JOIN orders o ON c.customer_id = o.customer_id, then filter WHERE o.order_id IS NULL. On shop_db, this cleanly returns Priya Nair!",
        keyTerms: [
          { term: "Anti-Join", desc: "LEFT JOIN + WHERE right_table.pk IS NULL to isolate unmatched left rows." }
        ]
      },
      {
        heading: "3. Multi-Table Joins & The Two Classic LEFT JOIN Traps",
        analogy: "Trap 1 is counting empty seats as guests; Trap 2 is kicking out people without tickets after inviting everyone.",
        explanation: "Chain 4 tables (customers → orders → order_items → products) to compute SUM(oi.quantity * p.price). Watch out for TWO traps after a LEFT JOIN: (1) COUNT(*) counts Priya's unmatched NULL row as 1 order! Always use COUNT(o.order_id) so Priya accurately gets 0. (2) Putting a right-table filter in WHERE (WHERE o.status = 'Delivered') silently deletes NULL rows and turns your LEFT JOIN back into an INNER JOIN! Put right-table conditions inside the ON clause instead (AND o.status = 'Delivered').",
        keyTerms: [
          { term: "COUNT(right.pk) vs COUNT(*)", desc: "After a LEFT JOIN, COUNT(o.order_id) returns 0 for unmatched rows, whereas COUNT(*) wrongly returns 1." }
        ]
      }
    ],
    definitions: [
      { term: "ON Clause", desc: "Specifies the matching condition linking two tables (e.g., ON c.customer_id = o.customer_id)." },
      { term: "Cartesian Cross-Join", desc: "Accidental M × N row explosion when you forget the ON condition." },
      { term: "Anti-Join", desc: "LEFT JOIN followed by WHERE right.pk IS NULL to find unmatched records." }
    ],
    syntax: "-- 1. Safe Left Join Count (incl. 0 orders)\nSELECT c.name, COUNT(o.order_id) AS order_count\nFROM customers c\nLEFT JOIN orders o ON c.customer_id = o.customer_id\nGROUP BY c.name;\n\n-- 2. 4-Table Revenue Join\nSELECT c.name, SUM(oi.quantity * p.price) AS total_spent\nFROM customers c\nINNER JOIN orders o ON c.customer_id = o.customer_id\nINNER JOIN order_items oi ON o.order_id = oi.order_id\nINNER JOIN products p ON oi.product_id = p.product_id\nWHERE o.status <> 'Cancelled'\nGROUP BY c.name;",
    syntaxExplanation: "Each JOIN adds one new table to the chain using its matching FK = PK condition. Exclude cancelled orders in WHERE when doing INNER JOINs, or inside ON when doing LEFT JOINs.",
    syntaxBreakdown: [
      { part: "LEFT JOIN orders o ON c.customer_id = o.customer_id", meaning: "Keeps all 5 customers including Priya Nair (with NULL order columns)." },
      { part: "COUNT(o.order_id)", meaning: "Counts only non-NULL order IDs, giving Priya 0 instead of 1." },
      { part: "SUM(oi.quantity * p.price)", meaning: "Multiplies line-item quantity by product price before summing per customer." }
    ],
    examples: [
      {
        title: "Example 1: Customers with Zero Orders — Anti-Join (Slide 13)",
        sql: "SELECT c.name, c.city\nFROM customers c\nLEFT JOIN orders o ON c.customer_id = o.customer_id\nWHERE o.order_id IS NULL;",
        sqliteSql: "SELECT c.name, c.city\nFROM customers c\nLEFT JOIN orders o ON c.customer_id = o.customer_id\nWHERE o.order_id IS NULL;",
        sampleInputNote: "5 customers, 6 orders (customer 5 Priya Nair has no orders).",
        stepByStep: "1. LEFT JOIN pairs customers 1–4 with their orders and gives customer 5 NULL order columns. 2. WHERE o.order_id IS NULL keeps only Priya Nair.",
        note: "Essential pattern for churn/inactivity analysis."
      },
      {
        title: "Example 2: Total Spend per Customer (4-Table Join, Slide 22)",
        sql: "SELECT c.name, SUM(oi.quantity * p.price) AS total_spent\nFROM customers c\nINNER JOIN orders o ON c.customer_id = o.customer_id\nINNER JOIN order_items oi ON o.order_id = oi.order_id\nINNER JOIN products p ON oi.product_id = p.product_id\nWHERE o.status <> 'Cancelled'\nGROUP BY c.name\nORDER BY total_spent DESC;",
        sqliteSql: "SELECT c.name, SUM(oi.quantity * p.price) AS total_spent\nFROM customers c\nINNER JOIN orders o ON c.customer_id = o.customer_id\nINNER JOIN order_items oi ON o.order_id = oi.order_id\nINNER JOIN products p ON oi.product_id = p.product_id\nWHERE o.status <> 'Cancelled'\nGROUP BY c.name\nORDER BY total_spent DESC;",
        sampleInputNote: "Excludes order 1004 (Meera Joshi's Cancelled order).",
        stepByStep: "1. Joins all 4 tables. 2. Drops Cancelled order 1004. 3. Sums quantity * price per customer: Asha = 59300, Rahul = 55900, Imran = 600.",
        note: "If you want Meera and Priya to appear with 0, change to LEFT JOINs + COALESCE(SUM(...), 0)."
      }
    ],
    executionExample: "SELECT c.name, COUNT(o.order_id) AS order_count FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id GROUP BY c.name ORDER BY order_count DESC, c.name ASC;",
    expectedOutput: {
      columns: ["name", "order_count"],
      rows: [["Asha Verma", 2], ["Rahul Singh", 2], ["Imran Khan", 1], ["Meera Joshi", 1], ["Priya Nair", 0]]
    },
    mistakesComparison: [
      {
        mistake: "Using COUNT(*) instead of COUNT(o.order_id) after a LEFT JOIN",
        wrongSql: "SELECT c.name, COUNT(*) AS order_count FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id GROUP BY c.name;",
        fixedSql: "SELECT c.name, COUNT(o.order_id) AS order_count FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id GROUP BY c.name;",
        why: "COUNT(*) counts Priya's unmatched row as 1, even though she placed 0 orders."
      },
      {
        mistake: "Filtering a right-table column in WHERE after a LEFT JOIN",
        wrongSql: "SELECT c.name, o.order_id FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id WHERE o.status = 'Delivered';",
        fixedSql: "SELECT c.name, o.order_id FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id AND o.status = 'Delivered';",
        why: "WHERE o.status = 'Delivered' discards rows where o.status is NULL, silently turning LEFT JOIN into INNER JOIN."
      }
    ],
    commonMistakes: [
      "Forgetting the ON condition (causes a Cartesian cross-join).",
      "Using COUNT(*) after a LEFT JOIN instead of counting the right table's Primary Key.",
      "Filtering right-table columns in WHERE instead of ON during a LEFT JOIN."
    ],
    takeaways: [
      "Always alias tables and prefix columns (c.customer_id) in multi-table queries.",
      "Use LEFT JOIN + WHERE right.pk IS NULL to find records with zero matches.",
      "Count COUNT(right.pk) after a LEFT JOIN and place right-table filters in ON to preserve unmatched left rows."
    ],
    confusedConcepts: [
      { pair: "INNER JOIN vs LEFT JOIN", difference: "INNER drops unmatched rows from both sides; LEFT preserves every row from the left table." },
      { pair: "ON vs WHERE in LEFT JOIN", difference: "Conditions in ON filter the right table BEFORE keeping unmatched left rows; conditions in WHERE filter the joined result AFTER, which drops NULL rows." }
    ],
    realWorld: "Executive revenue attribution across orders/items/products, identifying dormant registered users, and department-level billing summaries.",
    interviewQuestions: [
      {
        q: "Why does putting WHERE o.status = 'Delivered' break a LEFT JOIN?",
        a: "Unmatched left rows have NULL for o.status. Since NULL = 'Delivered' is UNKNOWN, WHERE drops those rows, converting the LEFT JOIN into an INNER JOIN. Move that condition into the ON clause instead.",
        sql: "SELECT c.name, COUNT(o.order_id) AS delivered FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id AND o.status = 'Delivered' GROUP BY c.name;"
      },
      {
        q: "How many rows can a JOIN produce if the right table has duplicate keys?",
        a: "A 1-to-many join multiplies rows! If Customer 1 has 2 orders and Order 1001 has 2 items, joining customers → orders → order_items produces multiple rows for Customer 1. Always watch out for duplicate aggregation.",
        sql: "SELECT o.order_id, COUNT(*) AS line_items FROM orders o JOIN order_items oi ON o.order_id = oi.order_id GROUP BY o.order_id;"
      }
    ],
    relatedQuestionIds: ["q16", "q17", "q18", "q19", "q20"]
  },

  // ==================== LEVEL 3: ADVANCED ====================
  {
    id: "day5-m1",
    module: "Day 5: Subqueries & CTEs",
    sourceType: "PPTX Course Material",
    sourceFile: "Data_Analysis_Day5.pptx",
    slides: "Slides 1–16",
    title: "Subqueries: Scalar, List (IN / NOT IN / EXISTS) & Correlated Subqueries",
    level: 3,
    levelName: "Advanced",
    topicTag: "Subqueries",
    intro: "Answer dynamic multi-step questions where one query feeds another—using scalar subqueries, list checks (and avoiding the notorious NOT IN NULL trap), EXISTS, and row-by-row correlated subqueries.",
    definition: {
      formal: "A subquery (nested query) is a SELECT statement enclosed in parentheses inside an outer query's WHERE, SELECT, or FROM clause to supply dynamic thresholds, lists, or derived tables.",
      simple: "Suppose you want 'Products priced above average.' You could calculate the average first (11,896) and hard-code it—but tomorrow prices change! A subquery lets SQL calculate the average automatically inside parentheses and feed it straight into your main query.",
      whyItMatters: "Hard-coded numbers break silently the moment new data arrives. Subqueries also solve peer-group comparisons like 'above own category average' and 'each customer's latest order'.",
      whenUsed: "Used for dynamic benchmarks, outlier detection, finding latest/earliest events per user, and checking existence without multiplying rows."
    },
    detailedSections: [
      {
        heading: "1. Scalar Subqueries (1 Value) vs List Subqueries (IN / NOT IN)",
        analogy: "A scalar subquery hands the outer query a single sticky note with one number (e.g., 11896). A list subquery hands it a vertical list of IDs.",
        explanation: "Scalar subqueries return exactly 1 row × 1 column and pair with =, >, <, >=, <=. Example: WHERE price > (SELECT AVG(price) FROM products) finds Laptop (55,000). List subqueries return 1 column × N rows and pair with IN / NOT IN. CRITICAL NULL TRAP: If a NOT IN list contains even ONE NULL—like 5 NOT IN (1, 2, NULL)—SQL evaluates 5<>1 AND 5<>2 AND 5<>NULL = UNKNOWN, returning ZERO rows! Either add WHERE col IS NOT NULL inside the subquery or use NOT EXISTS / LEFT JOIN ... IS NULL.",
        keyTerms: [
          { term: "Scalar Subquery", desc: "Inner query returning 1 single value; errors if it returns >1 row." },
          { term: "NOT IN NULL Trap", desc: "Any NULL inside a NOT IN (...) list causes the whole filter to return 0 rows." }
        ]
      },
      {
        heading: "2. Correlated Subqueries (Row-by-Row Evaluation) & EXISTS",
        analogy: "A normal subquery runs once for the whole table. A correlated subquery is like a personal trainer checking each athlete against THEIR OWN weight class average instead of the whole gym's average.",
        explanation: "A correlated subquery references an alias from the outer query (WHERE p2.category = p.category), so it executes conceptually once per outer row. Classic uses: products above their own category's average (Laptop in Electronics, Pen Pack in Stationery) and each customer's latest order (MAX(o2.order_date)). EXISTS(SELECT 1 FROM ...) stops scanning as soon as it finds the first match—and handles NULLs safely!",
        keyTerms: [
          { term: "Correlated Subquery", desc: "Inner query referencing an outer table alias, evaluated per outer row." },
          { term: "EXISTS / NOT EXISTS", desc: "Boolean check returning TRUE if the inner query produces at least one row (immune to NULL traps)." }
        ]
      },
      {
        heading: "3. Derived Tables (Subqueries in FROM)",
        analogy: "A subquery in FROM acts like a temporary virtual table created on the fly for your outer query to read from.",
        explanation: "When you need to aggregate twice (e.g., average of order totals), you can wrap the inner GROUP BY inside FROM (...) AS sub—though CTEs (next module) make this much cleaner to read!",
        keyTerms: [
          { term: "Derived Table", desc: "A subquery placed inside the FROM clause with an alias." }
        ]
      }
    ],
    definitions: [
      { term: "Scalar Subquery", desc: "Returns 1 row and 1 column; used with comparison operators (=, >, <)." },
      { term: "Correlated Subquery", desc: "Depends on a column from the outer query (uses distinct aliases like p and p2)." },
      { term: "NOT EXISTS", desc: "Safe alternative to NOT IN that never fails when NULLs are present." }
    ],
    syntax: "-- 1. Scalar Subquery\nSELECT product_name, price\nFROM products\nWHERE price > (SELECT AVG(price) FROM products);\n\n-- 2. Correlated Subquery (Above Own Category Average)\nSELECT p.product_name, p.category, p.price\nFROM products p\nWHERE p.price > (\n    SELECT AVG(p2.price)\n    FROM products p2\n    WHERE p2.category = p.category\n);",
    syntaxExplanation: "Notice the two aliases p (outer) and p2 (inner). The correlation condition WHERE p2.category = p.category restricts AVG() to only rows sharing the current product's category.",
    syntaxBreakdown: [
      { part: "products p", meaning: "Outer copy of products being tested row by row." },
      { part: "WHERE p2.category = p.category", meaning: "Links inner group calculation to the current outer row's category." },
      { part: "p.price > (...)", meaning: "Keeps the product only if its price exceeds its own category's average." }
    ],
    examples: [
      {
        title: "Example 1: Above Own Category Average (Slide 13)",
        sql: "SELECT p.product_name, p.category, p.price\nFROM products p\nWHERE p.price > (\n    SELECT AVG(p2.price)\n    FROM products p2\n    WHERE p2.category = p.category\n)\nORDER BY p.price DESC;",
        sqliteSql: "SELECT p.product_name, p.category, p.price\nFROM products p\nWHERE p.price > (\n    SELECT AVG(p2.price)\n    FROM products p2\n    WHERE p2.category = p.category\n)\nORDER BY p.price DESC;",
        sampleInputNote: "Electronics avg = 28750, Stationery avg = 90, Accessories avg = 1800.",
        stepByStep: "1. Laptop (55000 > 28750) passes. 2. Headphones (2500 < 28750) fails. 3. Pen Pack (120 > 90) passes. 4. Notebook (60 < 90) fails. 5. Backpack (1800 = 1800) fails strictly >.",
        note: "Pen Pack (120) appears even though it's far below the global average (11896)!"
      },
      {
        title: "Example 2: Each Customer's Latest Order (Slide 15)",
        sql: "SELECT o.customer_id, o.order_id, o.order_date\nFROM orders o\nWHERE o.order_date = (\n    SELECT MAX(o2.order_date)\n    FROM orders o2\n    WHERE o2.customer_id = o.customer_id\n)\nORDER BY o.customer_id;",
        sqliteSql: "SELECT o.customer_id, o.order_id, o.order_date\nFROM orders o\nWHERE o.order_date = (\n    SELECT MAX(o2.order_date)\n    FROM orders o2\n    WHERE o2.customer_id = o.customer_id\n)\nORDER BY o.customer_id;",
        sampleInputNote: "Customer 1 has orders on May 1 & May 10; Customer 2 has May 3 & June 20.",
        stepByStep: "For each order o, inner query finds MAX(order_date) for that customer_id and keeps only the matching latest order.",
        note: "Returns 1:1003, 2:1006, 3:1004, 4:1005."
      }
    ],
    executionExample: "SELECT product_name, price FROM products WHERE price > (SELECT AVG(price) FROM products);",
    expectedOutput: {
      columns: ["product_name", "price"],
      rows: [["Laptop", 55000]]
    },
    mistakesComparison: [
      {
        mistake: "Using NOT IN when the subquery column can contain NULLs",
        wrongSql: "SELECT * FROM customers WHERE customer_id NOT IN (SELECT customer_id FROM orders);",
        fixedSql: "SELECT c.* FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id);",
        why: "If orders.customer_id ever contains a NULL, NOT IN returns 0 rows. NOT EXISTS (or LEFT JOIN ... IS NULL) is always safe."
      },
      {
        mistake: "Returning multiple rows to a = or > scalar comparison",
        wrongSql: "SELECT * FROM products WHERE price > (SELECT price FROM products WHERE category = 'Stationery');",
        fixedSql: "SELECT * FROM products WHERE price > (SELECT MAX(price) FROM products WHERE category = 'Stationery');",
        why: "The Stationery subquery returns 2 rows (60 and 120), causing a 'subquery returns more than 1 row' error."
      }
    ],
    commonMistakes: [
      "Hard-coding dynamic numbers instead of using a scalar subquery.",
      "Forgetting the correlation link (WHERE p2.category = p.category).",
      "Using NOT IN on nullable columns."
    ],
    takeaways: [
      "Never hard-code averages or maximums—compute them dynamically with subqueries.",
      "Prefer NOT EXISTS or LEFT JOIN ... IS NULL over NOT IN to avoid the NULL trap.",
      "Correlated subqueries compare each row against its own peer group (like category or customer)."
    ],
    confusedConcepts: [
      { pair: "IN vs EXISTS", difference: "IN evaluates a list of values (and NOT IN breaks on NULLs); EXISTS checks true/false row existence and stops on the first match." },
      { pair: "Standard vs Correlated Subquery", difference: "Standard subqueries run once independently; correlated subqueries reference outer columns and run per outer row." }
    ],
    realWorld: "Finding outlier transactions above peer-group averages, retrieving each user's latest login/order, and dynamic threshold alerts.",
    interviewQuestions: [
      {
        q: "Why can NOT IN return zero rows unexpectedly?",
        a: "Because SQL three-valued logic turns x NOT IN (1, NULL) into x <> 1 AND x <> NULL, which evaluates to UNKNOWN for every row. Use NOT EXISTS or LEFT JOIN ... WHERE right.id IS NULL instead.",
        sql: "SELECT name FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id);"
      },
      {
        q: "How do you find the 2nd highest product price using a subquery?",
        a: "Find the MAX(price) that is strictly less than the overall MAX(price): SELECT MAX(price) FROM products WHERE price < (SELECT MAX(price) FROM products).",
        sql: "SELECT MAX(price) AS second_highest FROM products WHERE price < (SELECT MAX(price) FROM products);"
      }
    ],
    relatedQuestionIds: ["q21", "q23", "q24"]
  },

  {
    id: "day5-m2",
    module: "Day 5: Subqueries & CTEs",
    sourceType: "PPTX Course Material",
    sourceFile: "Data_Analysis_Day5.pptx",
    slides: "Slides 17–41",
    title: "Common Table Expressions (CTEs), Chained Pipelines & Join Fan-Out",
    level: 3,
    levelName: "Advanced",
    topicTag: "CTEs (WITH)",
    intro: "Write clean, modular, senior-level SQL by breaking complex multi-step analytics into named building blocks with WITH (CTEs), chaining multiple CTEs, and preventing join fan-out over-counting.",
    definition: {
      formal: "A Common Table Expression (CTE) is a named, temporary result set defined with a WITH clause that exists only for the scope of a single SQL statement.",
      simple: "Imagine cooking a multi-step dish: instead of stuffing everything into one chaotic sentence, you write Step 1 ('Prepare order_totals'), Step 2 ('Compute customer_spend from order_totals'), and Step 3 ('Select top buyers'). A CTE lets you name each step cleanly at the top of your query.",
      whyItMatters: "SQL forbids nested aggregates like AVG(SUM(quantity * price)) in one step. CTEs solve two-level aggregation cleanly, let you reuse a calculated table twice, and make 40-line queries effortless for teammates to review.",
      whenUsed: "Used in almost all production analytics queries, multi-step KPI pipelines, cohort analysis, and before filtering window functions."
    },
    detailedSections: [
      {
        heading: "1. Solving Nested Aggregates with One CTE",
        analogy: "You can't calculate the average bill per table before you add up each table's bill! Step 1 adds up each order; Step 2 averages those order totals.",
        explanation: "Because SQL does not allow AVG(SUM(oi.quantity * p.price)), build WITH order_totals AS (...) grouped by o.order_id first. Then the main query simply runs SELECT COUNT(*), SUM(order_total), AVG(order_total) FROM order_totals (yielding 5 orders, 115,800 revenue, 23,160 AOV). Even better: you can reference order_totals TWICE in the same query—once in FROM and once in WHERE order_total > (SELECT AVG(order_total) FROM order_totals)!",
        keyTerms: [
          { term: "WITH cte_name AS (...)", desc: "Defines a named temporary result set for the single query immediately following it." }
        ]
      },
      {
        heading: "2. Chaining Multiple CTEs Under One WITH",
        analogy: "Think of an assembly line: Station 1 builds parts, Station 2 assembles modules from Station 1, and Station 3 inspects the final product.",
        explanation: "Write ONE WITH keyword at the top, and separate multiple CTEs with commas (NO comma after the final CTE!). Example: order_totals → customer_spend → final SELECT finding customers above average spend (Asha 59,300 & Rahul 55,900 vs avg 38,600).",
        keyTerms: [
          { term: "Chained CTEs", desc: "Multiple comma-separated CTEs where later CTEs can query earlier CTEs." }
        ]
      },
      {
        heading: "3. Avoiding Join Fan-Out with COUNT(DISTINCT)",
        analogy: "If Order 1001 has 2 items (Laptop + Headphones), joining orders to order_items splits Order 1001 into 2 rows. Counting rows would falsely report 2 orders instead of 1!",
        explanation: "In shop_db, May 2024 has 3 orders (1001, 1002, 1003), but order 1001 has 2 items—so after joining order_items, May has 4 rows. COUNT(*) returns 4 (WRONG), while COUNT(DISTINCT o.order_id) accurately returns 3!",
        keyTerms: [
          { term: "Join Fan-Out", desc: "Row multiplication caused by joining a 1-to-many child table, requiring COUNT(DISTINCT parent_pk)." }
        ]
      }
    ],
    definitions: [
      { term: "CTE (Common Table Expression)", desc: "Named temporary query block scoped to a single SQL statement (MySQL 8.0+, Postgres, SQLite 3.8.3+, SQL Server)." },
      { term: "Nested Aggregate Error", desc: "SQL restriction forbidding AVG(SUM(...)) in one SELECT; solved cleanly via CTEs." },
      { term: "COUNT(DISTINCT id)", desc: "Counts unique parent entities even after joining 1-to-many detail rows." }
    ],
    syntax: "WITH order_totals AS (\n    SELECT o.order_id, o.customer_id,\n           SUM(oi.quantity * p.price) AS order_total\n    FROM orders o\n    INNER JOIN order_items oi ON o.order_id = oi.order_id\n    INNER JOIN products p ON oi.product_id = p.product_id\n    WHERE o.status <> 'Cancelled'\n    GROUP BY o.order_id, o.customer_id\n),\ncustomer_spend AS (\n    SELECT customer_id, SUM(order_total) AS total_spent\n    FROM order_totals\n    GROUP BY customer_id\n)\nSELECT c.name, cs.total_spent\nFROM customers c\nINNER JOIN customer_spend cs ON c.customer_id = cs.customer_id\nWHERE cs.total_spent > (SELECT AVG(total_spent) FROM customer_spend)\nORDER BY cs.total_spent DESC;",
    syntaxExplanation: "One WITH introduces both order_totals and customer_spend separated by a comma. Note there is NO comma before the final SELECT.",
    syntaxBreakdown: [
      { part: "WITH order_totals AS (...),", meaning: "First CTE computes exact spend per non-cancelled order." },
      { part: "customer_spend AS (...)", meaning: "Second CTE aggregates order_totals up to the customer level." },
      { part: "WHERE cs.total_spent > (SELECT AVG(total_spent) FROM customer_spend)", meaning: "Reuses the second CTE inside a scalar threshold check." }
    ],
    examples: [
      {
        title: "Example 1: Average Order Value (AOV) via CTE (Slide 20)",
        sql: "WITH order_totals AS (\n    SELECT o.order_id, SUM(oi.quantity * p.price) AS order_total\n    FROM orders o\n    INNER JOIN order_items oi ON o.order_id = oi.order_id\n    INNER JOIN products p ON oi.product_id = p.product_id\n    WHERE o.status <> 'Cancelled'\n    GROUP BY o.order_id\n)\nSELECT COUNT(*) AS total_orders,\n       SUM(order_total) AS total_revenue,\n       AVG(order_total) AS avg_order_value\nFROM order_totals;",
        sqliteSql: "WITH order_totals AS (\n    SELECT o.order_id, SUM(oi.quantity * p.price) AS order_total\n    FROM orders o\n    INNER JOIN order_items oi ON o.order_id = oi.order_id\n    INNER JOIN products p ON oi.product_id = p.product_id\n    WHERE o.status <> 'Cancelled'\n    GROUP BY o.order_id\n)\nSELECT COUNT(*) AS total_orders,\n       SUM(order_total) AS total_revenue,\n       AVG(order_total) AS avg_order_value\nFROM order_totals;",
        sampleInputNote: "5 non-cancelled orders: 1001 (57500), 1002 (600), 1003 (1800), 1005 (600), 1006 (55300).",
        stepByStep: "1. CTE produces 5 rows (one per order). 2. Outer query computes COUNT=5, SUM=115800, AVG=23160.",
        note: "Cleanest way to compute AOV in SQL."
      },
      {
        title: "Example 2: Monthly Orders & Revenue with COUNT(DISTINCT) (Slide 26)",
        sql: "WITH monthly AS (\n    SELECT strftime('%Y-%m', o.order_date) AS order_month,\n           COUNT(DISTINCT o.order_id) AS total_orders,\n           SUM(oi.quantity * p.price) AS revenue\n    FROM orders o\n    JOIN order_items oi ON o.order_id = oi.order_id\n    JOIN products p ON oi.product_id = p.product_id\n    WHERE o.status <> 'Cancelled'\n    GROUP BY order_month\n)\nSELECT * FROM monthly ORDER BY order_month;",
        sqliteSql: "WITH monthly AS (\n    SELECT strftime('%Y-%m', o.order_date) AS order_month,\n           COUNT(DISTINCT o.order_id) AS total_orders,\n           SUM(oi.quantity * p.price) AS revenue\n    FROM orders o\n    JOIN order_items oi ON o.order_id = oi.order_id\n    JOIN products p ON oi.product_id = p.product_id\n    WHERE o.status <> 'Cancelled'\n    GROUP BY order_month\n)\nSELECT * FROM monthly ORDER BY order_month;",
        sampleInputNote: "May has 3 orders (4 item rows); June has 2 non-cancelled orders (3 item rows).",
        stepByStep: "COUNT(DISTINCT o.order_id) counts 3 in May and 2 in June instead of 4 and 3.",
        note: "Always use COUNT(DISTINCT) when counting parent records after joining child line items."
      }
    ],
    executionExample: "WITH order_totals AS (SELECT o.order_id, SUM(oi.quantity * p.price) AS order_total FROM orders o JOIN order_items oi ON o.order_id = oi.order_id JOIN products p ON oi.product_id = p.product_id WHERE o.status <> 'Cancelled' GROUP BY o.order_id) SELECT order_id, order_total FROM order_totals WHERE order_total > (SELECT AVG(order_total) FROM order_totals) ORDER BY order_id;",
    expectedOutput: {
      columns: ["order_id", "order_total"],
      rows: [[1001, 57500], [1006, 55300]]
    },
    mistakesComparison: [
      {
        mistake: "Writing WITH twice when chaining two CTEs",
        wrongSql: "WITH a AS (SELECT 1 AS x)\nWITH b AS (SELECT x FROM a)\nSELECT * FROM b;",
        fixedSql: "WITH a AS (SELECT 1 AS x),\nb AS (SELECT x FROM a)\nSELECT * FROM b;",
        why: "Only one WITH keyword is allowed per query; separate additional CTEs with commas."
      },
      {
        mistake: "Using COUNT(*) after joining orders to order_items",
        wrongSql: "SELECT strftime('%Y-%m', o.order_date) AS m, COUNT(*) AS orders FROM orders o JOIN order_items oi ON o.order_id = oi.order_id GROUP BY m;",
        fixedSql: "SELECT strftime('%Y-%m', o.order_date) AS m, COUNT(DISTINCT o.order_id) AS orders FROM orders o JOIN order_items oi ON o.order_id = oi.order_id GROUP BY m;",
        why: "Multi-item orders appear multiple times after joining order_items, inflating COUNT(*)."
      }
    ],
    commonMistakes: [
      "Writing WITH twice instead of separating CTEs with commas.",
      "Putting a trailing comma after the last CTE before the final SELECT.",
      "Trying to reference a CTE in a second separate query after a semicolon (a CTE disappears once its query finishes)."
    ],
    takeaways: [
      "CTEs turn complex nested queries into readable, step-by-step building blocks.",
      "Use CTEs whenever you need two-stage aggregation (like Average Order Value) or need to reuse an intermediate result.",
      "Always pair 1-to-many joins with COUNT(DISTINCT parent_id) to avoid join fan-out inflation."
    ],
    confusedConcepts: [
      { pair: "CTE vs Subquery", difference: "Both are scoped to one query; CTEs sit cleanly at the top, can be chained and referenced multiple times, whereas subqueries sit inline inside brackets." },
      { pair: "CTE vs View / Temp Table", difference: "A CTE exists only during one query's execution; a View is saved permanently in the database schema; a Temp Table persists for your session." }
    ],
    realWorld: "Multi-stage financial reporting, marketing funnel conversion pipelines, SaaS MRR/cohort modeling, and executive KPI layers.",
    interviewQuestions: [
      {
        q: "When should you use a CTE instead of a subquery?",
        a: "Use a short subquery for a single simple scalar check (price > (SELECT AVG(price) ...)). Use a CTE when logic has multiple stages, when the same derived table is referenced more than once, or when ranking/window functions need to be filtered in an outer query.",
        sql: "WITH ot AS (SELECT order_id, SUM(quantity) AS units FROM order_items GROUP BY order_id) SELECT * FROM ot WHERE units > 2;"
      },
      {
        q: "Does a CTE persist after the query finishes?",
        a: "No. A CTE is scoped strictly to the single SELECT/INSERT/UPDATE/DELETE statement immediately following it.",
        sql: "WITH top_prod AS (SELECT product_name, price FROM products ORDER BY price DESC LIMIT 1) SELECT * FROM top_prod;"
      }
    ],
    relatedQuestionIds: ["q22", "q25", "q26", "q27", "q28"]
  },

  {
    id: "supp-m1",
    module: "Supplementary Module S1 (Beyond Uploaded PPTX)",
    sourceType: "Supplementary Topic",
    sourceFile: "Previewed as Day 6 on Day 5 Slide 42",
    slides: "Supplementary",
    title: "Conditional Logic (CASE), COALESCE / NULLIF & Set Operations (UNION)",
    level: 3,
    levelName: "Advanced",
    topicTag: "CASE & Set Operations",
    intro: "Add business decision rules directly inside SQL with CASE WHEN, gracefully handle NULLs and division-by-zero with COALESCE and NULLIF, and stack query outputs vertically with UNION, UNION ALL, INTERSECT, and EXCEPT.",
    definition: {
      formal: "CASE provides conditional if-then-else expressions inside SQL; COALESCE/NULLIF handle NULL substitutions safely; and Set Operations (UNION, INTERSECT, EXCEPT) combine row sets vertically from compatible SELECT queries.",
      simple: "CASE WHEN works just like an Excel IF() formula—tagging products as 'Premium', 'Mid-Range', or 'Budget', or counting how many orders were 'Delivered' vs 'Cancelled' in one row. UNION stacks two query results on top of each other like pasting one spreadsheet below another.",
      whyItMatters: "Conditional aggregation (SUM(CASE WHEN ...)) is how analysts calculate conversion rates, churn rates, and pass percentages in a single pass—and COALESCE prevents NULLs from ruining math or UI displays.",
      whenUsed: "Used constantly for customer/price tiering, conversion & SLA rate calculations, zero-division protection, and merging historical + current datasets."
    },
    detailedSections: [
      {
        heading: "1. CASE WHEN & Conditional Aggregation (Pivoting)",
        analogy: "CASE WHEN checks conditions from top to bottom like a staircase—as soon as a step is TRUE, it picks that label and stops checking the rest.",
        explanation: "Always include an ELSE branch (otherwise unmatched rows silently become NULL). Power pattern: conditional counting inside GROUP BY! For example, SUM(CASE WHEN status = 'Delivered' THEN 1 ELSE 0 END) counts Delivered orders, letting you compute Delivered %, Shipped %, and Cancelled % side-by-side in one query.",
        keyTerms: [
          { term: "CASE WHEN ... THEN ... ELSE ... END", desc: "Evaluates conditions top-to-bottom and returns the matching result." },
          { term: "Conditional Aggregation", desc: "Wrapping CASE WHEN inside SUM() or COUNT() to compute segmented KPIs in columns." }
        ]
      },
      {
        heading: "2. COALESCE & NULLIF (Safe NULL & Zero-Division Handling)",
        analogy: "COALESCE is a backup parachute ('Use email; if it's missing, use phone; if that's missing, print N/A'). NULLIF prevents division-by-zero crashes.",
        explanation: "COALESCE(a, b, c) returns the first non-NULL value—crucial after LEFT JOINs so NULL totals become 0 (`COALESCE(SUM(s.revenue), 0)`). NULLIF(a, b) returns NULL if a = b (otherwise returns a), making `revenue / NULLIF(spend, 0)` immune to division-by-zero errors!",
        keyTerms: [
          { term: "COALESCE(val1, val2, ...)", desc: "Returns the first non-NULL expression in the list." },
          { term: "NULLIF(a, b)", desc: "Returns NULL if a equals b—used to prevent divide-by-zero errors." }
        ]
      },
      {
        heading: "3. Vertical Set Operations: UNION, UNION ALL, INTERSECT & EXCEPT",
        analogy: "JOIN glues tables side-by-side (adding columns). UNION stacks tables top-to-bottom (adding rows).",
        explanation: "Every SELECT in a set operation MUST have the same number of columns in compatible order. UNION removes duplicate rows (slower due to sorting/deduping); UNION ALL keeps every row (faster—prefer it when duplicates are impossible or desired). INTERSECT returns rows present in both queries; EXCEPT returns rows in the first query that aren't in the second.",
        keyTerms: [
          { term: "UNION vs UNION ALL", desc: "UNION removes duplicates; UNION ALL keeps all rows without extra sorting overhead." }
        ]
      }
    ],
    definitions: [
      { term: "CASE WHEN", desc: "SQL conditional expression returning different values based on ordered predicates." },
      { term: "COALESCE", desc: "ANSI standard function returning its first non-NULL argument." },
      { term: "UNION / UNION ALL", desc: "Vertically combines two SELECT results with matching column counts." }
    ],
    syntax: "-- 1. Price Tier Classification\nSELECT product_name, price,\n       CASE\n           WHEN price >= 10000 THEN 'Premium'\n           WHEN price >= 1000 THEN 'Mid-Range'\n           ELSE 'Budget'\n       END AS price_tier\nFROM products;\n\n-- 2. Conditional Conversion Rate\nSELECT ROUND(100.0 * SUM(CASE WHEN status = 'Delivered' THEN 1 ELSE 0 END) / COUNT(*), 1) AS delivered_pct\nFROM orders;",
    syntaxExplanation: "CASE evaluates WHEN branches in order and stops at the first TRUE condition. Multiplying by 100.0 forces floating-point division in SQLite/PostgreSQL/SQL Server.",
    syntaxBreakdown: [
      { part: "WHEN price >= 10000 THEN 'Premium'", meaning: "Checked first; Laptop (55000) gets 'Premium' and exits CASE." },
      { part: "ELSE 'Budget' END", meaning: "Fallback value for items < 1000; always close with END." },
      { part: "100.0 * SUM(CASE ...)", meaning: "Avoids integer division truncation (which would turn 4/6 into 0 instead of 66.7%)." }
    ],
    examples: [
      {
        title: "Example 1: Replace Missing Email with COALESCE",
        sql: "SELECT name, COALESCE(email, 'missing@shop.in') AS contact_email\nFROM customers;",
        sqliteSql: "SELECT name, COALESCE(email, 'missing@shop.in') AS contact_email\nFROM customers;",
        sampleInputNote: "Meera Joshi has email = NULL.",
        stepByStep: "For rows 1, 2, 4, 5 COALESCE returns the existing email; for row 3 (Meera), it falls back to 'missing@shop.in'.",
        note: "Works identically across SQLite, MySQL, PostgreSQL, and SQL Server."
      },
      {
        title: "Example 2: Combine Cities & Categories via UNION",
        sql: "SELECT city AS label, 'Customer City' AS source FROM customers\nUNION\nSELECT category AS label, 'Product Category' AS source FROM products;",
        sqliteSql: "SELECT city AS label, 'Customer City' AS source FROM customers\nUNION\nSELECT category AS label, 'Product Category' AS source FROM products;",
        sampleInputNote: "Both SELECTs return 2 columns (label, source).",
        stepByStep: "Stacks unique customer cities and unique product categories into one labeled list.",
        note: "Column headers come from the FIRST SELECT statement."
      }
    ],
    executionExample: "SELECT product_name, price, CASE WHEN price >= 10000 THEN 'Premium' WHEN price >= 1000 THEN 'Mid-Range' ELSE 'Budget' END AS price_tier FROM products;",
    expectedOutput: {
      columns: ["product_name", "price", "price_tier"],
      rows: [["Laptop", 55000, "Premium"], ["Headphones", 2500, "Mid-Range"], ["Notebook", 60, "Budget"], ["Pen Pack", 120, "Budget"], ["Backpack", 1800, "Mid-Range"]]
    },
    mistakesComparison: [
      {
        mistake: "Integer division turning percentages into 0",
        wrongSql: "SELECT ROUND(100 * SUM(CASE WHEN status = 'Delivered' THEN 1 ELSE 0 END) / COUNT(*), 1) FROM orders;",
        fixedSql: "SELECT ROUND(100.0 * SUM(CASE WHEN status = 'Delivered' THEN 1 ELSE 0 END) / COUNT(*), 1) FROM orders;",
        why: "In SQLite/Postgres/SQL Server, integer / integer truncates decimals (400 / 6 = 66 instead of 66.7). Always multiply by 100.0!"
      },
      {
        mistake: "Forgetting ELSE in CASE WHEN",
        wrongSql: "SELECT product_name, CASE WHEN price >= 10000 THEN 'Premium' END AS tier FROM products;",
        fixedSql: "SELECT product_name, CASE WHEN price >= 10000 THEN 'Premium' ELSE 'Standard' END AS tier FROM products;",
        why: "Without ELSE, every product under 10,000 silently receives NULL instead of a clear label."
      }
    ],
    commonMistakes: [
      "Integer division truncation when calculating rates/ratios without 100.0 or CAST AS FLOAT.",
      "Omitting ELSE in CASE WHEN.",
      "Using UNION instead of UNION ALL when duplicates don't exist—wastes sorting time."
    ],
    takeaways: [
      "CASE WHEN inside SUM() lets you calculate conversion rates, pass rates, and churn rates in one query.",
      "Use COALESCE to turn NULLs into 0 or readable labels, and NULLIF(x, 0) to prevent divide-by-zero.",
      "Prefer UNION ALL over UNION unless you specifically need duplicate removal."
    ],
    confusedConcepts: [
      { pair: "UNION vs UNION ALL", difference: "UNION deduplicates combined rows (slower); UNION ALL keeps all rows as-is (faster)." },
      { pair: "JOIN vs UNION", difference: "JOIN combines tables horizontally (more columns by matching keys); UNION combines queries vertically (more rows with identical column shapes)." }
    ],
    realWorld: "Customer tiering (Gold/Silver/Bronze), SLA on-time percentages, marketing ROAS with zero-sale channels, and merging archive + live tables.",
    interviewQuestions: [
      {
        q: "What is the difference between UNION and UNION ALL?",
        a: "UNION removes duplicate rows between the combined result sets (requiring a sort/hash pass), whereas UNION ALL appends every row as-is and is significantly faster.",
        sql: "SELECT city FROM customers UNION ALL SELECT city FROM customers LIMIT 6;"
      },
      {
        q: "How do you compute Delivered %, Cancelled %, and Shipped % in a single SQL query?",
        a: "Use conditional aggregation: SUM(CASE WHEN status = 'Delivered' THEN 1 ELSE 0 END) * 100.0 / COUNT(*).",
        sql: "SELECT ROUND(100.0 * SUM(CASE WHEN status = 'Delivered' THEN 1 ELSE 0 END) / COUNT(*), 1) AS delivered_pct, ROUND(100.0 * SUM(CASE WHEN status = 'Cancelled' THEN 1 ELSE 0 END) / COUNT(*), 1) AS cancelled_pct FROM orders;"
      }
    ],
    relatedQuestionIds: ["q29", "q30", "q41", "q44", "q45"]
  },

  // ==================== LEVEL 4: EXPERT ====================
  {
    id: "supp-m2",
    module: "Supplementary Module S2 (Beyond Uploaded PPTX)",
    sourceType: "Supplementary Topic",
    sourceFile: "Level 4 Expert Curriculum",
    slides: "Supplementary",
    title: "Window Functions: ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD & Running Totals",
    level: 4,
    levelName: "Expert",
    topicTag: "Window Functions",
    intro: "The #1 skill separating intermediate analysts from senior SQL pros: rank rows inside groups, compare today vs yesterday with LAG/LEAD, compute running totals and moving averages, and solve Top-N per group interviews—all without collapsing rows.",
    definition: {
      formal: "A Window Function computes an aggregate, ranking, or offset calculation across a defined 'window' of rows specified by OVER (PARTITION BY ... ORDER BY ... [frame]) while preserving every individual input row.",
      simple: "GROUP BY squashes 100 sales rows into 5 category summary rows—you lose the individual items. A Window Function lets you keep all 100 rows visible while adding an extra column next to each row showing its rank inside its category, the previous month's revenue, or a running total!",
      whyItMatters: "Window functions eliminate messy self-joins and are heavily tested in Data Analyst, Business Analyst, and Data Engineering interviews (Top-N per group, Month-over-Month growth, deduplication, and rolling averages).",
      whenUsed: "Used for leaderboards, Top-N per category/department, MoM/YoY comparisons, cumulative MRR, 7-day moving averages, and deduplicating event logs."
    },
    detailedSections: [
      {
        heading: "1. Anatomy of OVER (PARTITION BY ... ORDER BY ...)",
        analogy: "PARTITION BY is like dividing runners into separate heats by category (Electronics heat, Stationery heat) without merging them. ORDER BY decides who finishes 1st, 2nd, 3rd inside each heat.",
        explanation: "Every window function uses OVER (...). PARTITION BY resets the calculation for each group (optional—omit it to run across the whole table). ORDER BY sets the sequence inside each partition (mandatory for ranking, LAG/LEAD, and running totals).",
        keyTerms: [
          { term: "OVER ()", desc: "Signals a window function rather than a collapsing GROUP BY aggregate." },
          { term: "PARTITION BY", desc: "Splits rows into independent windows without collapsing row count." }
        ]
      },
      {
        heading: "2. Ranking Trio: ROW_NUMBER vs RANK vs DENSE_RANK",
        analogy: "Two athletes tie for 2nd place in the Olympics: ROW_NUMBER breaks the tie arbitrarily (1,2,3,4); RANK gives both Silver and skips 3rd (1,2,2,4); DENSE_RANK gives both Silver and still awards Bronze as 3rd (1,2,2,3).",
        explanation: "For values [100, 90, 90, 80]: ROW_NUMBER() = 1, 2, 3, 4 (always unique—great for deduplication). RANK() = 1, 2, 2, 4 (leaves gaps). DENSE_RANK() = 1, 2, 2, 3 (no gaps—best for 'Top 3 salaries' or '2nd highest salary' interviews!).",
        keyTerms: [
          { term: "DENSE_RANK()", desc: "Assigns identical ranks to ties without leaving gaps in subsequent rank numbers." }
        ]
      },
      {
        heading: "3. Offset Functions (LAG / LEAD) & Window Frames (Moving Averages)",
        analogy: "LAG looks backward over your shoulder at yesterday's row; LEAD peeks forward at tomorrow's row.",
        explanation: "LAG(col, 1) retrieves the previous row's value (NULL on the first row)—making Month-over-Month change as easy as `mrr - LAG(mrr) OVER (ORDER BY billing_month)`. SUM(amount) OVER (ORDER BY dt) computes a running total! Add a frame clause `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` to compute a 3-period rolling average. Remember: you CANNOT put a window function directly in WHERE (window functions execute at Step 5 in SELECT, after WHERE!). Wrap it in a CTE first, then filter in the outer WHERE.",
        keyTerms: [
          { term: "LAG / LEAD", desc: "Reads values from a previous or following row within the ordered window." },
          { term: "ROWS BETWEEN N PRECEDING AND CURRENT ROW", desc: "Defines a sliding window frame for moving averages or rolling sums." }
        ]
      }
    ],
    definitions: [
      { term: "Window Function", desc: "Analytical calculation over related rows via OVER(...) that keeps original row granularity." },
      { term: "PARTITION BY", desc: "Optional grouping inside OVER() that resets ranking/totals per category." },
      { term: "Frame Clause", desc: "ROWS BETWEEN ... specifies exactly how many preceding/following rows enter a rolling calculation." }
    ],
    syntax: "-- Top-1 Product per Category using CTE + Window Function\nWITH ranked_products AS (\n    SELECT product_name, category, price,\n           DENSE_RANK() OVER (PARTITION BY category ORDER BY price DESC) AS rnk\n    FROM products\n)\nSELECT product_name, category, price\nFROM ranked_products\nWHERE rnk = 1;",
    syntaxExplanation: "Because SQL forbids WHERE DENSE_RANK() OVER (...) = 1, we compute the rank inside a CTE first and filter WHERE rnk = 1 in the outer SELECT.",
    syntaxBreakdown: [
      { part: "PARTITION BY category", meaning: "Restarts the ranking at 1 for Electronics, Stationery, and Accessories." },
      { part: "ORDER BY price DESC", meaning: "Puts the highest-priced item in each category at rank 1." },
      { part: "WHERE rnk = 1 (outer query)", meaning: "Filters after the window function has already been computed." }
    ],
    examples: [
      {
        title: "Example 1: Rank Products Within Each Category (Slide / Q31)",
        sql: "SELECT product_name, category, price,\n       RANK() OVER (PARTITION BY category ORDER BY price DESC) AS cat_rank\nFROM products\nORDER BY category ASC, cat_rank ASC;",
        sqliteSql: "SELECT product_name, category, price,\n       RANK() OVER (PARTITION BY category ORDER BY price DESC) AS cat_rank\nFROM products\nORDER BY category ASC, cat_rank ASC;",
        sampleInputNote: "5 products across 3 categories.",
        stepByStep: "1. Partitions into Accessories (1), Electronics (2), Stationery (2). 2. Sorts each partition by price DESC and assigns ranks.",
        note: "All 5 product rows stay visible!"
      },
      {
        title: "Example 2: Running Order Count Over Time",
        sql: "SELECT order_date, order_id,\n       COUNT(*) OVER (ORDER BY order_date, order_id) AS running_orders\nFROM orders;",
        sqliteSql: "SELECT order_date, order_id,\n       COUNT(*) OVER (ORDER BY order_date, order_id) AS running_orders\nFROM orders;",
        sampleInputNote: "6 orders in shop_db.orders.",
        stepByStep: "Orders rows by date + order_id and accumulates 1, 2, 3, 4, 5, 6.",
        note: "Adding order_id breaks ties cleanly so identical dates don't jump together."
      }
    ],
    executionExample: "SELECT product_name, category, price, RANK() OVER (PARTITION BY category ORDER BY price DESC) AS cat_rank FROM products ORDER BY category ASC, cat_rank ASC;",
    expectedOutput: {
      columns: ["product_name", "category", "price", "cat_rank"],
      rows: [["Backpack", "Accessories", 1800, 1], ["Laptop", "Electronics", 55000, 1], ["Headphones", "Electronics", 2500, 2], ["Pen Pack", "Stationery", 120, 1], ["Notebook", "Stationery", 60, 2]]
    },
    mistakesComparison: [
      {
        mistake: "Filtering a window function directly inside WHERE",
        wrongSql: "SELECT product_name, RANK() OVER (ORDER BY price DESC) AS r FROM products WHERE r = 1;",
        fixedSql: "WITH cte AS (SELECT product_name, RANK() OVER (ORDER BY price DESC) AS r FROM products) SELECT * FROM cte WHERE r = 1;",
        why: "Window functions execute during SELECT (Step 5), long after WHERE (Step 2). Always filter window ranks in an outer query or CTE."
      },
      {
        mistake: "Using default RANGE instead of ROWS for running totals with duplicate dates",
        wrongSql: "SELECT order_date, SUM(1) OVER (ORDER BY order_date) FROM orders;",
        fixedSql: "SELECT order_date, order_id, SUM(1) OVER (ORDER BY order_date, order_id) FROM orders;",
        why: "Without a unique tie-breaker (or ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW), tied dates receive the same combined running sum."
      }
    ],
    commonMistakes: [
      "Trying to use window functions inside WHERE or HAVING.",
      "Forgetting ORDER BY inside OVER() when using ROW_NUMBER, RANK, LAG, or LEAD.",
      "Confusing RANK (leaves gaps on ties) with DENSE_RANK (no gaps)."
    ],
    takeaways: [
      "Window functions preserve every row; GROUP BY collapses rows.",
      "Wrap window functions in a CTE whenever you need to filter on the computed rank (Top-N per group).",
      "Use LAG/LEAD for period-over-period diffs and SUM(...) OVER(ORDER BY ...) for running totals."
    ],
    confusedConcepts: [
      { pair: "GROUP BY vs PARTITION BY", difference: "GROUP BY collapses rows into 1 row per group; PARTITION BY computes group values while keeping all detail rows." },
      { pair: "ROW_NUMBER vs RANK vs DENSE_RANK", difference: "On [100,90,90,80]: ROW_NUMBER = 1,2,3,4; RANK = 1,2,2,4; DENSE_RANK = 1,2,2,3." }
    ],
    realWorld: "Top-3 products per category, Month-over-Month SaaS MRR growth, 7-day rolling averages, % share of total revenue, and deduplicating Kafka/webhook event tables.",
    interviewQuestions: [
      {
        q: "How do you deduplicate a table keeping only the most recent record per user?",
        a: "Assign ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY updated_at DESC) inside a CTE, then select WHERE rn = 1.",
        sql: "WITH latest AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC, order_id DESC) AS rn FROM orders) SELECT customer_id, order_id, order_date FROM latest WHERE rn = 1;"
      },
      {
        q: "How do you compute each category's percentage share of total revenue in one query?",
        a: "Compute category revenue in a CTE, then divide by SUM(revenue) OVER () (empty OVER sums across the entire table): ROUND(100.0 * revenue / SUM(revenue) OVER (), 1).",
        sql: "SELECT product_name, price, ROUND(100.0 * price / SUM(price) OVER (), 1) AS catalog_price_share FROM products;"
      }
    ],
    relatedQuestionIds: ["q31", "q32", "q33", "q34", "q37", "q38", "q47"]
  },

  {
    id: "supp-m3",
    module: "Supplementary Module S3 (Beyond Uploaded PPTX)",
    sourceType: "Supplementary Topic",
    sourceFile: "Level 4 Expert Curriculum",
    slides: "Supplementary",
    title: "Recursive CTEs, Views, Transactions (ACID) & Query Optimization",
    level: 4,
    levelName: "Expert",
    topicTag: "Optimization & Recursive CTEs",
    intro: "Level up from writing queries that merely work to writing queries that scale: generate continuous date spines with Recursive CTEs, encapsulate logic with Views, protect financial writes with ACID Transactions, and optimize slow queries with B-Tree Indexes and EXPLAIN QUERY PLAN.",
    definition: {
      formal: "Recursive CTEs iteratively reference themselves to generate sequences or traverse trees; Views store reusable virtual queries; Transactions guarantee atomic ACID state changes; and Indexes are B-Tree data structures that accelerate lookups inspected via EXPLAIN.",
      simple: "Think of a Recursive CTE like climbing stairs one step at a time until the top step. Think of an Index like the alphabetical index at the back of a 1,000-page textbook—instead of flipping every single page (Full Table Scan), you jump straight to page 412!",
      whyItMatters: "On 5 rows, bad SQL takes 1 millisecond. On 50 million rows, a non-SARGable filter or missing index can crash a production database for 10 minutes. Senior engineers and analysts diagnose execution plans proactively.",
      whenUsed: "Used when filling missing dates in dashboards, querying org charts, transferring bank balances safely, and tuning slow BI queries."
    },
    detailedSections: [
      {
        heading: "1. Recursive CTEs (WITH RECURSIVE)",
        analogy: "Like dominoes: you push the first domino (Anchor Member), each domino knocks down the next (Recursive Member), and a stopper (Termination WHERE) stops the chain.",
        explanation: "Every Recursive CTE has two parts joined by UNION ALL: (1) Anchor query (base case, e.g., SELECT 1), and (2) Recursive query referencing the CTE itself with a strict stopping condition (WHERE n < 10). Without the stopping condition, it loops infinitely!",
        keyTerms: [
          { term: "Anchor & Recursive Member", desc: "Initial starting rows + self-referencing step joined via UNION ALL." }
        ]
      },
      {
        heading: "2. Views & ACID Transactions (BEGIN / COMMIT / ROLLBACK)",
        analogy: "A View is a saved query bookmark that always shows fresh data. A Transaction is an ATM cash transfer: both 'deduct from Account A' and 'add to Account B' must succeed together, or BOTH cancel cleanly!",
        explanation: "CREATE VIEW v_name AS SELECT ... saves complex joins as a virtual table (no duplicated storage). Transactions provide ACID guarantees (Atomicity, Consistency, Isolation, Durability): wrap multi-step writes in BEGIN TRANSACTION ... COMMIT, or ROLLBACK if anything fails.",
        keyTerms: [
          { term: "ACID", desc: "Atomicity (all-or-nothing), Consistency, Isolation, Durability for reliable transactions." }
        ]
      },
      {
        heading: "3. B-Tree Indexes, SARGable Predicates & EXPLAIN QUERY PLAN",
        analogy: "If you wrap an indexed phone-book name in a riddle ('Find names whose 3rd letter is R'), the alphabetical index becomes useless and you must read every page!",
        explanation: "Indexes speed up WHERE, JOIN, and ORDER BY by turning O(N) table scans into O(log N) B-Tree lookups—at the cost of extra disk space and slightly slower INSERT/UPDATE writes. Composite indexes follow the Leftmost Prefix Rule: an index on (city, signup_date) helps queries filtering by city alone OR city + signup_date, NOT signup_date alone! SARGable Rule: NEVER wrap an indexed column in a function in WHERE (`YEAR(order_date) = 2024` forces a full scan; rewrite as `order_date >= '2024-01-01' AND order_date < '2025-01-01'`). Inspect any query with `EXPLAIN QUERY PLAN`.",
        keyTerms: [
          { term: "SARGable Predicate", desc: "Search ARGument-able: keeping the column bare on one side of the operator so indexes can be used." },
          { term: "EXPLAIN QUERY PLAN", desc: "SQLite diagnostic showing SCAN (slow full table scan) vs SEARCH USING INDEX (fast lookup)." }
        ]
      }
    ],
    definitions: [
      { term: "Recursive CTE", desc: "Self-referencing CTE using UNION ALL to build sequences, date calendars, or hierarchies." },
      { term: "View", desc: "Saved SQL SELECT query exposed like a virtual table." },
      { term: "B-Tree Index", desc: "Sorted lookup structure accelerating WHERE, JOIN, and ORDER BY operations." },
      { term: "SARGable", desc: "Writing WHERE col >= ... instead of WHERE FUNC(col) = ... so the optimizer uses indexes." }
    ],
    syntax: "-- 1. Recursive Number/Date Spine\nWITH RECURSIVE nums(n) AS (\n    SELECT 1\n    UNION ALL\n    SELECT n + 1 FROM nums WHERE n < 10\n)\nSELECT n FROM nums;\n\n-- 2. Inspect Execution Plan\nEXPLAIN QUERY PLAN\nSELECT * FROM orders WHERE customer_id = 1;",
    syntaxExplanation: "In WITH RECURSIVE, nums starts with n=1, then adds 1+1=2, 2+1=3... stopping when n < 10 is false (n=10 is still produced from n=9).",
    syntaxBreakdown: [
      { part: "SELECT 1", meaning: "Anchor member: seeds the recursion with row n=1." },
      { part: "UNION ALL", meaning: "Appends each recursive step without deduplication overhead." },
      { part: "WHERE n < 10", meaning: "Termination guard preventing infinite recursion." }
    ],
    examples: [
      {
        title: "Example 1: Generate Numbers 1 to 5 (Recursive CTE)",
        sql: "WITH RECURSIVE nums(n) AS (\n    SELECT 1\n    UNION ALL\n    SELECT n + 1 FROM nums WHERE n < 5\n)\nSELECT n FROM nums;",
        sqliteSql: "WITH RECURSIVE nums(n) AS (\n    SELECT 1\n    UNION ALL\n    SELECT n + 1 FROM nums WHERE n < 5\n)\nSELECT n FROM nums;",
        sampleInputNote: "Generates integers dynamically with zero base tables.",
        stepByStep: "Anchor yields 1 → step 1 yields 2 → step 2 yields 3 → step 3 yields 4 → step 4 yields 5 → stops because 5 < 5 is false.",
        note: "Same pattern generates every calendar day in a month!"
      },
      {
        title: "Example 2: Reading EXPLAIN QUERY PLAN on shop_db",
        sql: "EXPLAIN QUERY PLAN\nSELECT * FROM orders WHERE customer_id = 1;",
        sqliteSql: "EXPLAIN QUERY PLAN\nSELECT * FROM orders WHERE customer_id = 1;",
        sampleInputNote: "Checks how SQLite scans orders.",
        stepByStep: "Shows SCAN orders because orders.customer_id has no secondary index yet; searching by PK (WHERE order_id = 1001) shows SEARCH orders USING INTEGER PRIMARY KEY.",
        note: "Try comparing WHERE order_id = 1001 vs WHERE customer_id = 1 in Playground!"
      }
    ],
    executionExample: "WITH RECURSIVE nums(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM nums WHERE n < 5) SELECT n FROM nums;",
    expectedOutput: {
      columns: ["n"],
      rows: [[1], [2], [3], [4], [5]]
    },
    mistakesComparison: [
      {
        mistake: "Non-SARGable function wrapping an indexed date column",
        wrongSql: "SELECT * FROM orders WHERE strftime('%Y', order_date) = '2024';",
        fixedSql: "SELECT * FROM orders WHERE order_date >= '2024-01-01' AND order_date < '2025-01-01';",
        why: "Wrapping order_date in strftime() or YEAR() forces a full table scan even if order_date is indexed."
      },
      {
        mistake: "Leading wildcard in LIKE",
        wrongSql: "SELECT * FROM customers WHERE email LIKE '%@example.com';",
        fixedSql: "SELECT * FROM customers WHERE email LIKE 'asha%';",
        why: "A leading % cannot use a standard B-Tree index; prefix matches ('asha%') can use an index range scan."
      }
    ],
    commonMistakes: [
      "Forgetting the WHERE termination condition in a Recursive CTE.",
      "Over-indexing every column (slows down INSERT/UPDATE/DELETE and bloats storage).",
      "Wrapping WHERE columns in UPPER(), LOWER(), or YEAR() on large indexed tables."
    ],
    takeaways: [
      "Always include a strict termination condition in WITH RECURSIVE.",
      "Keep indexed columns bare in WHERE clauses (SARGable) so the optimizer uses B-Tree index seeks.",
      "Use EXPLAIN QUERY PLAN (or EXPLAIN ANALYZE in PostgreSQL) to prove whether a query scans or seeks."
    ],
    confusedConcepts: [
      { pair: "SCAN vs SEARCH (EXPLAIN)", difference: "SCAN reads every row in the table (O(N)); SEARCH jumps directly via an index/PK (O(log N))." },
      { pair: "View vs Materialized View", difference: "A regular View runs its SELECT live every time it's queried; a Materialized View caches the physical result and must be refreshed." }
    ],
    realWorld: "Filling gaps in daily revenue charts with recursive date calendars, walking employee-manager hierarchies, and reducing slow dashboard load times from 12s to 40ms.",
    interviewQuestions: [
      {
        q: "Why does WHERE YEAR(order_date) = 2024 hurt query performance?",
        a: "Applying a function to order_date makes the predicate non-SARGable, preventing the database from using an index on order_date and forcing a full table scan. Rewrite as order_date >= '2024-01-01' AND order_date < '2025-01-01'.",
        sql: "EXPLAIN QUERY PLAN SELECT * FROM orders WHERE order_date >= '2024-05-01' AND order_date < '2024-06-01';"
      },
      {
        q: "If a composite index exists on (city, signup_date), which queries can use it?",
        a: "Queries filtering by city alone, or by city AND signup_date, can use the index (Leftmost Prefix Rule). A query filtering ONLY by signup_date generally cannot use that composite index efficiently.",
        sql: "EXPLAIN QUERY PLAN SELECT * FROM customers WHERE customer_id = 1;"
      }
    ],
    relatedQuestionIds: ["q36"]
  },

  {
    id: "supp-m4",
    module: "Supplementary Module S4 (Expert Architecture)",
    sourceType: "Supplementary Topic",
    sourceFile: "Level 4 Expert Curriculum",
    slides: "Supplementary",
    title: "Database Normalization (1NF, 2NF, 3NF) & Star Schema Design",
    level: 4,
    levelName: "Expert",
    topicTag: "Database Fundamentals",
    intro: "Understand WHY tables in shop_db are split the way they are: master the three normal forms (1NF, 2NF, 3NF) that prevent update anomalies in transactional apps, and contrast them with Star Schemas used in analytics warehouses.",
    definition: {
      formal: "Normalization is the systematic process of structuring relational tables to minimize data redundancy and eliminate insertion, update, and deletion anomalies through Normal Forms (1NF, 2NF, 3NF); dimensional modeling (Star Schema) intentionally denormalizes into Fact and Dimension tables for fast BI analytics.",
      simple: "Imagine writing a customer's full address and phone number on EVERY single receipt line. If they move, you have to fix 500 receipts—and if you miss one, your data contradicts itself! Normalization says: store each fact in ONE place and link to it with IDs.",
      whyItMatters: "Poorly designed schemas cause duplicate data, impossible edits, and broken joins. Knowing both 3NF (for OLTP apps) and Star Schemas (for OLAP analytics) is essential for senior data roles.",
      whenUsed: "Used when designing new application databases, reviewing schema PRs, or modeling data warehouses in Snowflake, BigQuery, or Redshift."
    },
    detailedSections: [
      {
        heading: "1. First Normal Form (1NF) — Atomic Values, No Repeating Lists",
        analogy: "Don't stuff three comma-separated items ('Laptop, Headphones, Mouse') into one Excel cell!",
        explanation: "A table is in 1NF if every cell holds a single atomic value, every row is unique (has a Primary Key), and there are no repeating column groups (like item_1, item_2, item_3). That's why order_items puts each product on its own row!",
        keyTerms: [
          { term: "1NF", desc: "Atomic values per cell, unique rows, no comma-separated lists or item_1/item_2 columns." }
        ]
      },
      {
        heading: "2. Second Normal Form (2NF) — Full Dependency on the Whole Key",
        analogy: "In a composite key (order_id, product_id), 'quantity' depends on BOTH the order and the product, whereas 'product_name' depends ONLY on product_id.",
        explanation: "A table in 1NF is in 2NF if no non-key column depends on only PART of a composite Primary Key. Storing product_name inside order_items would violate 2NF—so product_name lives in products instead.",
        keyTerms: [
          { term: "2NF", desc: "Eliminates partial dependencies; every non-key attribute depends on the entire Primary Key." }
        ]
      },
      {
        heading: "3. Third Normal Form (3NF) & OLTP vs OLAP Star Schemas",
        analogy: "3NF mantra: 'The key, the whole key, and nothing but the key!'",
        explanation: "3NF eliminates transitive dependencies (when non-key column A determines non-key column B, e.g., storing customer_city inside orders when customer_id → customer_city). Note the trade-off: Operational apps (OLTP) use 3NF to keep writes fast and anomaly-free, whereas Analytics Warehouses (OLAP) often use a Star Schema (one central Fact table like fact_orders surrounded by denormalized Dimension tables like dim_customers, dim_products, dim_date) so BI dashboards need fewer joins.",
        keyTerms: [
          { term: "3NF", desc: "No non-key column depends on another non-key column (eliminates transitive dependencies)." },
          { term: "OLTP vs OLAP Star Schema", desc: "OLTP favors 3NF for clean fast writes; OLAP favors Star Schemas (Fact + Dimension tables) for fast read analytics." }
        ]
      }
    ],
    definitions: [
      { term: "Update Anomaly", desc: "Inconsistency when a repeated fact (e.g., customer city) is updated in some rows but missed in others." },
      { term: "Fact Table", desc: "Central analytics table storing measurable business events/metrics (order_items revenue, quantities) and foreign keys." },
      { term: "Dimension Table", desc: "Descriptive context table (customers, products, calendar dates) joined to a Fact table." }
    ],
    syntax: "-- 3NF Normalized Star/Relational Query in shop_db\nSELECT c.city AS dim_city,\n       p.category AS dim_category,\n       SUM(oi.quantity * p.price) AS fact_revenue\nFROM order_items oi\nJOIN orders o ON oi.order_id = o.order_id\nJOIN customers c ON o.customer_id = c.customer_id\nJOIN products p ON oi.product_id = p.product_id\nWHERE o.status <> 'Cancelled'\nGROUP BY c.city, p.category;",
    syntaxExplanation: "order_items acts as the grain/fact table (one row per item sold), while customers and products serve as clean 3NF dimensions.",
    syntaxBreakdown: [
      { part: "FROM order_items oi", meaning: "Starts at the finest transaction grain (one line item per order)." },
      { part: "JOIN customers / products", meaning: "Pulls descriptive attributes (city, category) without duplicating them." },
      { part: "SUM(oi.quantity * p.price)", meaning: "Aggregates the quantitative metric across dimensions." }
    ],
    examples: [
      {
        title: "Example 1: Why shop_db Separates customers, orders, order_items & products",
        sql: "SELECT o.order_id, c.name, p.product_name, oi.quantity, p.price\nFROM orders o\nJOIN customers c ON o.customer_id = c.customer_id\nJOIN order_items oi ON o.order_id = oi.order_id\nJOIN products p ON oi.product_id = p.product_id\nORDER BY o.order_id;",
        sqliteSql: "SELECT o.order_id, c.name, p.product_name, oi.quantity, p.price\nFROM orders o\nJOIN customers c ON o.customer_id = c.customer_id\nJOIN order_items oi ON o.order_id = oi.order_id\nJOIN products p ON oi.product_id = p.product_id\nORDER BY o.order_id;",
        sampleInputNote: "4 normalized tables stitched together at query time.",
        stepByStep: "If Asha Verma moves cities, we update 1 row in customers instead of every order line item.",
        note: "Zero duplicated customer addresses or product prices across orders."
      }
    ],
    executionExample: "SELECT c.city, p.category, SUM(oi.quantity * p.price) AS revenue FROM order_items oi JOIN orders o ON oi.order_id = o.order_id JOIN customers c ON o.customer_id = c.customer_id JOIN products p ON oi.product_id = p.product_id WHERE o.status <> 'Cancelled' GROUP BY c.city, p.category ORDER BY revenue DESC;",
    expectedOutput: {
      columns: ["city", "category", "revenue"],
      rows: [["Kanpur", "Electronics", 57500], ["Lucknow", "Electronics", 55000], ["Kanpur", "Accessories", 1800], ["Lucknow", "Stationery", 900], ["Kanpur", "Stationery", 600]]
    },
    mistakesComparison: [
      {
        mistake: "Storing comma-separated product IDs in one orders column (violates 1NF)",
        wrongSql: "-- Anti-pattern: orders(order_id=1001, product_ids='101,102')",
        fixedSql: "SELECT order_id, product_id, quantity FROM order_items WHERE order_id = 1001;",
        why: "Comma-separated lists cannot use Foreign Keys, cannot join cleanly, and cannot easily sum prices."
      }
    ],
    commonMistakes: [
      "Storing comma-separated lists or repeating columns (item1, item2) instead of child rows.",
      "Over-normalizing analytics warehouses into 20+ tiny tables when a clean Star Schema is needed for BI performance."
    ],
    takeaways: [
      "1NF = atomic values; 2NF = no partial key dependency; 3NF = no transitive non-key dependency.",
      "OLTP databases optimize for 3NF write integrity; OLAP warehouses optimize for Star Schema read speed.",
      "Always identify the 'grain' (what one row represents) before writing joins."
    ],
    confusedConcepts: [
      { pair: "Normalization vs Denormalization", difference: "Normalization splits tables to eliminate redundancy (best for OLTP); Denormalization intentionally combines read-heavy tables to reduce joins (best for OLAP)." }
    ],
    realWorld: "Designing e-commerce backends, banking ledgers, and Snowflake/BigQuery dimensional models for Tableau/Power BI.",
    interviewQuestions: [
      {
        q: "Explain 1NF, 2NF, and 3NF in simple terms.",
        a: "1NF: each cell has one single value (no comma lists). 2NF: every non-key column depends on the WHOLE primary key (not half of a composite key). 3NF: non-key columns depend ONLY on the primary key, not on other non-key columns ('the key, the whole key, and nothing but the key').",
        sql: "SELECT * FROM order_items LIMIT 5;"
      },
      {
        q: "When is denormalization acceptable?",
        a: "In read-heavy analytics warehouses (Star Schemas) or snapshots (e.g., storing unit_price_at_purchase inside order_items so historical receipts don't change when the catalog price rises!).",
        sql: "SELECT oi.order_id, p.product_name, oi.quantity, p.price FROM order_items oi JOIN products p ON oi.product_id = p.product_id;"
      }
    ],
    relatedQuestionIds: ["q19", "q43", "q47"]
  },

  // ==================== LEVEL 5: INTERVIEW PREPARATION ====================
  {
    id: "int-m1",
    module: "Level 5: Interview Preparation & Problem-Solving Patterns",
    sourceType: "Supplementary Topic",
    sourceFile: "Level 5 Career Readiness Playbook",
    slides: "Interview Playbook",
    title: "SQL Interview Mastery: Top Patterns, Tricky Traps & Walkthroughs",
    level: 5,
    levelName: "Interview",
    topicTag: "Window Functions",
    intro: "Prepare systematically for Data Analyst, Business Analyst, and SQL Developer technical rounds. Master the 6 recurring interview patterns—Top-N per Group, Cohort & Retention, Funnel Conversion %, Consecutive Streaks, Self-Join / Deduplication, and NULL/Join traps.",
    definition: {
      formal: "Technical SQL interviews evaluate your ability to translate ambiguous business prompts into bug-free, edge-case-safe SQL queries—handling ties, NULLs, zero-activity records, and join multiplication accurately.",
      simple: "Interviews rarely test memorized syntax; they test whether you catch the traps! Will you remember COALESCE for zero-revenue campaigns? Will you use DENSE_RANK instead of LIMIT 1 when two employees tie for highest salary? This module gives you the exact playbook.",
      whyItMatters: "A single missed edge case—like forgetting COUNT(DISTINCT) after a line-item join, or using COUNT(*) after a LEFT JOIN—often separates 'pass' from 'reject' in live SQL coding screens.",
      whenUsed: "Used in live SQL coding screens, take-home business case studies, and system-design / optimization discussions."
    },
    detailedSections: [
      {
        heading: "1. Pattern 1: Second Highest / Top-N per Group (Handling Ties!)",
        analogy: "Never ask 'Who is row #2?' when two people might tie for #1!",
        explanation: "Using ORDER BY salary DESC LIMIT 1 OFFSET 1 fails if two employees tie for the top salary. Instead, use DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY base_salary DESC) inside a CTE and filter WHERE rnk = 2 (or rnk <= 3 for Top 3). For a single table without groups, `SELECT MAX(salary) FROM salaries WHERE salary < (SELECT MAX(salary) FROM salaries)` also handles ties cleanly.",
        keyTerms: [
          { term: "Tie-Safe Top-N", desc: "Always ask the interviewer: 'Should ties share the same rank?' Usually DENSE_RANK() is safest." }
        ]
      },
      {
        heading: "2. Pattern 2: Funnel Conversion, ROAS & Zero-Match Preservation",
        analogy: "If LinkedIn Ads spent ₹22,000 and generated ₹0 sales, hiding LinkedIn from your ROAS report makes your marketing look artificially good!",
        explanation: "Always start from the full table (campaigns, customers, doctors) and LEFT JOIN downstream events (sales, orders, appointments), wrapping sums in COALESCE(SUM(...), 0). Compute rates with 100.0 * SUM(CASE WHEN ... THEN 1 ELSE 0 END) / COUNT(*).",
        keyTerms: [
          { term: "Zero-Preservation Pattern", desc: "LEFT JOIN + COALESCE(SUM(...), 0) + COUNT(right.pk) ensures inactive items appear with 0 instead of vanishing." }
        ]
      },
      {
        heading: "3. Pattern 3: % Share of Total, Running Totals & MoM Growth",
        analogy: "Instead of running two queries (one for each category, one for the grand total) and dividing in Excel, let OVER () calculate the grand total right next to each row.",
        explanation: "Combine a CTE (for per-category or per-month totals) with Window Functions: `ROUND(100.0 * rev / SUM(rev) OVER (), 1)` for share of total, and `mrr - LAG(mrr) OVER (ORDER BY month)` for Month-over-Month change.",
        keyTerms: [
          { term: "SUM(x) OVER ()", desc: "Empty OVER() computes the grand total across all rows without collapsing the table." }
        ]
      },
      {
        heading: "4. The 5-Point Interview Checklist Before Submitting Any Query",
        analogy: "Pilots run a pre-flight checklist every time—even after 10,000 flights.",
        explanation: "Before saying 'I am done' in an interview, verify: (1) Did I clarify whether Cancelled/Refunded rows should be excluded? (2) Could NULLs break NOT IN, =, or AVG? (3) Could a 1-to-many join inflate COUNT(*)? (4) Did I use 1.0 * to prevent integer division? (5) Are ties and zero-count entities handled?",
        keyTerms: [
          { term: "Edge-Case Audit", desc: "Checking NULLs, ties, duplicates, integer division, and excluded statuses." }
        ]
      }
    ],
    definitions: [
      { term: "Gaps & Islands / Streaks", desc: "Finding consecutive days/months by comparing a date minus ROW_NUMBER() OVER (ORDER BY dt)." },
      { term: "Self-Join", desc: "Joining a table to itself (e.g., employee → manager, or same-day transactions)." },
      { term: "Cohort / Retention", desc: "Grouping users by signup month and measuring repeat activity in subsequent months." }
    ],
    syntax: "-- Interview Pattern: 2nd Highest Salary per Department (Tie-Safe)\nWITH ranked AS (\n    SELECT d.dept_name, e.emp_name, s.base_salary,\n           DENSE_RANK() OVER (PARTITION BY d.dept_id ORDER BY s.base_salary DESC) AS rnk\n    FROM departments d\n    JOIN employees e ON d.dept_id = e.dept_id\n    JOIN salaries s ON e.emp_id = s.emp_id\n)\nSELECT dept_name, emp_name, base_salary\nFROM ranked\nWHERE rnk = 2;",
    syntaxExplanation: "Using DENSE_RANK() ensures that if two engineers tie at #1, the next distinct salary still gets rnk = 2.",
    syntaxBreakdown: [
      { part: "PARTITION BY d.dept_id", meaning: "Ranks salaries independently inside each department." },
      { part: "DENSE_RANK()", meaning: "Avoids skipping rank 2 if two people tie for rank 1." },
      { part: "WHERE rnk = 2", meaning: "Extracts the second-highest salary tier per department." }
    ],
    examples: [
      {
        title: "Example 1: % Revenue Share by Category on shop_db",
        sql: "WITH cat_rev AS (\n    SELECT p.category, SUM(oi.quantity * p.price) AS revenue\n    FROM orders o\n    JOIN order_items oi ON o.order_id = oi.order_id\n    JOIN products p ON oi.product_id = p.product_id\n    WHERE o.status <> 'Cancelled'\n    GROUP BY p.category\n)\nSELECT category, revenue,\n       ROUND(100.0 * revenue / SUM(revenue) OVER (), 1) AS share_pct\nFROM cat_rev\nORDER BY revenue DESC;",
        sqliteSql: "WITH cat_rev AS (\n    SELECT p.category, SUM(oi.quantity * p.price) AS revenue\n    FROM orders o\n    JOIN order_items oi ON o.order_id = oi.order_id\n    JOIN products p ON oi.product_id = p.product_id\n    WHERE o.status <> 'Cancelled'\n    GROUP BY p.category\n)\nSELECT category, revenue,\n       ROUND(100.0 * revenue / SUM(revenue) OVER (), 1) AS share_pct\nFROM cat_rev\nORDER BY revenue DESC;",
        sampleInputNote: "Non-cancelled shop_db total revenue = 115,800.",
        stepByStep: "1. CTE sums revenue per category. 2. SUM(revenue) OVER () gives 115,800 across all rows. 3. Electronics = 97.2%, Accessories = 1.6%, Stationery = 1.3%.",
        note: "Classic Product/Business Analyst interview question!"
      },
      {
        title: "Example 2: Same-Query Customer Order & Spend Summary (Including 0s)",
        sql: "SELECT c.name,\n       COUNT(DISTINCT o.order_id) AS orders_count,\n       COALESCE(SUM(oi.quantity * p.price), 0) AS total_spent\nFROM customers c\nLEFT JOIN orders o ON c.customer_id = o.customer_id AND o.status <> 'Cancelled'\nLEFT JOIN order_items oi ON o.order_id = oi.order_id\nLEFT JOIN products p ON oi.product_id = p.product_id\nGROUP BY c.customer_id, c.name\nORDER BY total_spent DESC, c.name ASC;",
        sqliteSql: "SELECT c.name,\n       COUNT(DISTINCT o.order_id) AS orders_count,\n       COALESCE(SUM(oi.quantity * p.price), 0) AS total_spent\nFROM customers c\nLEFT JOIN orders o ON c.customer_id = o.customer_id AND o.status <> 'Cancelled'\nLEFT JOIN order_items oi ON o.order_id = oi.order_id\nLEFT JOIN products p ON oi.product_id = p.product_id\nGROUP BY c.customer_id, c.name\nORDER BY total_spent DESC, c.name ASC;",
        sampleInputNote: "Combines LEFT JOIN + ON filter + COUNT(DISTINCT) + COALESCE.",
        stepByStep: "Meera Joshi (only Cancelled order) and Priya Nair (0 orders) both remain in the output with orders_count = 0 and total_spent = 0!",
        note: "Demonstrates 4 senior SQL best practices in one query."
      }
    ],
    executionExample: "WITH cat_rev AS (SELECT p.category, SUM(oi.quantity * p.price) AS revenue FROM orders o JOIN order_items oi ON o.order_id = oi.order_id JOIN products p ON oi.product_id = p.product_id WHERE o.status <> 'Cancelled' GROUP BY p.category) SELECT category, revenue, ROUND(100.0 * revenue / SUM(revenue) OVER (), 1) AS share_pct FROM cat_rev ORDER BY revenue DESC;",
    expectedOutput: {
      columns: ["category", "revenue", "share_pct"],
      rows: [["Electronics", 112500, 97.2], ["Accessories", 1800, 1.6], ["Stationery", 1500, 1.3]]
    },
    mistakesComparison: [
      {
        mistake: "Using LIMIT 1 OFFSET 1 for '2nd highest price' without tie handling",
        wrongSql: "SELECT price FROM products ORDER BY price DESC LIMIT 1 OFFSET 1;",
        fixedSql: "WITH r AS (SELECT price, DENSE_RANK() OVER (ORDER BY price DESC) AS dr FROM products) SELECT DISTINCT price FROM r WHERE dr = 2;",
        why: "If two products tie for the highest price, OFFSET 1 wrongly returns the tied #1 price instead of the true 2nd highest."
      }
    ],
    commonMistakes: [
      "Jumping straight into coding without clarifying edge cases (ties, cancelled orders, NULLs).",
      "Forgetting to group by customer_id alongside customer name (two different customers can share the same name!)."
    ],
    takeaways: [
      "Group by unique IDs (c.customer_id, c.name) rather than just names—two customers can share a name!",
      "Always test edge cases: empty/zero matches (LEFT JOIN + COALESCE), ties (DENSE_RANK), and integer division (100.0 *).",
      "Use the Interview Preparation hub and Timed Assessment to practice under real interview time pressure."
    ],
    confusedConcepts: [
      { pair: "GROUP BY name vs GROUP BY id, name", difference: "Two distinct people named 'Rahul Singh' would merge into one row if you only GROUP BY name; always include the Primary Key!" }
    ],
    realWorld: "Data Analyst, Business Analyst, Analytics Engineer, and Data Scientist SQL technical interviews and case rounds.",
    interviewQuestions: [
      {
        q: "Why should you GROUP BY c.customer_id, c.name instead of just GROUP BY c.name?",
        a: "Two different customers can share the exact same name! Grouping only by name merges their spend together into one corrupted row. Including customer_id keeps each person separate.",
        sql: "SELECT c.customer_id, c.name, COUNT(o.order_id) AS orders FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id GROUP BY c.customer_id, c.name;"
      },
      {
        q: "How do you find customers who placed orders in BOTH May 2024 and June 2024?",
        a: "Filter May–June orders, GROUP BY customer_id, and check HAVING COUNT(DISTINCT strftime('%Y-%m', order_date)) = 2 (or use INTERSECT).",
        sql: "SELECT c.name FROM customers c JOIN orders o ON c.customer_id = o.customer_id WHERE o.order_date BETWEEN '2024-05-01' AND '2024-06-30' GROUP BY c.customer_id, c.name HAVING COUNT(DISTINCT strftime('%Y-%m', o.order_date)) = 2;"
      }
    ],
    relatedQuestionIds: ["q39", "q43", "q45", "q47", "q48"]
  }
];
