const QUESTIONS = [
  {
    "id": "q49",
    "title": "Explore All Tables in Online Shop DB",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Very Easy",
    "difficultyOrder": 1,
    "topic": "Database Fundamentals",
    "topicModuleId": "day1-m1",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 10,
    "sourceRef": "Day 1, Slide 8",
    "statement": "List the names of all user tables in shop_db from sqlite_master (excluding internal sqlite_% tables), sorted alphabetically.",
    "context": "Before writing queries on a new database, analysts list every available table.",
    "tables": [],
    "constraints": "Query sqlite_master where type = 'table' and name NOT LIKE 'sqlite_%', alias as table_name, sort ASC.",
    "orderMatters": true,
    "requiredKeywords": [
      "SELECT",
      "FROM"
    ],
    "hint": "SELECT name AS table_name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name ASC;",
    "explanation": "sqlite_master stores SQLite's database catalog. Filtering type='table' and excluding internal sqlite_% tables reveals all 7 tables in shop_db.",
    "solutionSql": "SELECT name AS table_name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name ASC;",
    "expectedPreview": {
      "columns": [
        "table_name"
      ],
      "rows": [
        [
          "customers"
        ],
        [
          "employees"
        ],
        [
          "order_items"
        ],
        [
          "orders"
        ],
        [
          "products"
        ],
        [
          "staging_customers"
        ]
      ],
      "totalRows": 7
    }
  },
  {
    "id": "q50",
    "title": "Inspect Customers Table Structure (PRAGMA)",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Very Easy",
    "difficultyOrder": 1,
    "topic": "Database Fundamentals",
    "topicModuleId": "day1-m1",
    "db": "ecommerce_db",
    "domain": "E-Commerce & Retail",
    "marks": 10,
    "sourceRef": "Day 1, Slide 8–9",
    "statement": "Inspect the column definitions of the customers table in ecommerce_db using PRAGMA table_info(customers).",
    "context": "Understanding column names, data types, and which column is the Primary Key prevents query errors.",
    "tables": [
      "customers"
    ],
    "constraints": "Run PRAGMA table_info(customers); directly.",
    "orderMatters": true,
    "requiredKeywords": [
      "PRAGMA"
    ],
    "hint": "PRAGMA table_info(customers);",
    "explanation": "PRAGMA table_info(table_name) returns one row per column showing cid, name, type, notnull, dflt_value, and pk (1 marks the Primary Key).",
    "solutionSql": "PRAGMA table_info(customers);",
    "expectedPreview": {
      "columns": [
        "cid",
        "name",
        "type",
        "notnull",
        "dflt_value",
        "pk"
      ],
      "rows": [
        [
          0,
          "customer_id",
          "INT",
          0,
          null,
          1
        ],
        [
          1,
          "full_name",
          "VARCHAR(100)",
          1,
          null,
          0
        ],
        [
          2,
          "email",
          "VARCHAR(100)",
          0,
          null,
          0
        ],
        [
          3,
          "city",
          "VARCHAR(50)",
          0,
          null,
          0
        ],
        [
          4,
          "segment",
          "VARCHAR(30)",
          0,
          null,
          0
        ],
        [
          5,
          "signup_date",
          "DATE",
          0,
          null,
          0
        ]
      ],
      "totalRows": 6
    }
  },
  {
    "id": "q51",
    "title": "Verify Primary Key Uniqueness on Customers",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Easy",
    "difficultyOrder": 2,
    "topic": "Database Fundamentals",
    "topicModuleId": "day1-m1",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 10,
    "sourceRef": "Day 1, Slide 9",
    "statement": "Return total_rows (COUNT(*)) and unique_pks (COUNT(DISTINCT customer_id)) from customers to prove customer_id has no duplicates.",
    "context": "A valid Primary Key must uniquely identify every row in its table.",
    "tables": [
      "customers"
    ],
    "constraints": "Return 2 columns: total_rows, unique_pks.",
    "orderMatters": false,
    "requiredKeywords": [
      "COUNT",
      "DISTINCT"
    ],
    "hint": "SELECT COUNT(*) AS total_rows, COUNT(DISTINCT customer_id) AS unique_pks FROM customers;",
    "explanation": "Comparing total_rows against COUNT(DISTINCT pk) is a quick data-quality check confirming Primary Key uniqueness.",
    "solutionSql": "SELECT COUNT(*) AS total_rows, COUNT(DISTINCT customer_id) AS unique_pks FROM customers;",
    "expectedPreview": {
      "columns": [
        "total_rows",
        "unique_pks"
      ],
      "rows": [
        [
          5,
          5
        ]
      ],
      "totalRows": 1
    }
  },
  {
    "id": "q52",
    "title": "Explore All Tables in Banking DB",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Easy",
    "difficultyOrder": 2,
    "topic": "Database Fundamentals",
    "topicModuleId": "day1-m1",
    "db": "banking_db",
    "domain": "Banking & Finance",
    "marks": 10,
    "sourceRef": "Day 1, Slide 8",
    "statement": "List all user tables in banking_db (column aliased as table_name), sorted alphabetically.",
    "context": "Inspect the schema inventory of the Banking & Finance database before auditing accounts and loans.",
    "tables": [],
    "constraints": "Query sqlite_master where type = 'table' and name NOT LIKE 'sqlite_%'.",
    "orderMatters": true,
    "requiredKeywords": [
      "SELECT"
    ],
    "hint": "SELECT name AS table_name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name ASC;",
    "explanation": "Returns all 6 tables in banking_db (accounts, branches, customers, loans, payments, transactions).",
    "solutionSql": "SELECT name AS table_name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name ASC;",
    "expectedPreview": {
      "columns": [
        "table_name"
      ],
      "rows": [
        [
          "accounts"
        ],
        [
          "branches"
        ],
        [
          "customers"
        ],
        [
          "loans"
        ],
        [
          "payments"
        ],
        [
          "transactions"
        ]
      ],
      "totalRows": 6
    }
  },
  {
    "id": "q53",
    "title": "Inspect Foreign Key Constraints on Orders",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Medium",
    "difficultyOrder": 3,
    "topic": "Database Fundamentals",
    "topicModuleId": "day1-m1",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 15,
    "sourceRef": "Day 1, Slide 9",
    "statement": "Inspect the Foreign Key definitions on the orders table using PRAGMA foreign_key_list(orders).",
    "context": "Database engineers verify which parent table and column a child table's Foreign Key references.",
    "tables": [
      "orders"
    ],
    "constraints": "Run PRAGMA foreign_key_list(orders);.",
    "orderMatters": true,
    "requiredKeywords": [
      "PRAGMA"
    ],
    "hint": "PRAGMA foreign_key_list(orders);",
    "explanation": "PRAGMA foreign_key_list inspects the child-to-parent link, showing that orders.customer_id references customers.customer_id.",
    "solutionSql": "PRAGMA foreign_key_list(orders);",
    "expectedPreview": {
      "columns": [
        "id",
        "seq",
        "table",
        "from",
        "to",
        "on_update",
        "on_delete",
        "match"
      ],
      "rows": [
        [
          0,
          0,
          "customers",
          "customer_id",
          "customer_id",
          "NO ACTION",
          "NO ACTION",
          "NONE"
        ]
      ],
      "totalRows": 1
    }
  },
  {
    "id": "q54",
    "title": "Inspect Columns & Types of HR Salaries Table",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Medium",
    "difficultyOrder": 3,
    "topic": "Database Fundamentals",
    "topicModuleId": "day1-m1",
    "db": "hr_db",
    "domain": "Human Resources",
    "marks": 15,
    "sourceRef": "Day 1, Slide 8–9",
    "statement": "Use PRAGMA table_info(salaries) to display the column metadata of the salaries table in hr_db.",
    "context": "Verify numeric column types and Primary Key setup before analyzing compensation.",
    "tables": [
      "salaries"
    ],
    "constraints": "Run PRAGMA table_info(salaries);.",
    "orderMatters": true,
    "requiredKeywords": [
      "PRAGMA"
    ],
    "hint": "PRAGMA table_info(salaries);",
    "explanation": "Shows salary_id (pk=1), emp_id, base_salary, bonus, and effective_date.",
    "solutionSql": "PRAGMA table_info(salaries);",
    "expectedPreview": {
      "columns": [
        "cid",
        "name",
        "type",
        "notnull",
        "dflt_value",
        "pk"
      ],
      "rows": [
        [
          0,
          "salary_id",
          "INT",
          0,
          null,
          1
        ],
        [
          1,
          "emp_id",
          "INT",
          0,
          null,
          0
        ],
        [
          2,
          "base_salary",
          "DECIMAL(10,2)",
          0,
          null,
          0
        ],
        [
          3,
          "bonus",
          "DECIMAL(10,2)",
          0,
          null,
          0
        ],
        [
          4,
          "effective_date",
          "DATE",
          0,
          null,
          0
        ]
      ],
      "totalRows": 5
    }
  },
  {
    "id": "q55",
    "title": "Trace Parent-Child Customer Order Keys",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Intermediate",
    "difficultyOrder": 4,
    "topic": "Database Fundamentals",
    "topicModuleId": "day1-m1",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 15,
    "sourceRef": "Day 1, Slide 9 & 17",
    "statement": "Show order_id, customer_id (FK), customer name (from parent customers), and order_date, ordered by order_id ASC.",
    "context": "Demonstrates how orders.customer_id (Foreign Key) connects every child order back to its parent customer record.",
    "tables": [
      "orders",
      "customers"
    ],
    "constraints": "Join orders o and customers c on o.customer_id = c.customer_id.",
    "orderMatters": true,
    "requiredKeywords": [
      "JOIN"
    ],
    "hint": "SELECT o.order_id, o.customer_id, c.name, o.order_date FROM orders o JOIN customers c ON o.customer_id = c.customer_id ORDER BY o.order_id;",
    "explanation": "Because every orders.customer_id matches a customers.customer_id Primary Key, each order resolves cleanly to its owner.",
    "solutionSql": "SELECT o.order_id, o.customer_id, c.name, o.order_date FROM orders o JOIN customers c ON o.customer_id = c.customer_id ORDER BY o.order_id;",
    "expectedPreview": {
      "columns": [
        "order_id",
        "customer_id",
        "name",
        "order_date"
      ],
      "rows": [
        [
          1001,
          1,
          "Asha Verma",
          "2024-05-01"
        ],
        [
          1002,
          2,
          "Rahul Singh",
          "2024-05-03"
        ],
        [
          1003,
          1,
          "Asha Verma",
          "2024-05-10"
        ],
        [
          1004,
          3,
          "Meera Joshi",
          "2024-06-01"
        ],
        [
          1005,
          4,
          "Imran Khan",
          "2024-06-15"
        ],
        [
          1006,
          2,
          "Rahul Singh",
          "2024-06-20"
        ]
      ],
      "totalRows": 6
    }
  },
  {
    "id": "q56",
    "title": "Explore Bridge Table Line Items (order_items)",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Intermediate",
    "difficultyOrder": 4,
    "topic": "Database Fundamentals",
    "topicModuleId": "day1-m1",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 15,
    "sourceRef": "Day 1, Slide 18 & 23",
    "statement": "From the bridge table order_items, return item_id, order_id, product_name, and quantity for order_id IN (1001, 1006), ordered by item_id ASC.",
    "context": "Bridge tables resolve many-to-many relationships between orders and products by holding two Foreign Keys.",
    "tables": [
      "order_items",
      "products"
    ],
    "constraints": "Join order_items and products on product_id.",
    "orderMatters": true,
    "requiredKeywords": [
      "JOIN",
      "WHERE"
    ],
    "hint": "SELECT oi.item_id, oi.order_id, p.product_name, oi.quantity FROM order_items oi JOIN products p ON oi.product_id = p.product_id WHERE oi.order_id IN (1001, 1006) ORDER BY oi.item_id;",
    "explanation": "order_items links each order_id to multiple product_ids while storing quantity per line item.",
    "solutionSql": "SELECT oi.item_id, oi.order_id, p.product_name, oi.quantity FROM order_items oi JOIN products p ON oi.product_id = p.product_id WHERE oi.order_id IN (1001, 1006) ORDER BY oi.item_id;",
    "expectedPreview": {
      "columns": [
        "item_id",
        "order_id",
        "product_name",
        "quantity"
      ],
      "rows": [
        [
          1,
          1001,
          "Laptop",
          1
        ],
        [
          2,
          1001,
          "Headphones",
          1
        ],
        [
          7,
          1006,
          "Laptop",
          1
        ],
        [
          8,
          1006,
          "Notebook",
          5
        ]
      ],
      "totalRows": 4
    }
  },
  {
    "id": "q57",
    "title": "Resolve Many-to-Many Student Course Enrollments",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Hard",
    "difficultyOrder": 5,
    "topic": "Database Fundamentals",
    "topicModuleId": "day1-m1",
    "db": "education_db",
    "domain": "Education",
    "marks": 20,
    "sourceRef": "Day 1, Slide 18",
    "statement": "Using the enrollments bridge table, return enroll_id, student_name, and course_name for batch '2024-A', ordered by enroll_id ASC.",
    "context": "Students can enroll in many courses and courses hold many students; enrollments connects both parent tables.",
    "tables": [
      "enrollments",
      "students",
      "courses"
    ],
    "constraints": "Join enrollments → students → courses and filter s.batch = '2024-A'.",
    "orderMatters": true,
    "requiredKeywords": [
      "JOIN",
      "WHERE"
    ],
    "hint": "SELECT e.enroll_id, s.student_name, c.course_name FROM enrollments e JOIN students s ON e.student_id = s.student_id JOIN courses c ON e.course_id = c.course_id WHERE s.batch = '2024-A' ORDER BY e.enroll_id;",
    "explanation": "Joining through the bridge table expands each enrollment Foreign Key pair into human-readable student and course names.",
    "solutionSql": "SELECT e.enroll_id, s.student_name, c.course_name FROM enrollments e JOIN students s ON e.student_id = s.student_id JOIN courses c ON e.course_id = c.course_id WHERE s.batch = '2024-A' ORDER BY e.enroll_id;",
    "expectedPreview": {
      "columns": [
        "enroll_id",
        "student_name",
        "course_name"
      ],
      "rows": [
        [
          1,
          "Anil Kumar",
          "SQL & Databases"
        ],
        [
          2,
          "Anil Kumar",
          "Python for Data"
        ],
        [
          3,
          "Bhavna Singh",
          "SQL & Databases"
        ],
        [
          4,
          "Bhavna Singh",
          "Business Analytics"
        ],
        [
          5,
          "Chetan Rao",
          "SQL & Databases"
        ],
        [
          6,
          "Chetan Rao",
          "Python for Data"
        ]
      ],
      "totalRows": 6
    }
  },
  {
    "id": "q58",
    "title": "Audit Referential Links Across Orders & Payments",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Advanced",
    "difficultyOrder": 6,
    "topic": "Database Fundamentals",
    "topicModuleId": "day1-m1",
    "db": "ecommerce_db",
    "domain": "E-Commerce & Retail",
    "marks": 20,
    "sourceRef": "Day 1, Slide 9 & 22",
    "statement": "Show order_id, status, payment_method, and payment_status for every order by joining orders and payments on order_id, ordered by order_id ASC.",
    "context": "Confirm 1-to-1 referential integrity between orders and payments in the retail database.",
    "tables": [
      "orders",
      "payments"
    ],
    "constraints": "Use LEFT JOIN from orders to payments on order_id.",
    "orderMatters": true,
    "requiredKeywords": [
      "JOIN"
    ],
    "hint": "SELECT o.order_id, o.status, p.payment_method, p.payment_status FROM orders o LEFT JOIN payments p ON o.order_id = p.order_id ORDER BY o.order_id;",
    "explanation": "Every order_id links to its payment record via payments.order_id Foreign Key, showing Completed vs Refunded status.",
    "solutionSql": "SELECT o.order_id, o.status, p.payment_method, p.payment_status FROM orders o LEFT JOIN payments p ON o.order_id = p.order_id ORDER BY o.order_id;",
    "expectedPreview": {
      "columns": [
        "order_id",
        "status",
        "payment_method",
        "payment_status"
      ],
      "rows": [
        [
          2001,
          "Delivered",
          "Credit Card",
          "Completed"
        ],
        [
          2002,
          "Delivered",
          "UPI",
          "Completed"
        ],
        [
          2003,
          "Cancelled",
          "Credit Card",
          "Refunded"
        ],
        [
          2004,
          "Delivered",
          "UPI",
          "Completed"
        ],
        [
          2005,
          "Delivered",
          "Net Banking",
          "Completed"
        ],
        [
          2006,
          "Delivered",
          "Credit Card",
          "Completed"
        ]
      ],
      "totalRows": 11
    }
  },
  {
    "id": "q59",
    "title": "Create Suppliers Table & Insert One Row",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Very Easy",
    "difficultyOrder": 1,
    "topic": "CREATE & INSERT",
    "topicModuleId": "day1-m2",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 10,
    "sourceRef": "Day 1, Slide 15 & 24",
    "statement": "Create a table named suppliers (supplier_id INT PRIMARY KEY, supplier_name VARCHAR(100) NOT NULL), insert (1, 'Apex Electronics'), then run SELECT * FROM suppliers;",
    "context": "Practice defining a parent table with a Primary Key and NOT NULL constraint and inserting your first row.",
    "tables": [],
    "constraints": "End your script with SELECT * FROM suppliers; so the evaluator grades the inserted row.",
    "orderMatters": true,
    "requiredKeywords": [
      "CREATE",
      "INSERT",
      "SELECT"
    ],
    "hint": "CREATE TABLE suppliers (supplier_id INT PRIMARY KEY, supplier_name VARCHAR(100) NOT NULL); INSERT INTO suppliers VALUES (1, 'Apex Electronics'); SELECT * FROM suppliers;",
    "explanation": "CREATE TABLE builds the schema; INSERT INTO adds one record; SELECT verifies the stored row.",
    "solutionSql": "CREATE TABLE suppliers (supplier_id INT PRIMARY KEY, supplier_name VARCHAR(100) NOT NULL);\nINSERT INTO suppliers (supplier_id, supplier_name) VALUES (1, 'Apex Electronics');\nSELECT * FROM suppliers;",
    "expectedPreview": {
      "columns": [
        "supplier_id",
        "supplier_name"
      ],
      "rows": [
        [
          1,
          "Apex Electronics"
        ]
      ],
      "totalRows": 1
    }
  },
  {
    "id": "q60",
    "title": "Insert a New Student Record",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Very Easy",
    "difficultyOrder": 1,
    "topic": "CREATE & INSERT",
    "topicModuleId": "day1-m2",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 10,
    "sourceRef": "Day 1, Slide 24 & 34",
    "statement": "Insert student (6, 'Farah', 'SQL', 89) into the existing students table, then return SELECT * FROM students WHERE student_id = 6;",
    "context": "Add a newly enrolled student to the course roster and verify the record.",
    "tables": [
      "students"
    ],
    "constraints": "Insert into students and finish with SELECT * FROM students WHERE student_id = 6;.",
    "orderMatters": false,
    "requiredKeywords": [
      "INSERT",
      "SELECT"
    ],
    "hint": "INSERT INTO students (student_id, student_name, course, marks) VALUES (6, 'Farah', 'SQL', 89); SELECT * FROM students WHERE student_id = 6;",
    "explanation": "Numbers (6, 89) need no quotes while text values ('Farah', 'SQL') require single quotes.",
    "solutionSql": "INSERT INTO students (student_id, student_name, course, marks) VALUES (6, 'Farah', 'SQL', 89);\nSELECT * FROM students WHERE student_id = 6;",
    "expectedPreview": {
      "columns": [
        "student_id",
        "student_name",
        "course",
        "marks"
      ],
      "rows": [
        [
          6,
          "Farah",
          "SQL",
          89
        ]
      ],
      "totalRows": 1
    }
  },
  {
    "id": "q61",
    "title": "Multi-Row INSERT into Students Table",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Easy",
    "difficultyOrder": 2,
    "topic": "CREATE & INSERT",
    "topicModuleId": "day1-m2",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 10,
    "sourceRef": "Day 1, Slide 25 & 34",
    "statement": "Insert two students in one INSERT statement: (6, 'Farah', 'SQL', 89) and (7, 'Gaurav', 'Python', 91), then return SELECT * FROM students WHERE student_id >= 6 ORDER BY student_id;",
    "context": "Batch-inserting multiple rows in a single statement is faster and cleaner than running separate INSERTs.",
    "tables": [
      "students"
    ],
    "constraints": "Separate value tuples with commas inside VALUES (...), (...);.",
    "orderMatters": true,
    "requiredKeywords": [
      "INSERT",
      "SELECT"
    ],
    "hint": "INSERT INTO students VALUES (6, 'Farah', 'SQL', 89), (7, 'Gaurav', 'Python', 91); SELECT * FROM students WHERE student_id >= 6 ORDER BY student_id;",
    "explanation": "Multi-row INSERT syntax inserts multiple records in one round-trip.",
    "solutionSql": "INSERT INTO students (student_id, student_name, course, marks) VALUES\n(6, 'Farah', 'SQL', 89),\n(7, 'Gaurav', 'Python', 91);\nSELECT * FROM students WHERE student_id >= 6 ORDER BY student_id;",
    "expectedPreview": {
      "columns": [
        "student_id",
        "student_name",
        "course",
        "marks"
      ],
      "rows": [
        [
          6,
          "Farah",
          "SQL",
          89
        ],
        [
          7,
          "Gaurav",
          "Python",
          91
        ]
      ],
      "totalRows": 2
    }
  },
  {
    "id": "q62",
    "title": "Insert Customer Row with NULL Email",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Easy",
    "difficultyOrder": 2,
    "topic": "CREATE & INSERT",
    "topicModuleId": "day1-m2",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 10,
    "sourceRef": "Day 1, Slide 28",
    "statement": "Insert customer (6, 'Rohan Kapoor', NULL, 'Jaipur', '2024-06-25') into customers (using unquoted NULL), then return SELECT customer_id, name, email, city FROM customers WHERE customer_id = 6;",
    "context": "Always store missing values as unquoted NULL rather than empty strings or the text word 'NULL'.",
    "tables": [
      "customers"
    ],
    "constraints": "Use unquoted NULL and ISO date '2024-06-25'.",
    "orderMatters": false,
    "requiredKeywords": [
      "INSERT",
      "NULL"
    ],
    "hint": "INSERT INTO customers VALUES (6, 'Rohan Kapoor', NULL, 'Jaipur', '2024-06-25'); SELECT customer_id, name, email, city FROM customers WHERE customer_id = 6;",
    "explanation": "Unquoted NULL marks the email as missing without storing literal text.",
    "solutionSql": "INSERT INTO customers (customer_id, name, email, city, signup_date) VALUES (6, 'Rohan Kapoor', NULL, 'Jaipur', '2024-06-25');\nSELECT customer_id, name, email, city FROM customers WHERE customer_id = 6;",
    "expectedPreview": {
      "columns": [
        "customer_id",
        "name",
        "email",
        "city"
      ],
      "rows": [
        [
          6,
          "Rohan Kapoor",
          null,
          "Jaipur"
        ]
      ],
      "totalRows": 1
    }
  },
  {
    "id": "q63",
    "title": "Create Coupons Table with DECIMAL & DATE Types",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Medium",
    "difficultyOrder": 3,
    "topic": "CREATE & INSERT",
    "topicModuleId": "day1-m2",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 15,
    "sourceRef": "Day 1, Slide 21–22",
    "statement": "Create table coupons (coupon_code VARCHAR(20) PRIMARY KEY, discount_pct DECIMAL(5,2) NOT NULL, expiry_date DATE), insert ('SAVE10', 10.50, '2024-12-31') and ('WELCOME5', 5.00, '2024-10-15'), then SELECT * FROM coupons ORDER BY coupon_code;",
    "context": "Choose exact DECIMAL for percentages/prices and ISO DATE ('YYYY-MM-DD') for calendar dates.",
    "tables": [],
    "constraints": "Create coupons, insert both rows, and end with SELECT * FROM coupons ORDER BY coupon_code;.",
    "orderMatters": true,
    "requiredKeywords": [
      "CREATE",
      "INSERT"
    ],
    "hint": "CREATE TABLE coupons (...); INSERT INTO coupons VALUES (...), (...); SELECT * FROM coupons ORDER BY coupon_code;",
    "explanation": "DECIMAL preserves exact base-10 numeric precision and ISO dates sort cleanly alphabetically.",
    "solutionSql": "CREATE TABLE coupons (\n  coupon_code VARCHAR(20) PRIMARY KEY,\n  discount_pct DECIMAL(5,2) NOT NULL,\n  expiry_date DATE\n);\nINSERT INTO coupons VALUES ('SAVE10', 10.50, '2024-12-31'), ('WELCOME5', 5.00, '2024-10-15');\nSELECT * FROM coupons ORDER BY coupon_code;",
    "expectedPreview": {
      "columns": [
        "coupon_code",
        "discount_pct",
        "expiry_date"
      ],
      "rows": [
        [
          "SAVE10",
          10.5,
          "2024-12-31"
        ],
        [
          "WELCOME5",
          5,
          "2024-10-15"
        ]
      ],
      "totalRows": 2
    }
  },
  {
    "id": "q64",
    "title": "Insert New Product into E-Commerce Catalog",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Medium",
    "difficultyOrder": 3,
    "topic": "CREATE & INSERT",
    "topicModuleId": "day1-m2",
    "db": "ecommerce_db",
    "domain": "E-Commerce & Retail",
    "marks": 15,
    "sourceRef": "Day 1, Slide 24",
    "statement": "Insert product (108, 'Laptop Stand', 'Accessories', 1950.00, 1100.00) into products, then return SELECT product_id, product_name, unit_price, cost_price FROM products WHERE product_id = 108;",
    "context": "Catalog operations adds a new accessory item with both selling price and cost price.",
    "tables": [
      "products"
    ],
    "constraints": "Supply all 5 columns in products order and query product_id = 108.",
    "orderMatters": false,
    "requiredKeywords": [
      "INSERT",
      "SELECT"
    ],
    "hint": "INSERT INTO products VALUES (108, 'Laptop Stand', 'Accessories', 1950.00, 1100.00); SELECT product_id, product_name, unit_price, cost_price FROM products WHERE product_id = 108;",
    "explanation": "Inserting exact DECIMAL prices enables accurate margin analysis.",
    "solutionSql": "INSERT INTO products (product_id, product_name, category, unit_price, cost_price) VALUES (108, 'Laptop Stand', 'Accessories', 1950.00, 1100.00);\nSELECT product_id, product_name, unit_price, cost_price FROM products WHERE product_id = 108;",
    "expectedPreview": {
      "columns": [
        "product_id",
        "product_name",
        "unit_price",
        "cost_price"
      ],
      "rows": [
        [
          108,
          "Laptop Stand",
          1950,
          1100
        ]
      ],
      "totalRows": 1
    }
  },
  {
    "id": "q65",
    "title": "Create Parent & Child Tables in Correct Order",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Intermediate",
    "difficultyOrder": 4,
    "topic": "CREATE & INSERT",
    "topicModuleId": "day1-m2",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 15,
    "sourceRef": "Day 1, Slide 20",
    "statement": "Create parent table depots (depot_id INT PRIMARY KEY, city VARCHAR(50) NOT NULL) and child table depot_stock (stock_id INT PRIMARY KEY, depot_id INT, qty INT, FOREIGN KEY (depot_id) REFERENCES depots(depot_id)). Insert (1, 'Kanpur') into depots and (10, 1, 25) into depot_stock, then return stock_id, city, and qty.",
    "context": "Creating or populating a child table before its parent causes a Foreign Key violation.",
    "tables": [],
    "constraints": "Create depots first, then depot_stock, insert parent then child, and end with SELECT s.stock_id, d.city, s.qty FROM depot_stock s JOIN depots d ON s.depot_id = d.depot_id;.",
    "orderMatters": false,
    "requiredKeywords": [
      "CREATE",
      "FOREIGN KEY",
      "INSERT"
    ],
    "hint": "Always create and populate parent tables before child tables referencing them.",
    "explanation": "Because PRAGMA foreign_keys is ON, the parent table depots must exist and contain depot_id = 1 before depot_stock can reference it.",
    "solutionSql": "CREATE TABLE depots (depot_id INT PRIMARY KEY, city VARCHAR(50) NOT NULL);\nCREATE TABLE depot_stock (stock_id INT PRIMARY KEY, depot_id INT, qty INT, FOREIGN KEY (depot_id) REFERENCES depots(depot_id));\nINSERT INTO depots VALUES (1, 'Kanpur');\nINSERT INTO depot_stock VALUES (10, 1, 25);\nSELECT s.stock_id, d.city, s.qty FROM depot_stock s JOIN depots d ON s.depot_id = d.depot_id;",
    "expectedPreview": {
      "columns": [
        "stock_id",
        "city",
        "qty"
      ],
      "rows": [
        [
          10,
          "Kanpur",
          25
        ]
      ],
      "totalRows": 1
    }
  },
  {
    "id": "q66",
    "title": "Insert New Department & Linked Employee (HR)",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Intermediate",
    "difficultyOrder": 4,
    "topic": "CREATE & INSERT",
    "topicModuleId": "day1-m2",
    "db": "hr_db",
    "domain": "Human Resources",
    "marks": 15,
    "sourceRef": "Day 1, Slide 20 & 26",
    "statement": "Insert department (50, 'Product Design', 'Pune', 3200000) into departments, then insert employee (9, 'Ishaan Sen', 50, 'Product Designer', '2024-06-01', 'Active') into employees. Return emp_name, dept_name, and job_title for emp_id = 9.",
    "context": "Adding an employee to a brand-new department requires inserting the parent department row first.",
    "tables": [
      "departments",
      "employees"
    ],
    "constraints": "Insert into departments first, then employees, then SELECT with JOIN.",
    "orderMatters": false,
    "requiredKeywords": [
      "INSERT",
      "JOIN"
    ],
    "hint": "INSERT INTO departments ...; INSERT INTO employees ...; SELECT e.emp_name, d.dept_name, e.job_title FROM employees e JOIN departments d ON e.dept_id = d.dept_id WHERE e.emp_id = 9;",
    "explanation": "Respecting parent-before-child insert order satisfies the foreign key employees.dept_id -> departments.dept_id.",
    "solutionSql": "INSERT INTO departments VALUES (50, 'Product Design', 'Pune', 3200000);\nINSERT INTO employees VALUES (9, 'Ishaan Sen', 50, 'Product Designer', '2024-06-01', 'Active');\nSELECT e.emp_name, d.dept_name, e.job_title FROM employees e JOIN departments d ON e.dept_id = d.dept_id WHERE e.emp_id = 9;",
    "expectedPreview": {
      "columns": [
        "emp_name",
        "dept_name",
        "job_title"
      ],
      "rows": [
        [
          "Ishaan Sen",
          "Product Design",
          "Product Designer"
        ]
      ],
      "totalRows": 1
    }
  },
  {
    "id": "q67",
    "title": "Onboard Bank Customer & Open Account (Banking)",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Hard",
    "difficultyOrder": 5,
    "topic": "CREATE & INSERT",
    "topicModuleId": "day1-m2",
    "db": "banking_db",
    "domain": "Banking & Finance",
    "marks": 20,
    "sourceRef": "Day 1, Slide 20 & 26",
    "statement": "Insert customer (7, 'Meera Nair', 'Chennai', 790, 'Verified') into customers, then open account (1007, 7, 3, 'Savings', 150000.00, '2024-06-20') in accounts. Return full_name, account_id, and balance for customer_id = 7.",
    "context": "Core banking onboarding writes the customer master record before opening an account linked to both customer and branch.",
    "tables": [
      "customers",
      "accounts"
    ],
    "constraints": "Insert customer 7 first, then account 1007, then SELECT joined result.",
    "orderMatters": false,
    "requiredKeywords": [
      "INSERT",
      "JOIN"
    ],
    "hint": "INSERT INTO customers ...; INSERT INTO accounts ...; SELECT c.full_name, a.account_id, a.balance FROM customers c JOIN accounts a ON c.customer_id = a.customer_id WHERE c.customer_id = 7;",
    "explanation": "accounts has two Foreign Keys (customer_id and branch_id); branch 3 already exists while customer 7 must be inserted first.",
    "solutionSql": "INSERT INTO customers VALUES (7, 'Meera Nair', 'Chennai', 790, 'Verified');\nINSERT INTO accounts VALUES (1007, 7, 3, 'Savings', 150000.00, '2024-06-20');\nSELECT c.full_name, a.account_id, a.balance FROM customers c JOIN accounts a ON c.customer_id = a.customer_id WHERE c.customer_id = 7;",
    "expectedPreview": {
      "columns": [
        "full_name",
        "account_id",
        "balance"
      ],
      "rows": [
        [
          "Meera Nair",
          1007,
          150000
        ]
      ],
      "totalRows": 1
    }
  },
  {
    "id": "q68",
    "title": "Create Target Table & Load Cleaned Staging Data (INSERT SELECT)",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Advanced",
    "difficultyOrder": 6,
    "topic": "CREATE & INSERT",
    "topicModuleId": "day1-m2",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 20,
    "sourceRef": "Day 1 & Day 3 ETL",
    "statement": "Create table clean_customers (customer_id INT PRIMARY KEY, name VARCHAR(100), email VARCHAR(100), city VARCHAR(50)), populate it from staging_customers using TRIM(raw_name), LOWER(TRIM(raw_email)), and UPPER(TRIM(raw_city)), then SELECT * FROM clean_customers ORDER BY customer_id;",
    "context": "The Load (L) step of ETL inserts transformed staging rows directly into a clean production table using INSERT INTO ... SELECT.",
    "tables": [
      "staging_customers"
    ],
    "constraints": "Use CREATE TABLE clean_customers (...); followed by INSERT INTO clean_customers SELECT ... FROM staging_customers;.",
    "orderMatters": true,
    "requiredKeywords": [
      "CREATE",
      "INSERT",
      "SELECT"
    ],
    "hint": "INSERT INTO clean_customers SELECT id, TRIM(raw_name), LOWER(TRIM(raw_email)), UPPER(TRIM(raw_city)) FROM staging_customers;",
    "explanation": "INSERT INTO ... SELECT combines table creation with ETL transformation in one reproducible pipeline.",
    "solutionSql": "CREATE TABLE clean_customers (customer_id INT PRIMARY KEY, name VARCHAR(100), email VARCHAR(100), city VARCHAR(50));\nINSERT INTO clean_customers SELECT id, TRIM(raw_name), LOWER(TRIM(raw_email)), UPPER(TRIM(raw_city)) FROM staging_customers;\nSELECT * FROM clean_customers ORDER BY customer_id;",
    "expectedPreview": {
      "columns": [
        "customer_id",
        "name",
        "email",
        "city"
      ],
      "rows": [
        [
          1,
          "asha verma",
          "asha@example.com",
          "KANPUR"
        ],
        [
          2,
          "rahul singh",
          "rahul@example.com",
          "LUCKNOW"
        ],
        [
          3,
          "meera joshi",
          "meera@example.com",
          "DELHI"
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q1",
    "title": "List Product Names & Prices with Aliases",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Very Easy",
    "difficultyOrder": 1,
    "topic": "SELECT & DISTINCT",
    "topicModuleId": "day1-m3",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 10,
    "sourceRef": "Day 1, Slide 35 & 41",
    "statement": "Display product_name aliased as item and price aliased as cost from the products table.",
    "context": "Your shop manager wants a clean price sheet with friendly column headers 'item' and 'cost'.",
    "tables": [
      "products"
    ],
    "constraints": "Use AS aliases: item, cost. Return all 5 products.",
    "orderMatters": false,
    "requiredKeywords": [
      "SELECT",
      "FROM"
    ],
    "hint": "Use SELECT product_name AS item, price AS cost FROM products;",
    "explanation": "AS creates temporary output column headings without renaming the underlying table columns.",
    "solutionSql": "SELECT product_name AS item, price AS cost FROM products;",
    "expectedPreview": {
      "columns": [
        "item",
        "cost"
      ],
      "rows": [
        [
          "Laptop",
          55000
        ],
        [
          "Headphones",
          2500
        ],
        [
          "Notebook",
          60
        ],
        [
          "Pen Pack",
          120
        ],
        [
          "Backpack",
          1800
        ]
      ],
      "totalRows": 5
    }
  },
  {
    "id": "q69",
    "title": "List E-Commerce Customers & Segments",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Very Easy",
    "difficultyOrder": 1,
    "topic": "SELECT & DISTINCT",
    "topicModuleId": "day1-m3",
    "db": "ecommerce_db",
    "domain": "E-Commerce & Retail",
    "marks": 10,
    "sourceRef": "Day 1, Slide 29",
    "statement": "Retrieve full_name and segment for every customer in ecommerce_db, ordered by customer_id ASC.",
    "context": "Select only the two columns needed instead of SELECT * to keep reports lightweight.",
    "tables": [
      "customers"
    ],
    "constraints": "Select full_name, segment and order by customer_id.",
    "orderMatters": true,
    "requiredKeywords": [
      "SELECT",
      "FROM"
    ],
    "hint": "SELECT full_name, segment FROM customers ORDER BY customer_id ASC;",
    "explanation": "Explicit column projection fetches only the needed attributes from the table.",
    "solutionSql": "SELECT full_name, segment FROM customers ORDER BY customer_id ASC;",
    "expectedPreview": {
      "columns": [
        "full_name",
        "segment"
      ],
      "rows": [
        [
          "Aarav Patel",
          "Premium"
        ],
        [
          "Diya Sharma",
          "Regular"
        ],
        [
          "Kabir Verma",
          "Premium"
        ],
        [
          "Sneha Reddy",
          "Regular"
        ],
        [
          "Rohan Das",
          "New"
        ],
        [
          "Ananya Iyer",
          "Premium"
        ]
      ],
      "totalRows": 8
    }
  },
  {
    "id": "q2",
    "title": "Find All Unique Customer Cities",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Easy",
    "difficultyOrder": 2,
    "topic": "SELECT & DISTINCT",
    "topicModuleId": "day1-m3",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 10,
    "sourceRef": "Day 1, Slide 31 & 35",
    "statement": "List each unique city where our customers live, sorted alphabetically (A–Z).",
    "context": "Marketing needs a deduplicated list of cities currently served by the online shop.",
    "tables": [
      "customers"
    ],
    "constraints": "Use DISTINCT and ORDER BY city ASC.",
    "orderMatters": true,
    "requiredKeywords": [
      "DISTINCT"
    ],
    "hint": "SELECT DISTINCT city FROM customers ORDER BY city ASC;",
    "explanation": "DISTINCT eliminates duplicate 'Kanpur' rows from the output without changing stored table data.",
    "solutionSql": "SELECT DISTINCT city FROM customers ORDER BY city ASC;",
    "expectedPreview": {
      "columns": [
        "city"
      ],
      "rows": [
        [
          "Delhi"
        ],
        [
          "Kanpur"
        ],
        [
          "Lucknow"
        ],
        [
          "Mumbai"
        ]
      ],
      "totalRows": 4
    }
  },
  {
    "id": "q3",
    "title": "List Unique Order Statuses",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Easy",
    "difficultyOrder": 2,
    "topic": "SELECT & DISTINCT",
    "topicModuleId": "day1-m3",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 10,
    "sourceRef": "Day 1, Slide 41 (Q6b)",
    "statement": "Return all unique status values from the orders table, sorted alphabetically.",
    "context": "Operations wants to audit every distinct order lifecycle state present in the database.",
    "tables": [
      "orders"
    ],
    "constraints": "Return 1 column: status, sorted ASC.",
    "orderMatters": true,
    "requiredKeywords": [
      "DISTINCT"
    ],
    "hint": "SELECT DISTINCT status FROM orders ORDER BY status ASC;",
    "explanation": "Returns the 3 unique lifecycle states: Cancelled, Delivered, and Shipped.",
    "solutionSql": "SELECT DISTINCT status FROM orders ORDER BY status ASC;",
    "expectedPreview": {
      "columns": [
        "status"
      ],
      "rows": [
        [
          "Cancelled"
        ],
        [
          "Delivered"
        ],
        [
          "Shipped"
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q70",
    "title": "Unique Office Locations (HR)",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Medium",
    "difficultyOrder": 3,
    "topic": "SELECT & DISTINCT",
    "topicModuleId": "day1-m3",
    "db": "hr_db",
    "domain": "Human Resources",
    "marks": 15,
    "sourceRef": "Day 1, Slide 31",
    "statement": "Return all unique location values from the departments table, sorted alphabetically (A–Z).",
    "context": "Facilities needs a clean list of cities where company offices operate.",
    "tables": [
      "departments"
    ],
    "constraints": "Use SELECT DISTINCT location FROM departments ORDER BY location ASC;",
    "orderMatters": true,
    "requiredKeywords": [
      "DISTINCT"
    ],
    "hint": "SELECT DISTINCT location FROM departments ORDER BY location ASC;",
    "explanation": "Deduplicates department cities into a sorted list.",
    "solutionSql": "SELECT DISTINCT location FROM departments ORDER BY location ASC;",
    "expectedPreview": {
      "columns": [
        "location"
      ],
      "rows": [
        [
          "Bengaluru"
        ],
        [
          "Delhi"
        ],
        [
          "Hyderabad"
        ],
        [
          "Mumbai"
        ]
      ],
      "totalRows": 4
    }
  },
  {
    "id": "q71",
    "title": "Compute Unit Profit Margin per Product (Arithmetic Alias)",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Medium",
    "difficultyOrder": 3,
    "topic": "SELECT & DISTINCT",
    "topicModuleId": "day1-m3",
    "db": "ecommerce_db",
    "domain": "E-Commerce & Retail",
    "marks": 15,
    "sourceRef": "Day 1, Slide 30",
    "statement": "Show product_name, unit_price, and unit_price - cost_price aliased as unit_margin for all products, ordered by unit_margin DESC.",
    "context": "Merchandising wants to see absolute rupee margin per unit next to each SKU.",
    "tables": [
      "products"
    ],
    "constraints": "Alias unit_price - cost_price as unit_margin.",
    "orderMatters": true,
    "requiredKeywords": [
      "SELECT",
      "ORDER BY"
    ],
    "hint": "SELECT product_name, unit_price, unit_price - cost_price AS unit_margin FROM products ORDER BY unit_margin DESC;",
    "explanation": "SQL evaluates arithmetic expressions row-by-row inside SELECT and lets ORDER BY sort by the alias.",
    "solutionSql": "SELECT product_name, unit_price, unit_price - cost_price AS unit_margin FROM products ORDER BY unit_margin DESC;",
    "expectedPreview": {
      "columns": [
        "product_name",
        "unit_price",
        "unit_margin"
      ],
      "rows": [
        [
          "Ultrabook Pro 14",
          72000,
          16000
        ],
        [
          "Ergonomic Office Chair",
          14500,
          5300
        ],
        [
          "Smart Fitness Watch",
          8900,
          3500
        ],
        [
          "Mechanical Keyboard",
          5800,
          2400
        ],
        [
          "Noise-Cancel Earbuds",
          4500,
          1900
        ],
        [
          "USB-C Docking Hub",
          3200,
          1400
        ]
      ],
      "totalRows": 7
    }
  },
  {
    "id": "q72",
    "title": "Unique Transaction Type & Channel Pairs (Banking)",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Intermediate",
    "difficultyOrder": 4,
    "topic": "SELECT & DISTINCT",
    "topicModuleId": "day1-m3",
    "db": "banking_db",
    "domain": "Banking & Finance",
    "marks": 15,
    "sourceRef": "Day 1, Slide 31",
    "statement": "List every unique combination of txn_type and channel from transactions, sorted by txn_type ASC, channel ASC.",
    "context": "Payments team wants to see which channels are used for deposits vs withdrawals.",
    "tables": [
      "transactions"
    ],
    "constraints": "Use SELECT DISTINCT txn_type, channel.",
    "orderMatters": true,
    "requiredKeywords": [
      "DISTINCT"
    ],
    "hint": "SELECT DISTINCT txn_type, channel FROM transactions ORDER BY txn_type ASC, channel ASC;",
    "explanation": "DISTINCT applies across the combined tuple (txn_type, channel) together.",
    "solutionSql": "SELECT DISTINCT txn_type, channel FROM transactions ORDER BY txn_type ASC, channel ASC;",
    "expectedPreview": {
      "columns": [
        "txn_type",
        "channel"
      ],
      "rows": [
        [
          "Deposit",
          "NEFT"
        ],
        [
          "Deposit",
          "RTGS"
        ],
        [
          "Withdrawal",
          "ATM"
        ],
        [
          "Withdrawal",
          "Card"
        ],
        [
          "Withdrawal",
          "UPI"
        ],
        [
          "Withdrawal",
          "Wire"
        ]
      ],
      "totalRows": 6
    }
  },
  {
    "id": "q73",
    "title": "Unique Batch & City Combinations (Education)",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Intermediate",
    "difficultyOrder": 4,
    "topic": "SELECT & DISTINCT",
    "topicModuleId": "day1-m3",
    "db": "education_db",
    "domain": "Education",
    "marks": 15,
    "sourceRef": "Day 1, Slide 31",
    "statement": "Return all distinct (batch, city) pairs from the students table, ordered by batch ASC, city ASC.",
    "context": "Academic coordinators want to know which cities are represented in each cohort batch.",
    "tables": [
      "students"
    ],
    "constraints": "Use SELECT DISTINCT batch, city ORDER BY batch, city.",
    "orderMatters": true,
    "requiredKeywords": [
      "DISTINCT"
    ],
    "hint": "SELECT DISTINCT batch, city FROM students ORDER BY batch ASC, city ASC;",
    "explanation": "Returns each unique batch-city pair across the 6 enrolled students.",
    "solutionSql": "SELECT DISTINCT batch, city FROM students ORDER BY batch ASC, city ASC;",
    "expectedPreview": {
      "columns": [
        "batch",
        "city"
      ],
      "rows": [
        [
          "2024-A",
          "Delhi"
        ],
        [
          "2024-A",
          "Kanpur"
        ],
        [
          "2024-A",
          "Lucknow"
        ],
        [
          "2024-B",
          "Jhansi"
        ],
        [
          "2024-B",
          "Mumbai"
        ],
        [
          "2024-B",
          "Pune"
        ]
      ],
      "totalRows": 6
    }
  },
  {
    "id": "q74",
    "title": "Total Compensation Calculation per Employee (HR)",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Hard",
    "difficultyOrder": 5,
    "topic": "SELECT & DISTINCT",
    "topicModuleId": "day1-m3",
    "db": "hr_db",
    "domain": "Human Resources",
    "marks": 20,
    "sourceRef": "Day 1, Slide 30",
    "statement": "Display emp_id, base_salary, bonus, and base_salary + bonus aliased as total_comp from salaries, ordered by total_comp DESC.",
    "context": "HR finance needs a sorted total-compensation view combining base salary and annual bonus.",
    "tables": [
      "salaries"
    ],
    "constraints": "Alias base_salary + bonus as total_comp.",
    "orderMatters": true,
    "requiredKeywords": [
      "SELECT",
      "ORDER BY"
    ],
    "hint": "SELECT emp_id, base_salary, bonus, base_salary + bonus AS total_comp FROM salaries ORDER BY total_comp DESC;",
    "explanation": "Because ORDER BY runs after SELECT in logical execution order, sorting by the total_comp alias works cleanly.",
    "solutionSql": "SELECT emp_id, base_salary, bonus, base_salary + bonus AS total_comp FROM salaries ORDER BY total_comp DESC;",
    "expectedPreview": {
      "columns": [
        "emp_id",
        "base_salary",
        "bonus",
        "total_comp"
      ],
      "rows": [
        [
          2,
          185000,
          25000,
          210000
        ],
        [
          1,
          145000,
          15000,
          160000
        ],
        [
          4,
          138000,
          18000,
          156000
        ],
        [
          6,
          132000,
          22000,
          154000
        ],
        [
          8,
          118000,
          10000,
          128000
        ],
        [
          3,
          95000,
          8000,
          103000
        ]
      ],
      "totalRows": 8
    }
  },
  {
    "id": "q75",
    "title": "Product Gross Margin Percentage Sheet (E-Commerce)",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Advanced",
    "difficultyOrder": 6,
    "topic": "SELECT & DISTINCT",
    "topicModuleId": "day1-m3",
    "db": "ecommerce_db",
    "domain": "E-Commerce & Retail",
    "marks": 20,
    "sourceRef": "Day 1, Slide 30",
    "statement": "Return product_id, product_name, and ROUND((unit_price - cost_price) * 100.0 / unit_price, 1) AS margin_pct for all products, ordered by margin_pct DESC, product_id ASC.",
    "context": "Finance evaluates profitability percentage per product, not just rupee margin.",
    "tables": [
      "products"
    ],
    "constraints": "Multiply by 100.0 to prevent integer division truncation.",
    "orderMatters": true,
    "requiredKeywords": [
      "SELECT",
      "ROUND"
    ],
    "hint": "SELECT product_id, product_name, ROUND((unit_price - cost_price) * 100.0 / unit_price, 1) AS margin_pct FROM products ORDER BY margin_pct DESC, product_id ASC;",
    "explanation": "Multiplying by 100.0 forces floating-point arithmetic, revealing high-margin accessories vs lower-margin laptops.",
    "solutionSql": "SELECT product_id, product_name, ROUND((unit_price - cost_price) * 100.0 / unit_price, 1) AS margin_pct FROM products ORDER BY margin_pct DESC, product_id ASC;",
    "expectedPreview": {
      "columns": [
        "product_id",
        "product_name",
        "margin_pct"
      ],
      "rows": [
        [
          104,
          "Standing Desk Mat",
          50.0
        ],
        [
          106,
          "USB-C Docking Hub",
          43.8
        ],
        [
          102,
          "Noise-Cancel Earbuds",
          42.2
        ],
        [
          105,
          "Mechanical Keyboard",
          41.4
        ],
        [
          107,
          "Smart Fitness Watch",
          39.3
        ],
        [
          103,
          "Ergonomic Office Chair",
          36.6
        ]
      ],
      "totalRows": 7
    }
  },
  {
    "id": "q4",
    "title": "High-Value Products Over 1000",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Very Easy",
    "difficultyOrder": 1,
    "topic": "WHERE & Filtering",
    "topicModuleId": "day2-m1",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 10,
    "sourceRef": "Day 2, Slide 8 & 36",
    "statement": "Show product_name and price for products costing more than 1000, ordered from highest price to lowest.",
    "context": "The merchandising team wants to spotlight premium items priced above 1,000.",
    "tables": [
      "products"
    ],
    "constraints": "Filter price > 1000 and ORDER BY price DESC.",
    "orderMatters": true,
    "requiredKeywords": [
      "WHERE",
      "ORDER BY"
    ],
    "hint": "SELECT product_name, price FROM products WHERE price > 1000 ORDER BY price DESC;",
    "explanation": "WHERE evaluates price > 1000 row-by-row before sorting the matching rows descending.",
    "solutionSql": "SELECT product_name, price FROM products WHERE price > 1000 ORDER BY price DESC;",
    "expectedPreview": {
      "columns": [
        "product_name",
        "price"
      ],
      "rows": [
        [
          "Laptop",
          55000
        ],
        [
          "Headphones",
          2500
        ],
        [
          "Backpack",
          1800
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q5",
    "title": "Customers Missing an Email Address",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Very Easy",
    "difficultyOrder": 1,
    "topic": "WHERE & Filtering",
    "topicModuleId": "day2-m1",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 10,
    "sourceRef": "Day 2, Slide 19 & 36",
    "statement": "Find the name and city of customers whose email is missing (NULL).",
    "context": "Billing cannot send digital invoices to customers without an email address.",
    "tables": [
      "customers"
    ],
    "constraints": "Remember: never use = NULL; use IS NULL.",
    "orderMatters": false,
    "requiredKeywords": [
      "IS NULL"
    ],
    "hint": "SELECT name, city FROM customers WHERE email IS NULL;",
    "explanation": "Because NULL means unknown, = NULL returns 0 rows; IS NULL is the only valid check for missing values.",
    "solutionSql": "SELECT name, city FROM customers WHERE email IS NULL;",
    "expectedPreview": {
      "columns": [
        "name",
        "city"
      ],
      "rows": [
        [
          "Meera Joshi",
          "Delhi"
        ]
      ],
      "totalRows": 1
    }
  },
  {
    "id": "q8",
    "title": "Low-Stock Inventory Alert (E-Commerce)",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Easy",
    "difficultyOrder": 2,
    "topic": "WHERE & Filtering",
    "topicModuleId": "day2-m1",
    "db": "ecommerce_db",
    "domain": "E-Commerce & Retail",
    "marks": 10,
    "sourceRef": "Domain Practice",
    "statement": "Find product_id, stock_qty, and reorder_level from inventory where stock_qty is below reorder_level, ordered by stock_qty ASC.",
    "context": "Warehouse planners need an immediate replenishment alert for under-stocked SKUs.",
    "tables": [
      "inventory"
    ],
    "constraints": "Compare stock_qty < reorder_level.",
    "orderMatters": true,
    "requiredKeywords": [
      "WHERE"
    ],
    "hint": "SELECT product_id, stock_qty, reorder_level FROM inventory WHERE stock_qty < reorder_level ORDER BY stock_qty ASC;",
    "explanation": "WHERE can compare two columns in the same row directly (stock_qty < reorder_level).",
    "solutionSql": "SELECT product_id, stock_qty, reorder_level FROM inventory WHERE stock_qty < reorder_level ORDER BY stock_qty ASC;",
    "expectedPreview": {
      "columns": [
        "product_id",
        "stock_qty",
        "reorder_level"
      ],
      "rows": [
        [
          107,
          6,
          12
        ],
        [
          101,
          8,
          10
        ],
        [
          105,
          14,
          15
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q76",
    "title": "Senior Patients Aged 50 or Older (Healthcare)",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Easy",
    "difficultyOrder": 2,
    "topic": "WHERE & Filtering",
    "topicModuleId": "day2-m1",
    "db": "healthcare_db",
    "domain": "Healthcare",
    "marks": 10,
    "sourceRef": "Day 2, Slide 7",
    "statement": "Return patient_name, age, and city from patients where age >= 50, ordered by age DESC.",
    "context": "Cardiology outreach targets senior patients aged 50 and above.",
    "tables": [
      "patients"
    ],
    "constraints": "Filter age >= 50 and sort by age DESC.",
    "orderMatters": true,
    "requiredKeywords": [
      "WHERE"
    ],
    "hint": "SELECT patient_name, age, city FROM patients WHERE age >= 50 ORDER BY age DESC;",
    "explanation": "Uses inclusive >= comparison on numeric age.",
    "solutionSql": "SELECT patient_name, age, city FROM patients WHERE age >= 50 ORDER BY age DESC;",
    "expectedPreview": {
      "columns": [
        "patient_name",
        "age",
        "city"
      ],
      "rows": [
        [
          "Patient Synth D",
          61,
          "Delhi"
        ],
        [
          "Patient Synth A",
          54,
          "Delhi"
        ]
      ],
      "totalRows": 2
    }
  },
  {
    "id": "q77",
    "title": "Large Active or Delinquent Loans (Banking)",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Medium",
    "difficultyOrder": 3,
    "topic": "WHERE & Filtering",
    "topicModuleId": "day2-m1",
    "db": "banking_db",
    "domain": "Banking & Finance",
    "marks": 15,
    "sourceRef": "Day 2, Slide 15",
    "statement": "Return loan_id, loan_type, principal, and status from loans where status IN ('Active', 'Delinquent') AND principal >= 500000, ordered by loan_id ASC.",
    "context": "Risk team filters active/delinquent loan exposure above 500,000.",
    "tables": [
      "loans"
    ],
    "constraints": "Use IN (...) combined with AND.",
    "orderMatters": true,
    "requiredKeywords": [
      "WHERE",
      "IN"
    ],
    "hint": "SELECT loan_id, loan_type, principal, status FROM loans WHERE status IN ('Active', 'Delinquent') AND principal >= 500000 ORDER BY loan_id ASC;",
    "explanation": "IN matches any value in the list cleanly without verbose OR chains.",
    "solutionSql": "SELECT loan_id, loan_type, principal, status FROM loans WHERE status IN ('Active', 'Delinquent') AND principal >= 500000 ORDER BY loan_id ASC;",
    "expectedPreview": {
      "columns": [
        "loan_id",
        "loan_type",
        "principal",
        "status"
      ],
      "rows": [
        [
          501,
          "Home",
          3500000,
          "Active"
        ],
        [
          502,
          "Auto",
          850000,
          "Active"
        ]
      ],
      "totalRows": 2
    }
  },
  {
    "id": "q78",
    "title": "Pattern Matching Premium Retail Emails (LIKE)",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Medium",
    "difficultyOrder": 3,
    "topic": "WHERE & Filtering",
    "topicModuleId": "day2-m1",
    "db": "ecommerce_db",
    "domain": "E-Commerce & Retail",
    "marks": 15,
    "sourceRef": "Day 2, LIKE Wildcards",
    "statement": "Find full_name, email, and city for customers whose email LIKE '%@retail.in' AND segment = 'Premium', ordered by customer_id ASC.",
    "context": "Verify valid domain emails for Premium loyalty campaigns.",
    "tables": [
      "customers"
    ],
    "constraints": "Use LIKE '%@retail.in' and segment = 'Premium'.",
    "orderMatters": true,
    "requiredKeywords": [
      "WHERE",
      "LIKE"
    ],
    "hint": "SELECT full_name, email, city FROM customers WHERE email LIKE '%@retail.in' AND segment = 'Premium' ORDER BY customer_id ASC;",
    "explanation": "% matches any sequence of characters before @retail.in, automatically excluding NULL emails too.",
    "solutionSql": "SELECT full_name, email, city FROM customers WHERE email LIKE '%@retail.in' AND segment = 'Premium' ORDER BY customer_id ASC;",
    "expectedPreview": {
      "columns": [
        "full_name",
        "email",
        "city"
      ],
      "rows": [
        [
          "Aarav Patel",
          "aarav@retail.in",
          "Mumbai"
        ],
        [
          "Kabir Verma",
          "kabir@retail.in",
          "Delhi"
        ],
        [
          "Ananya Iyer",
          "ananya@retail.in",
          "Chennai"
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q6",
    "title": "Operator Precedence: Kanpur or Delhi After March 1",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Intermediate",
    "difficultyOrder": 4,
    "topic": "WHERE & Filtering",
    "topicModuleId": "day2-m1",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 15,
    "sourceRef": "Day 2, Slide 14 & 44 (Q7)",
    "statement": "Show customer_id, name, city, and signup_date for customers in Kanpur OR Delhi who signed up after '2024-03-01'.",
    "context": "Target recent North India signups without accidentally including January customers.",
    "tables": [
      "customers"
    ],
    "constraints": "Use parentheses around the OR condition or use IN.",
    "orderMatters": false,
    "requiredKeywords": [
      "WHERE"
    ],
    "hint": "WHERE (city = 'Kanpur' OR city = 'Delhi') AND signup_date > '2024-03-01'",
    "explanation": "AND binds tighter than OR in SQL, so parentheses around (city = 'Kanpur' OR city = 'Delhi') are essential.",
    "solutionSql": "SELECT customer_id, name, city, signup_date FROM customers WHERE (city = 'Kanpur' OR city = 'Delhi') AND signup_date > '2024-03-01' ORDER BY customer_id;",
    "expectedPreview": {
      "columns": [
        "customer_id",
        "name",
        "city",
        "signup_date"
      ],
      "rows": [
        [
          3,
          "Meera Joshi",
          "Delhi",
          "2024-03-05"
        ],
        [
          4,
          "Imran Khan",
          "Kanpur",
          "2024-03-20"
        ]
      ],
      "totalRows": 2
    }
  },
  {
    "id": "q79",
    "title": "Active Paid-Tier Subscriptions (IS NULL + <>)",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Intermediate",
    "difficultyOrder": 4,
    "topic": "WHERE & Filtering",
    "topicModuleId": "day2-m1",
    "db": "saas_db",
    "domain": "SaaS & Technology",
    "marks": 15,
    "sourceRef": "Day 2, Slide 19",
    "statement": "List sub_id, user_id, and plan_id from subscriptions where end_date IS NULL AND plan_id <> 1, ordered by sub_id ASC.",
    "context": "Product team wants ongoing non-Starter subscriptions (where end_date is NULL).",
    "tables": [
      "subscriptions"
    ],
    "constraints": "Use end_date IS NULL and plan_id <> 1.",
    "orderMatters": true,
    "requiredKeywords": [
      "IS NULL"
    ],
    "hint": "SELECT sub_id, user_id, plan_id FROM subscriptions WHERE end_date IS NULL AND plan_id <> 1 ORDER BY sub_id ASC;",
    "explanation": "In subscriptions, active plans have end_date = NULL; combining IS NULL with <> 1 isolates Pro and Enterprise active subs.",
    "solutionSql": "SELECT sub_id, user_id, plan_id FROM subscriptions WHERE end_date IS NULL AND plan_id <> 1 ORDER BY sub_id ASC;",
    "expectedPreview": {
      "columns": [
        "sub_id",
        "user_id",
        "plan_id"
      ],
      "rows": [
        [
          101,
          1,
          3
        ],
        [
          102,
          2,
          2
        ],
        [
          105,
          5,
          3
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q80",
    "title": "On-Time Mid-Cost Shipments by Top Carriers (Logistics)",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Hard",
    "difficultyOrder": 5,
    "topic": "WHERE & Filtering",
    "topicModuleId": "day2-m1",
    "db": "logistics_db",
    "domain": "Logistics & Supply Chain",
    "marks": 20,
    "sourceRef": "Day 2, Slide 15–17",
    "statement": "Find shipment_id, carrier, shipping_cost, and delivered_date for shipments where carrier IN ('BlueDart', 'Delhivery'), shipping_cost BETWEEN 1800 AND 3200, and delivered_date <= promised_date, ordered by shipment_id ASC.",
    "context": "Audit on-time SLA shipments within the standard freight cost band.",
    "tables": [
      "shipments"
    ],
    "constraints": "Combine IN, BETWEEN, and column date comparison.",
    "orderMatters": true,
    "requiredKeywords": [
      "IN",
      "BETWEEN"
    ],
    "hint": "SELECT shipment_id, carrier, shipping_cost, delivered_date FROM shipments WHERE carrier IN ('BlueDart', 'Delhivery') AND shipping_cost BETWEEN 1800 AND 3200 AND delivered_date <= promised_date ORDER BY shipment_id ASC;",
    "explanation": "BETWEEN is inclusive on both bounds (1800 and 3200) and delivered_date <= promised_date verifies SLA compliance.",
    "solutionSql": "SELECT shipment_id, carrier, shipping_cost, delivered_date FROM shipments WHERE carrier IN ('BlueDart', 'Delhivery') AND shipping_cost BETWEEN 1800 AND 3200 AND delivered_date <= promised_date ORDER BY shipment_id ASC;",
    "expectedPreview": {
      "columns": [
        "shipment_id",
        "carrier",
        "shipping_cost",
        "delivered_date"
      ],
      "rows": [
        [
          701,
          "BlueDart",
          2400,
          "2024-05-04"
        ],
        [
          703,
          "BlueDart",
          1800,
          "2024-05-14"
        ],
        [
          705,
          "BlueDart",
          1950,
          "2024-06-11"
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q81",
    "title": "High-Risk Banking Customers (Complex Precedence)",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Advanced",
    "difficultyOrder": 6,
    "topic": "WHERE & Filtering",
    "topicModuleId": "day2-m1",
    "db": "banking_db",
    "domain": "Banking & Finance",
    "marks": 20,
    "sourceRef": "Day 2, Slide 14",
    "statement": "Find customer_id, full_name, credit_score, and kyc_status from customers where credit_score < 700 AND (kyc_status = 'Pending' OR city IN ('Mumbai', 'Bengaluru')), ordered by credit_score ASC.",
    "context": "Compliance screens sub-700 credit profiles that either lack verified KYC or reside in key metro branches.",
    "tables": [
      "customers"
    ],
    "constraints": "Wrap the OR condition in parentheses.",
    "orderMatters": true,
    "requiredKeywords": [
      "WHERE",
      "IN"
    ],
    "hint": "SELECT customer_id, full_name, credit_score, kyc_status FROM customers WHERE credit_score < 700 AND (kyc_status = 'Pending' OR city IN ('Mumbai', 'Bengaluru')) ORDER BY credit_score ASC;",
    "explanation": "Parentheses guarantee credit_score < 700 applies to both branches of the OR.",
    "solutionSql": "SELECT customer_id, full_name, credit_score, kyc_status FROM customers WHERE credit_score < 700 AND (kyc_status = 'Pending' OR city IN ('Mumbai', 'Bengaluru')) ORDER BY credit_score ASC;",
    "expectedPreview": {
      "columns": [
        "customer_id",
        "full_name",
        "credit_score",
        "kyc_status"
      ],
      "rows": [
        [
          5,
          "Farhan Qureshi",
          615,
          "Pending"
        ],
        [
          3,
          "Arjun Nair",
          660,
          "Verified"
        ]
      ],
      "totalRows": 2
    }
  },
  {
    "id": "q9",
    "title": "Top 3 Highest-Balance Bank Accounts",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Very Easy",
    "difficultyOrder": 1,
    "topic": "ORDER BY, UPDATE & ALTER",
    "topicModuleId": "day2-m2",
    "db": "banking_db",
    "domain": "Banking & Finance",
    "marks": 10,
    "sourceRef": "Domain Practice",
    "statement": "Return account_id, account_type, and balance for the top 3 accounts with the highest balance.",
    "context": "Wealth management wants to identify the top 3 deposit accounts for priority relationship calls.",
    "tables": [
      "accounts"
    ],
    "constraints": "Use ORDER BY balance DESC LIMIT 3.",
    "orderMatters": true,
    "requiredKeywords": [
      "ORDER BY",
      "LIMIT"
    ],
    "hint": "SELECT account_id, account_type, balance FROM accounts ORDER BY balance DESC LIMIT 3;",
    "explanation": "Sorting descending puts largest balances first and LIMIT 3 caps output to the top 3 rows.",
    "solutionSql": "SELECT account_id, account_type, balance FROM accounts ORDER BY balance DESC LIMIT 3;",
    "expectedPreview": {
      "columns": [
        "account_id",
        "account_type",
        "balance"
      ],
      "rows": [
        [
          1004,
          "Savings",
          620000
        ],
        [
          1006,
          "Savings",
          310000
        ],
        [
          1001,
          "Savings",
          245000
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q7",
    "title": "June 2024 Orders (Newest First)",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Very Easy",
    "difficultyOrder": 1,
    "topic": "ORDER BY, UPDATE & ALTER",
    "topicModuleId": "day2-m2",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 10,
    "sourceRef": "Day 2, Slide 24 & 37",
    "statement": "List order_id, order_date, and status for all orders placed in June 2024, sorted newest first.",
    "context": "Finance needs a reverse-chronological list of June orders for monthly reconciliation.",
    "tables": [
      "orders"
    ],
    "constraints": "Use BETWEEN '2024-06-01' AND '2024-06-30' and ORDER BY order_date DESC.",
    "orderMatters": true,
    "requiredKeywords": [
      "BETWEEN",
      "ORDER BY"
    ],
    "hint": "SELECT order_id, order_date, status FROM orders WHERE order_date BETWEEN '2024-06-01' AND '2024-06-30' ORDER BY order_date DESC;",
    "explanation": "Clause order is always SELECT -> FROM -> WHERE -> ORDER BY.",
    "solutionSql": "SELECT order_id, order_date, status FROM orders WHERE order_date BETWEEN '2024-06-01' AND '2024-06-30' ORDER BY order_date DESC;",
    "expectedPreview": {
      "columns": [
        "order_id",
        "order_date",
        "status"
      ],
      "rows": [
        [
          1006,
          "2024-06-20",
          "Delivered"
        ],
        [
          1005,
          "2024-06-15",
          "Delivered"
        ],
        [
          1004,
          "2024-06-01",
          "Cancelled"
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q82",
    "title": "Multi-Column Alphabetical Customer Directory",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Easy",
    "difficultyOrder": 2,
    "topic": "ORDER BY, UPDATE & ALTER",
    "topicModuleId": "day2-m2",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 10,
    "sourceRef": "Day 2, Slide 23",
    "statement": "Return customer_id, name, and city from customers sorted by city ASC, and break city ties by name ASC.",
    "context": "Ensure deterministic alphabetical ordering within cities like Kanpur.",
    "tables": [
      "customers"
    ],
    "constraints": "Use ORDER BY city ASC, name ASC.",
    "orderMatters": true,
    "requiredKeywords": [
      "ORDER BY"
    ],
    "hint": "SELECT customer_id, name, city FROM customers ORDER BY city ASC, name ASC;",
    "explanation": "Multi-column ORDER BY sorts by city first, then orders Asha Verma before Imran Khan inside Kanpur.",
    "solutionSql": "SELECT customer_id, name, city FROM customers ORDER BY city ASC, name ASC;",
    "expectedPreview": {
      "columns": [
        "customer_id",
        "name",
        "city"
      ],
      "rows": [
        [
          3,
          "Meera Joshi",
          "Delhi"
        ],
        [
          1,
          "Asha Verma",
          "Kanpur"
        ],
        [
          4,
          "Imran Khan",
          "Kanpur"
        ],
        [
          2,
          "Rahul Singh",
          "Lucknow"
        ],
        [
          5,
          "Priya Nair",
          "Mumbai"
        ]
      ],
      "totalRows": 5
    }
  },
  {
    "id": "q83",
    "title": "Paginated Products Using LIMIT & OFFSET",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Easy",
    "difficultyOrder": 2,
    "topic": "ORDER BY, UPDATE & ALTER",
    "topicModuleId": "day2-m2",
    "db": "ecommerce_db",
    "domain": "E-Commerce & Retail",
    "marks": 15,
    "sourceRef": "Day 2, LIMIT / OFFSET",
    "statement": "Return product_name and unit_price for the 2nd and 3rd most expensive products in ecommerce_db using ORDER BY unit_price DESC LIMIT 2 OFFSET 1.",
    "context": "Storefront pagination skips the #1 flagship item to display the next two premium products.",
    "tables": [
      "products"
    ],
    "constraints": "Use ORDER BY unit_price DESC LIMIT 2 OFFSET 1.",
    "orderMatters": true,
    "requiredKeywords": [
      "ORDER BY",
      "LIMIT",
      "OFFSET"
    ],
    "hint": "SELECT product_name, unit_price FROM products ORDER BY unit_price DESC LIMIT 2 OFFSET 1;",
    "explanation": "OFFSET 1 skips the highest row (Ultrabook Pro 14) and LIMIT 2 returns Ergonomic Office Chair and Smart Fitness Watch.",
    "solutionSql": "SELECT product_name, unit_price FROM products ORDER BY unit_price DESC LIMIT 2 OFFSET 1;",
    "expectedPreview": {
      "columns": [
        "product_name",
        "unit_price"
      ],
      "rows": [
        [
          "Ergonomic Office Chair",
          14500
        ],
        [
          "Smart Fitness Watch",
          8900
        ]
      ],
      "totalRows": 2
    }
  },
  {
    "id": "q84",
    "title": "Sort Employees by Status & Tenure (HR)",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Medium",
    "difficultyOrder": 3,
    "topic": "ORDER BY, UPDATE & ALTER",
    "topicModuleId": "day2-m2",
    "db": "hr_db",
    "domain": "Human Resources",
    "marks": 15,
    "sourceRef": "Day 2, Slide 23",
    "statement": "Return emp_id, emp_name, status, and hire_date from employees ordered by status ASC, hire_date ASC.",
    "context": "HR groups Active employees before Resigned employees, showing longest-tenured staff first.",
    "tables": [
      "employees"
    ],
    "constraints": "Use ORDER BY status ASC, hire_date ASC.",
    "orderMatters": true,
    "requiredKeywords": [
      "ORDER BY"
    ],
    "hint": "SELECT emp_id, emp_name, status, hire_date FROM employees ORDER BY status ASC, hire_date ASC;",
    "explanation": "ISO date strings ('YYYY-MM-DD') sort chronologically from earliest hire_date to latest.",
    "solutionSql": "SELECT emp_id, emp_name, status, hire_date FROM employees ORDER BY status ASC, hire_date ASC;",
    "expectedPreview": {
      "columns": [
        "emp_id",
        "emp_name",
        "status",
        "hire_date"
      ],
      "rows": [
        [
          2,
          "Meenakshi Iyer",
          "Active",
          "2020-02-15"
        ],
        [
          6,
          "Ritu Chauhan",
          "Active",
          "2020-08-20"
        ],
        [
          4,
          "Tanya Kapoor",
          "Active",
          "2021-01-12"
        ],
        [
          1,
          "Siddharth Rao",
          "Active",
          "2021-04-10"
        ],
        [
          3,
          "Pranav Joshi",
          "Active",
          "2022-06-01"
        ],
        [
          5,
          "Deepak Verma",
          "Active",
          "2022-09-05"
        ]
      ],
      "totalRows": 8
    }
  },
  {
    "id": "q85",
    "title": "Safe UPDATE on Employee Department & Salary",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Medium",
    "difficultyOrder": 3,
    "topic": "ORDER BY, UPDATE & ALTER",
    "topicModuleId": "day2-m2",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 15,
    "sourceRef": "Day 2, Slide 26–29",
    "statement": "Update employees setting department = 'Finance' and salary = 33000 for emp_id = 2, then return SELECT emp_id, emp_name, department, salary FROM employees WHERE emp_id = 2;",
    "context": "Always target specific rows with WHERE in UPDATE so other employees are untouched.",
    "tables": [
      "employees"
    ],
    "constraints": "Update multiple columns separated by commas where emp_id = 2.",
    "orderMatters": false,
    "requiredKeywords": [
      "UPDATE",
      "SET",
      "WHERE"
    ],
    "hint": "UPDATE employees SET department = 'Finance', salary = 33000 WHERE emp_id = 2; SELECT emp_id, emp_name, department, salary FROM employees WHERE emp_id = 2;",
    "explanation": "One UPDATE statement can change multiple columns when separated by commas before WHERE.",
    "solutionSql": "UPDATE employees SET department = 'Finance', salary = 33000 WHERE emp_id = 2;\nSELECT emp_id, emp_name, department, salary FROM employees WHERE emp_id = 2;",
    "expectedPreview": {
      "columns": [
        "emp_id",
        "emp_name",
        "department",
        "salary"
      ],
      "rows": [
        [
          2,
          "Neha Sharma",
          "Finance",
          33000
        ]
      ],
      "totalRows": 1
    }
  },
  {
    "id": "q86",
    "title": "Apply 10% Price Hike to Accessories (UPDATE)",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Intermediate",
    "difficultyOrder": 4,
    "topic": "ORDER BY, UPDATE & ALTER",
    "topicModuleId": "day2-m2",
    "db": "ecommerce_db",
    "domain": "E-Commerce & Retail",
    "marks": 15,
    "sourceRef": "Day 2, Slide 26–29",
    "statement": "Increase unit_price by 10% (ROUND(unit_price * 1.10, 2)) for all products in category = 'Accessories', then return SELECT product_id, product_name, unit_price FROM products WHERE category = 'Accessories' ORDER BY product_id;",
    "context": "Apply category-wide price adjustments safely using a WHERE filter.",
    "tables": [
      "products"
    ],
    "constraints": "Filter WHERE category = 'Accessories' in UPDATE.",
    "orderMatters": true,
    "requiredKeywords": [
      "UPDATE",
      "WHERE"
    ],
    "hint": "UPDATE products SET unit_price = ROUND(unit_price * 1.10, 2) WHERE category = 'Accessories'; SELECT product_id, product_name, unit_price FROM products WHERE category = 'Accessories' ORDER BY product_id;",
    "explanation": "Only Mechanical Keyboard (5800 -> 6380) and USB-C Docking Hub (3200 -> 3520) are updated.",
    "solutionSql": "UPDATE products SET unit_price = ROUND(unit_price * 1.10, 2) WHERE category = 'Accessories';\nSELECT product_id, product_name, unit_price FROM products WHERE category = 'Accessories' ORDER BY product_id;",
    "expectedPreview": {
      "columns": [
        "product_id",
        "product_name",
        "unit_price"
      ],
      "rows": [
        [
          105,
          "Mechanical Keyboard",
          6380
        ],
        [
          106,
          "USB-C Docking Hub",
          3520
        ]
      ],
      "totalRows": 2
    }
  },
  {
    "id": "q87",
    "title": "Evolve Schema with ALTER TABLE ADD COLUMN & UPDATE",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Intermediate",
    "difficultyOrder": 4,
    "topic": "ORDER BY, UPDATE & ALTER",
    "topicModuleId": "day2-m2",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 20,
    "sourceRef": "Day 2, Slide 30–31",
    "statement": "Use ALTER TABLE to add column email VARCHAR(100) to employees, update emp_id = 1 to set email = 'aman@shop.in', then return SELECT emp_id, emp_name, email FROM employees ORDER BY emp_id;",
    "context": "ALTER TABLE modifies structure (DDL) while UPDATE populates row values (DML).",
    "tables": [
      "employees"
    ],
    "constraints": "New columns default to NULL for existing rows until updated.",
    "orderMatters": true,
    "requiredKeywords": [
      "ALTER",
      "UPDATE"
    ],
    "hint": "ALTER TABLE employees ADD COLUMN email VARCHAR(100); UPDATE employees SET email = 'aman@shop.in' WHERE emp_id = 1; SELECT emp_id, emp_name, email FROM employees ORDER BY emp_id;",
    "explanation": "Shows Aman Gupta with 'aman@shop.in' and the remaining 4 employees with NULL email.",
    "solutionSql": "ALTER TABLE employees ADD COLUMN email VARCHAR(100);\nUPDATE employees SET email = 'aman@shop.in' WHERE emp_id = 1;\nSELECT emp_id, emp_name, email FROM employees ORDER BY emp_id;",
    "expectedPreview": {
      "columns": [
        "emp_id",
        "emp_name",
        "email"
      ],
      "rows": [
        [
          1,
          "Aman Gupta",
          "aman@shop.in"
        ],
        [
          2,
          "Neha Sharma",
          null
        ],
        [
          3,
          "Ravi Kumar",
          null
        ],
        [
          4,
          "Sita Rao",
          null
        ],
        [
          5,
          "Karan Mehta",
          null
        ]
      ],
      "totalRows": 5
    }
  },
  {
    "id": "q88",
    "title": "Safe DELETE Respecting Foreign Key Order",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Hard",
    "difficultyOrder": 5,
    "topic": "ORDER BY, UPDATE & ALTER",
    "topicModuleId": "day2-m2",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 20,
    "sourceRef": "Day 2, Safe DELETE",
    "statement": "Remove cancelled orders safely: first delete rows from order_items where order_id IN (SELECT order_id FROM orders WHERE status = 'Cancelled'), then delete those cancelled rows from orders, and finally return SELECT order_id, status FROM orders ORDER BY order_id;",
    "context": "Deleting a parent row before its child order_items fails under Foreign Key constraints.",
    "tables": [
      "orders",
      "order_items"
    ],
    "constraints": "Delete child order_items first, then parent orders.",
    "orderMatters": true,
    "requiredKeywords": [
      "DELETE",
      "WHERE"
    ],
    "hint": "DELETE FROM order_items WHERE order_id IN (SELECT order_id FROM orders WHERE status = 'Cancelled'); DELETE FROM orders WHERE status = 'Cancelled'; SELECT order_id, status FROM orders ORDER BY order_id;",
    "explanation": "Removing child records first lets order 1004 be deleted cleanly, leaving 5 active orders.",
    "solutionSql": "DELETE FROM order_items WHERE order_id IN (SELECT order_id FROM orders WHERE status = 'Cancelled');\nDELETE FROM orders WHERE status = 'Cancelled';\nSELECT order_id, status FROM orders ORDER BY order_id;",
    "expectedPreview": {
      "columns": [
        "order_id",
        "status"
      ],
      "rows": [
        [
          1001,
          "Delivered"
        ],
        [
          1002,
          "Delivered"
        ],
        [
          1003,
          "Shipped"
        ],
        [
          1005,
          "Delivered"
        ],
        [
          1006,
          "Delivered"
        ]
      ],
      "totalRows": 5
    }
  },
  {
    "id": "q89",
    "title": "ALTER TABLE Computed Column & Top-3 Compensation (HR)",
    "level": 1,
    "levelName": "Beginner",
    "difficulty": "Advanced",
    "difficultyOrder": 6,
    "topic": "ORDER BY, UPDATE & ALTER",
    "topicModuleId": "day2-m2",
    "db": "hr_db",
    "domain": "Human Resources",
    "marks": 20,
    "sourceRef": "Day 2, Slide 30–34",
    "statement": "Add column total_comp DECIMAL(10,2) to salaries using ALTER TABLE, populate it with UPDATE salaries SET total_comp = base_salary + bonus;, then return salary_id, emp_id, and total_comp for the top 3 earners ordered by total_comp DESC.",
    "context": "Combine DDL schema expansion, bulk DML calculation, and sorted Top-N reporting.",
    "tables": [
      "salaries"
    ],
    "constraints": "Use ALTER TABLE ADD COLUMN, UPDATE without WHERE (intended whole-table calculation), then ORDER BY ... LIMIT 3.",
    "orderMatters": true,
    "requiredKeywords": [
      "ALTER",
      "UPDATE",
      "ORDER BY",
      "LIMIT"
    ],
    "hint": "ALTER TABLE salaries ADD COLUMN total_comp DECIMAL(10,2); UPDATE salaries SET total_comp = base_salary + bonus; SELECT salary_id, emp_id, total_comp FROM salaries ORDER BY total_comp DESC LIMIT 3;",
    "explanation": "Demonstrates how DDL + DML + DQL work together in an operational payroll workflow.",
    "solutionSql": "ALTER TABLE salaries ADD COLUMN total_comp DECIMAL(10,2);\nUPDATE salaries SET total_comp = base_salary + bonus;\nSELECT salary_id, emp_id, total_comp FROM salaries ORDER BY total_comp DESC LIMIT 3;",
    "expectedPreview": {
      "columns": [
        "salary_id",
        "emp_id",
        "total_comp"
      ],
      "rows": [
        [
          2,
          2,
          210000
        ],
        [
          1,
          1,
          160000
        ],
        [
          4,
          4,
          156000
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q90",
    "title": "COUNT(*) vs COUNT(email) Data Completeness Audit",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Very Easy",
    "difficultyOrder": 1,
    "topic": "Aggregations & GROUP BY",
    "topicModuleId": "day3-m1",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 10,
    "sourceRef": "Day 3, Slide 8",
    "statement": "From customers, return total_customers using COUNT(*) and emails_present using COUNT(email).",
    "context": "Learn why COUNT(*) and COUNT(column) differ when NULL values exist.",
    "tables": [
      "customers"
    ],
    "constraints": "Return 2 columns: total_customers, emails_present.",
    "orderMatters": false,
    "requiredKeywords": [
      "COUNT"
    ],
    "hint": "SELECT COUNT(*) AS total_customers, COUNT(email) AS emails_present FROM customers;",
    "explanation": "COUNT(*) counts all 5 rows including Meera Joshi, while COUNT(email) skips Meera's NULL and returns 4.",
    "solutionSql": "SELECT COUNT(*) AS total_customers, COUNT(email) AS emails_present FROM customers;",
    "expectedPreview": {
      "columns": [
        "total_customers",
        "emails_present"
      ],
      "rows": [
        [
          5,
          4
        ]
      ],
      "totalRows": 1
    }
  },
  {
    "id": "q10",
    "title": "Customer Count per City",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Very Easy",
    "difficultyOrder": 1,
    "topic": "Aggregations & GROUP BY",
    "topicModuleId": "day3-m1",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 15,
    "sourceRef": "Day 3, Slide 11 & 39",
    "statement": "Count the number of customers in each city (aliased as customer_count), ordered by customer_count DESC, city ASC.",
    "context": "Replicate the Day 1 & Day 3 insight showing Kanpur is our biggest customer base.",
    "tables": [
      "customers"
    ],
    "constraints": "Use GROUP BY city and COUNT(*) AS customer_count.",
    "orderMatters": true,
    "requiredKeywords": [
      "GROUP BY",
      "COUNT"
    ],
    "hint": "SELECT city, COUNT(*) AS customer_count FROM customers GROUP BY city ORDER BY customer_count DESC, city ASC;",
    "explanation": "GROUP BY buckets rows by city and counts how many customers fall into each bucket.",
    "solutionSql": "SELECT city, COUNT(*) AS customer_count FROM customers GROUP BY city ORDER BY customer_count DESC, city ASC;",
    "expectedPreview": {
      "columns": [
        "city",
        "customer_count"
      ],
      "rows": [
        [
          "Kanpur",
          2
        ],
        [
          "Delhi",
          1
        ],
        [
          "Lucknow",
          1
        ],
        [
          "Mumbai",
          1
        ]
      ],
      "totalRows": 4
    }
  },
  {
    "id": "q11",
    "title": "Categories with More Than One Product",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Easy",
    "difficultyOrder": 2,
    "topic": "Aggregations & GROUP BY",
    "topicModuleId": "day3-m1",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 15,
    "sourceRef": "Day 3, Slide 15 & 40",
    "statement": "Show category and product_count for categories that have more than 1 product, ordered by category ASC.",
    "context": "Practice filtering aggregated groups with HAVING instead of WHERE.",
    "tables": [
      "products"
    ],
    "constraints": "Must use GROUP BY and HAVING COUNT(*) > 1.",
    "orderMatters": true,
    "requiredKeywords": [
      "GROUP BY",
      "HAVING"
    ],
    "hint": "SELECT category, COUNT(*) AS product_count FROM products GROUP BY category HAVING COUNT(*) > 1 ORDER BY category ASC;",
    "explanation": "HAVING filters buckets after GROUP BY, dropping Accessories (1 item) while keeping Electronics and Stationery (2 each).",
    "solutionSql": "SELECT category, COUNT(*) AS product_count FROM products GROUP BY category HAVING COUNT(*) > 1 ORDER BY category ASC;",
    "expectedPreview": {
      "columns": [
        "category",
        "product_count"
      ],
      "rows": [
        [
          "Electronics",
          2
        ],
        [
          "Stationery",
          2
        ]
      ],
      "totalRows": 2
    }
  },
  {
    "id": "q13",
    "title": "Total Units Sold per Product ID",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Easy",
    "difficultyOrder": 2,
    "topic": "Aggregations & GROUP BY",
    "topicModuleId": "day3-m1",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 15,
    "sourceRef": "Day 3, Slide 47 (Q6)",
    "statement": "From order_items, find product_id and total_units (SUM of quantity) ordered from highest total_units to lowest.",
    "context": "Inventory needs to know which product IDs move the highest unit volume.",
    "tables": [
      "order_items"
    ],
    "constraints": "Alias SUM(quantity) as total_units.",
    "orderMatters": true,
    "requiredKeywords": [
      "SUM",
      "GROUP BY"
    ],
    "hint": "SELECT product_id, SUM(quantity) AS total_units FROM order_items GROUP BY product_id ORDER BY total_units DESC;",
    "explanation": "Sums line-item quantities per product_id across all orders.",
    "solutionSql": "SELECT product_id, SUM(quantity) AS total_units FROM order_items GROUP BY product_id ORDER BY total_units DESC;",
    "expectedPreview": {
      "columns": [
        "product_id",
        "total_units"
      ],
      "rows": [
        [
          103,
          15
        ],
        [
          104,
          5
        ],
        [
          102,
          3
        ],
        [
          101,
          2
        ],
        [
          105,
          1
        ]
      ],
      "totalRows": 5
    }
  },
  {
    "id": "q12",
    "title": "Repeat Non-Cancelled Customers (WHERE + HAVING)",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Medium",
    "difficultyOrder": 3,
    "topic": "Aggregations & GROUP BY",
    "topicModuleId": "day3-m1",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 15,
    "sourceRef": "Day 3, Slide 17 & 48 (Q9)",
    "statement": "Find customer_id and order_count for customers who have 2 or more non-cancelled orders, ordered by customer_id ASC.",
    "context": "Loyalty team wants repeat buyers excluding cancelled orders.",
    "tables": [
      "orders"
    ],
    "constraints": "Filter status <> 'Cancelled' in WHERE and COUNT(*) >= 2 in HAVING.",
    "orderMatters": true,
    "requiredKeywords": [
      "WHERE",
      "GROUP BY",
      "HAVING"
    ],
    "hint": "SELECT customer_id, COUNT(*) AS order_count FROM orders WHERE status <> 'Cancelled' GROUP BY customer_id HAVING COUNT(*) >= 2 ORDER BY customer_id;",
    "explanation": "WHERE drops cancelled order 1004 before grouping, then HAVING keeps only customers with >= 2 remaining orders.",
    "solutionSql": "SELECT customer_id, COUNT(*) AS order_count FROM orders WHERE status <> 'Cancelled' GROUP BY customer_id HAVING COUNT(*) >= 2 ORDER BY customer_id;",
    "expectedPreview": {
      "columns": [
        "customer_id",
        "order_count"
      ],
      "rows": [
        [
          1,
          2
        ],
        [
          2,
          2
        ]
      ],
      "totalRows": 2
    }
  },
  {
    "id": "q35",
    "title": "Detect Same-Day Multiple Withdrawals (Banking)",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Medium",
    "difficultyOrder": 3,
    "topic": "Aggregations & GROUP BY",
    "topicModuleId": "day3-m1",
    "db": "banking_db",
    "domain": "Banking & Finance",
    "marks": 20,
    "sourceRef": "Day 3, Multi-Column GROUP BY",
    "statement": "Find accounts with 2 or more Withdrawal transactions on the same txn_date. Return account_id, txn_date, withdrawal_count, and total_withdrawn.",
    "context": "Risk screening flags rapid repeated withdrawals occurring on a single calendar day.",
    "tables": [
      "transactions"
    ],
    "constraints": "Filter txn_type = 'Withdrawal', GROUP BY account_id, txn_date, and HAVING COUNT(*) >= 2.",
    "orderMatters": false,
    "requiredKeywords": [
      "GROUP BY",
      "HAVING"
    ],
    "hint": "SELECT account_id, txn_date, COUNT(*) AS withdrawal_count, SUM(amount) AS total_withdrawn FROM transactions WHERE txn_type = 'Withdrawal' GROUP BY account_id, txn_date HAVING COUNT(*) >= 2;",
    "explanation": "Grouping by both account_id and txn_date detects account 1003's two withdrawals on 2024-05-08.",
    "solutionSql": "SELECT account_id, txn_date, COUNT(*) AS withdrawal_count, SUM(amount) AS total_withdrawn FROM transactions WHERE txn_type = 'Withdrawal' GROUP BY account_id, txn_date HAVING COUNT(*) >= 2;",
    "expectedPreview": {
      "columns": [
        "account_id",
        "txn_date",
        "withdrawal_count",
        "total_withdrawn"
      ],
      "rows": [
        [
          1003,
          "2024-05-08",
          2,
          93000
        ]
      ],
      "totalRows": 1
    }
  },
  {
    "id": "q91",
    "title": "Completed Payment Summary by Method (E-Commerce)",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Intermediate",
    "difficultyOrder": 4,
    "topic": "Aggregations & GROUP BY",
    "topicModuleId": "day3-m1",
    "db": "ecommerce_db",
    "domain": "E-Commerce & Retail",
    "marks": 20,
    "sourceRef": "Day 3, Slide 10–17",
    "statement": "For Completed payments only, show payment_method, txn_count, total_collected (SUM(amount)), and avg_ticket (ROUND(AVG(amount), 2)), ordered by total_collected DESC.",
    "context": "Finance reviews collection volume and average ticket size across UPI, Credit Card, Net Banking, and Debit Card.",
    "tables": [
      "payments"
    ],
    "constraints": "Filter payment_status = 'Completed' in WHERE before GROUP BY payment_method.",
    "orderMatters": true,
    "requiredKeywords": [
      "WHERE",
      "GROUP BY"
    ],
    "hint": "SELECT payment_method, COUNT(*) AS txn_count, SUM(amount) AS total_collected, ROUND(AVG(amount), 2) AS avg_ticket FROM payments WHERE payment_status = 'Completed' GROUP BY payment_method ORDER BY total_collected DESC;",
    "explanation": "Combines WHERE filtering with four aggregate metrics per payment method.",
    "solutionSql": "SELECT payment_method, COUNT(*) AS txn_count, SUM(amount) AS total_collected, ROUND(AVG(amount), 2) AS avg_ticket FROM payments WHERE payment_status = 'Completed' GROUP BY payment_method ORDER BY total_collected DESC;",
    "expectedPreview": {
      "columns": [
        "payment_method",
        "txn_count",
        "total_collected",
        "avg_ticket"
      ],
      "rows": [
        [
          "Credit Card",
          3,
          159400,
          53133.33
        ],
        [
          "UPI",
          4,
          46200,
          11550.0
        ],
        [
          "Net Banking",
          1,
          18900,
          18900.0
        ],
        [
          "Debit Card",
          1,
          13500,
          13500.0
        ]
      ],
      "totalRows": 4
    }
  },
  {
    "id": "q92",
    "title": "Annual Performance Rating Spread (HR)",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Intermediate",
    "difficultyOrder": 4,
    "topic": "Aggregations & GROUP BY",
    "topicModuleId": "day3-m1",
    "db": "hr_db",
    "domain": "Human Resources",
    "marks": 15,
    "sourceRef": "Day 3, Slide 9–11",
    "statement": "From performance, compute review_year, total_reviews, min_rating, max_rating, and avg_rating (ROUND to 2 decimals), grouped by review_year.",
    "context": "People Operations checks review score distribution across the company.",
    "tables": [
      "performance"
    ],
    "constraints": "Use COUNT, MIN, MAX, and ROUND(AVG(rating), 2).",
    "orderMatters": false,
    "requiredKeywords": [
      "GROUP BY",
      "MIN",
      "MAX"
    ],
    "hint": "SELECT review_year, COUNT(*) AS total_reviews, MIN(rating) AS min_rating, MAX(rating) AS max_rating, ROUND(AVG(rating), 2) AS avg_rating FROM performance GROUP BY review_year;",
    "explanation": "Summarizes the full 2024 review cycle into range and average metrics.",
    "solutionSql": "SELECT review_year, COUNT(*) AS total_reviews, MIN(rating) AS min_rating, MAX(rating) AS max_rating, ROUND(AVG(rating), 2) AS avg_rating FROM performance GROUP BY review_year;",
    "expectedPreview": {
      "columns": [
        "review_year",
        "total_reviews",
        "min_rating",
        "max_rating",
        "avg_rating"
      ],
      "rows": [
        [
          2024,
          8,
          3.2,
          4.9,
          4.21
        ]
      ],
      "totalRows": 1
    }
  },
  {
    "id": "q93",
    "title": "High-Performing Multi-Exam Students (Education)",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Hard",
    "difficultyOrder": 5,
    "topic": "Aggregations & GROUP BY",
    "topicModuleId": "day3-m1",
    "db": "education_db",
    "domain": "Education",
    "marks": 20,
    "sourceRef": "Day 3, Slide 15–17",
    "statement": "From results, find student_id, exams_taken (COUNT(*)), and avg_marks (ROUND(AVG(marks_obtained), 1)) for students who appeared in at least 2 exams AND scored an average above 75, ordered by avg_marks DESC.",
    "context": "Academic committee selects honors candidates with consistent multi-exam performance.",
    "tables": [
      "results"
    ],
    "constraints": "Use HAVING COUNT(*) >= 2 AND AVG(marks_obtained) > 75.",
    "orderMatters": true,
    "requiredKeywords": [
      "GROUP BY",
      "HAVING"
    ],
    "hint": "SELECT student_id, COUNT(*) AS exams_taken, ROUND(AVG(marks_obtained), 1) AS avg_marks FROM results GROUP BY student_id HAVING COUNT(*) >= 2 AND AVG(marks_obtained) > 75 ORDER BY avg_marks DESC;",
    "explanation": "HAVING supports compound conditions combining COUNT and AVG on the grouped student buckets.",
    "solutionSql": "SELECT student_id, COUNT(*) AS exams_taken, ROUND(AVG(marks_obtained), 1) AS avg_marks FROM results GROUP BY student_id HAVING COUNT(*) >= 2 AND AVG(marks_obtained) > 75 ORDER BY avg_marks DESC;",
    "expectedPreview": {
      "columns": [
        "student_id",
        "exams_taken",
        "avg_marks"
      ],
      "rows": [
        [
          4,
          2,
          93.5
        ],
        [
          2,
          2,
          89.5
        ],
        [
          5,
          2,
          80.0
        ],
        [
          1,
          2,
          78.0
        ]
      ],
      "totalRows": 4
    }
  },
  {
    "id": "q94",
    "title": "High-Value Recurring Subscriptions (SaaS)",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Advanced",
    "difficultyOrder": 6,
    "topic": "Aggregations & GROUP BY",
    "topicModuleId": "day3-m1",
    "db": "saas_db",
    "domain": "SaaS & Technology",
    "marks": 20,
    "sourceRef": "Day 3, Slide 15–18",
    "statement": "From payments, find sub_id, billing_months (COUNT(*)), and total_paid (SUM(amount)) for subscriptions whose total_paid > 10000, ordered by total_paid DESC, sub_id ASC.",
    "context": "Identify enterprise accounts contributing over 10,000 in Q2 billing.",
    "tables": [
      "payments"
    ],
    "constraints": "Group by sub_id and filter HAVING SUM(amount) > 10000.",
    "orderMatters": true,
    "requiredKeywords": [
      "GROUP BY",
      "HAVING",
      "SUM"
    ],
    "hint": "SELECT sub_id, COUNT(*) AS billing_months, SUM(amount) AS total_paid FROM payments GROUP BY sub_id HAVING SUM(amount) > 10000 ORDER BY total_paid DESC, sub_id ASC;",
    "explanation": "Applies SUM threshold filtering in HAVING and deterministic tie-breaking in ORDER BY.",
    "solutionSql": "SELECT sub_id, COUNT(*) AS billing_months, SUM(amount) AS total_paid FROM payments GROUP BY sub_id HAVING SUM(amount) > 10000 ORDER BY total_paid DESC, sub_id ASC;",
    "expectedPreview": {
      "columns": [
        "sub_id",
        "billing_months",
        "total_paid"
      ],
      "rows": [
        [
          101,
          3,
          23997
        ],
        [
          105,
          3,
          23997
        ]
      ],
      "totalRows": 2
    }
  },
  {
    "id": "q95",
    "title": "Uppercase City & Name Length Check",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Very Easy",
    "difficultyOrder": 1,
    "topic": "String, Date & ETL",
    "topicModuleId": "day3-m2",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 10,
    "sourceRef": "Day 3, Slide 19–20",
    "statement": "Return customer_id, name, UPPER(city) AS city_upper, and LENGTH(name) AS name_len from customers, ordered by customer_id ASC.",
    "context": "Standardize city casing and check character lengths before exporting CRM records.",
    "tables": [
      "customers"
    ],
    "constraints": "Use UPPER() and LENGTH().",
    "orderMatters": true,
    "requiredKeywords": [
      "UPPER",
      "LENGTH"
    ],
    "hint": "SELECT customer_id, name, UPPER(city) AS city_upper, LENGTH(name) AS name_len FROM customers ORDER BY customer_id ASC;",
    "explanation": "Scalar string functions transform each row independently without collapsing rows.",
    "solutionSql": "SELECT customer_id, name, UPPER(city) AS city_upper, LENGTH(name) AS name_len FROM customers ORDER BY customer_id ASC;",
    "expectedPreview": {
      "columns": [
        "customer_id",
        "name",
        "city_upper",
        "name_len"
      ],
      "rows": [
        [
          1,
          "Asha Verma",
          "KANPUR",
          10
        ],
        [
          2,
          "Rahul Singh",
          "LUCKNOW",
          11
        ],
        [
          3,
          "Meera Joshi",
          "DELHI",
          11
        ],
        [
          4,
          "Imran Khan",
          "KANPUR",
          10
        ],
        [
          5,
          "Priya Nair",
          "MUMBAI",
          10
        ]
      ],
      "totalRows": 5
    }
  },
  {
    "id": "q15",
    "title": "Product Short Codes (First 3 Letters)",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Very Easy",
    "difficultyOrder": 1,
    "topic": "String, Date & ETL",
    "topicModuleId": "day3-m2",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 15,
    "sourceRef": "Day 3, Slide 24 & 47 (Q7b)",
    "statement": "Show product_name and its first 3 characters aliased as short_code from products, ordered by product_id.",
    "context": "Warehouse labels use 3-letter prefixes for compact barcode printing.",
    "tables": [
      "products"
    ],
    "constraints": "Use SUBSTR(product_name, 1, 3) (1-based SQL indexing).",
    "orderMatters": true,
    "requiredKeywords": [
      "SELECT"
    ],
    "hint": "SELECT product_name, SUBSTR(product_name, 1, 3) AS short_code FROM products ORDER BY product_id;",
    "explanation": "SQL string positions start at 1 (not 0), so SUBSTR('Laptop', 1, 3) returns 'Lap'.",
    "solutionSql": "SELECT product_name, SUBSTR(product_name, 1, 3) AS short_code FROM products ORDER BY product_id;",
    "expectedPreview": {
      "columns": [
        "product_name",
        "short_code"
      ],
      "rows": [
        [
          "Laptop",
          "Lap"
        ],
        [
          "Headphones",
          "Hea"
        ],
        [
          "Notebook",
          "Not"
        ],
        [
          "Pen Pack",
          "Pen"
        ],
        [
          "Backpack",
          "Bac"
        ]
      ],
      "totalRows": 5
    }
  },
  {
    "id": "q14",
    "title": "Clean Raw Staging Customer Data (ETL)",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Easy",
    "difficultyOrder": 2,
    "topic": "String, Date & ETL",
    "topicModuleId": "day3-m2",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 15,
    "sourceRef": "Day 3, Slide 36 & 41",
    "statement": "Select id, trimmed raw_name as name, lowercase trimmed raw_email as email, and uppercase trimmed raw_city as city from staging_customers ordered by id.",
    "context": "Standardize messy CRM text before loading into production tables.",
    "tables": [
      "staging_customers"
    ],
    "constraints": "Use TRIM, LOWER, UPPER.",
    "orderMatters": true,
    "requiredKeywords": [
      "TRIM",
      "LOWER",
      "UPPER"
    ],
    "hint": "SELECT id, TRIM(raw_name) AS name, LOWER(TRIM(raw_email)) AS email, UPPER(TRIM(raw_city)) AS city FROM staging_customers ORDER BY id;",
    "explanation": "Nested calls execute inside-out: TRIM strips spaces first, then LOWER/UPPER normalizes letter case.",
    "solutionSql": "SELECT id, TRIM(raw_name) AS name, LOWER(TRIM(raw_email)) AS email, UPPER(TRIM(raw_city)) AS city FROM staging_customers ORDER BY id;",
    "expectedPreview": {
      "columns": [
        "id",
        "name",
        "email",
        "city"
      ],
      "rows": [
        [
          1,
          "asha verma",
          "asha@example.com",
          "KANPUR"
        ],
        [
          2,
          "rahul singh",
          "rahul@example.com",
          "LUCKNOW"
        ],
        [
          3,
          "meera joshi",
          "meera@example.com",
          "DELHI"
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q96",
    "title": "Extract Year-Month from Delivered Orders",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Easy",
    "difficultyOrder": 2,
    "topic": "String, Date & ETL",
    "topicModuleId": "day3-m2",
    "db": "ecommerce_db",
    "domain": "E-Commerce & Retail",
    "marks": 15,
    "sourceRef": "Day 3, Slide 28–31",
    "statement": "Return order_id and strftime('%Y-%m', order_date) AS order_month for all 'Delivered' orders, ordered by order_id ASC.",
    "context": "Tag every delivered order with its YYYY-MM reporting period.",
    "tables": [
      "orders"
    ],
    "constraints": "Filter status = 'Delivered' and use strftime('%Y-%m', order_date).",
    "orderMatters": true,
    "requiredKeywords": [
      "strftime",
      "WHERE"
    ],
    "hint": "SELECT order_id, strftime('%Y-%m', order_date) AS order_month FROM orders WHERE status = 'Delivered' ORDER BY order_id ASC;",
    "explanation": "Using YYYY-MM keeps months distinct across different calendar years.",
    "solutionSql": "SELECT order_id, strftime('%Y-%m', order_date) AS order_month FROM orders WHERE status = 'Delivered' ORDER BY order_id ASC;",
    "expectedPreview": {
      "columns": [
        "order_id",
        "order_month"
      ],
      "rows": [
        [
          2001,
          "2024-04"
        ],
        [
          2002,
          "2024-04"
        ],
        [
          2004,
          "2024-05"
        ],
        [
          2005,
          "2024-05"
        ],
        [
          2006,
          "2024-05"
        ],
        [
          2007,
          "2024-06"
        ]
      ],
      "totalRows": 8
    }
  },
  {
    "id": "q97",
    "title": "Convert DD-MM-YYYY Text Dates to ISO Format (ETL)",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Medium",
    "difficultyOrder": 3,
    "topic": "String, Date & ETL",
    "topicModuleId": "day3-m2",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 15,
    "sourceRef": "Day 3, Slide 30 & 36",
    "statement": "From staging_customers, return id, TRIM(raw_name) AS name, and convert raw_signup ('15-01-2024') into ISO 'YYYY-MM-DD' aliased as signup_date, ordered by id ASC.",
    "context": "CSV exports often arrive in DD-MM-YYYY format and must be converted to ISO dates during ETL.",
    "tables": [
      "staging_customers"
    ],
    "constraints": "Rebuild YYYY-MM-DD using SUBSTR(raw_signup, 7, 4) || '-' || SUBSTR(raw_signup, 4, 2) || '-' || SUBSTR(raw_signup, 1, 2).",
    "orderMatters": true,
    "requiredKeywords": [
      "SUBSTR",
      "TRIM"
    ],
    "hint": "SELECT id, TRIM(raw_name) AS name, SUBSTR(raw_signup, 7, 4) || '-' || SUBSTR(raw_signup, 4, 2) || '-' || SUBSTR(raw_signup, 1, 2) AS signup_date FROM staging_customers ORDER BY id ASC;",
    "explanation": "Reordering year, month, and day slices turns raw text into valid sortable ISO dates.",
    "solutionSql": "SELECT id, TRIM(raw_name) AS name, SUBSTR(raw_signup, 7, 4) || '-' || SUBSTR(raw_signup, 4, 2) || '-' || SUBSTR(raw_signup, 1, 2) AS signup_date FROM staging_customers ORDER BY id ASC;",
    "expectedPreview": {
      "columns": [
        "id",
        "name",
        "signup_date"
      ],
      "rows": [
        [
          1,
          "asha verma",
          "2024-01-15"
        ],
        [
          2,
          "rahul singh",
          "2024-02-10"
        ],
        [
          3,
          "meera joshi",
          "2024-03-05"
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q98",
    "title": "Strip SKU Prefix Using REPLACE (Logistics)",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Medium",
    "difficultyOrder": 3,
    "topic": "String, Date & ETL",
    "topicModuleId": "day3-m2",
    "db": "logistics_db",
    "domain": "Logistics & Supply Chain",
    "marks": 15,
    "sourceRef": "Day 3, Slide 22",
    "statement": "From products, return product_id, product_name, and REPLACE(sku, 'SKU-', '') AS short_sku, ordered by product_id ASC.",
    "context": "Warehouse barcode tags strip the redundant 'SKU-' prefix.",
    "tables": [
      "products"
    ],
    "constraints": "Use REPLACE(sku, 'SKU-', '').",
    "orderMatters": true,
    "requiredKeywords": [
      "REPLACE"
    ],
    "hint": "SELECT product_id, product_name, REPLACE(sku, 'SKU-', '') AS short_sku FROM products ORDER BY product_id ASC;",
    "explanation": "REPLACE swaps matching substrings everywhere in the string.",
    "solutionSql": "SELECT product_id, product_name, REPLACE(sku, 'SKU-', '') AS short_sku FROM products ORDER BY product_id ASC;",
    "expectedPreview": {
      "columns": [
        "product_id",
        "product_name",
        "short_sku"
      ],
      "rows": [
        [
          101,
          "LED Monitor 27",
          "A1"
        ],
        [
          102,
          "Laser Printer",
          "B2"
        ],
        [
          103,
          "Router Pro",
          "C3"
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q99",
    "title": "Compute Shipment Delay Days (Date Math)",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Intermediate",
    "difficultyOrder": 4,
    "topic": "String, Date & ETL",
    "topicModuleId": "day3-m2",
    "db": "logistics_db",
    "domain": "Logistics & Supply Chain",
    "marks": 20,
    "sourceRef": "Day 3, Slide 28",
    "statement": "For delayed shipments (delivered_date > promised_date), return shipment_id, carrier, and CAST(julianday(delivered_date) - julianday(promised_date) AS INT) AS delay_days, ordered by shipment_id ASC.",
    "context": "Measure exact SLA breach duration in days for carrier penalty reviews.",
    "tables": [
      "shipments"
    ],
    "constraints": "Subtract julianday(promised_date) from julianday(delivered_date).",
    "orderMatters": true,
    "requiredKeywords": [
      "julianday",
      "WHERE"
    ],
    "hint": "SELECT shipment_id, carrier, CAST(julianday(delivered_date) - julianday(promised_date) AS INT) AS delay_days FROM shipments WHERE delivered_date > promised_date ORDER BY shipment_id ASC;",
    "explanation": "julianday() converts ISO dates into day counts so subtracting yields exact elapsed days (3 days each for 702 and 704).",
    "solutionSql": "SELECT shipment_id, carrier, CAST(julianday(delivered_date) - julianday(promised_date) AS INT) AS delay_days FROM shipments WHERE delivered_date > promised_date ORDER BY shipment_id ASC;",
    "expectedPreview": {
      "columns": [
        "shipment_id",
        "carrier",
        "delay_days"
      ],
      "rows": [
        [
          702,
          "Delhivery",
          3
        ],
        [
          704,
          "DTDC",
          3
        ]
      ],
      "totalRows": 2
    }
  },
  {
    "id": "q100",
    "title": "Monthly Non-Cancelled Order Volume (E-Commerce)",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Intermediate",
    "difficultyOrder": 4,
    "topic": "String, Date & ETL",
    "topicModuleId": "day3-m2",
    "db": "ecommerce_db",
    "domain": "E-Commerce & Retail",
    "marks": 20,
    "sourceRef": "Day 3, Slide 31",
    "statement": "Group non-cancelled orders by strftime('%Y-%m', order_date) AS order_month and return order_month and order_count (COUNT(*)), ordered by order_month ASC.",
    "context": "Track monthly order growth across Q2 2024.",
    "tables": [
      "orders"
    ],
    "constraints": "Filter status <> 'Cancelled' and group by order_month.",
    "orderMatters": true,
    "requiredKeywords": [
      "strftime",
      "GROUP BY"
    ],
    "hint": "SELECT strftime('%Y-%m', order_date) AS order_month, COUNT(*) AS order_count FROM orders WHERE status <> 'Cancelled' GROUP BY order_month ORDER BY order_month ASC;",
    "explanation": "Combines date extraction, WHERE filtering, and GROUP BY trend reporting.",
    "solutionSql": "SELECT strftime('%Y-%m', order_date) AS order_month, COUNT(*) AS order_count FROM orders WHERE status <> 'Cancelled' GROUP BY order_month ORDER BY order_month ASC;",
    "expectedPreview": {
      "columns": [
        "order_month",
        "order_count"
      ],
      "rows": [
        [
          "2024-04",
          2
        ],
        [
          "2024-05",
          3
        ],
        [
          "2024-06",
          4
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q101",
    "title": "Standardize Account Types & Extract Open Year (Banking)",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Hard",
    "difficultyOrder": 5,
    "topic": "String, Date & ETL",
    "topicModuleId": "day3-m2",
    "db": "banking_db",
    "domain": "Banking & Finance",
    "marks": 20,
    "sourceRef": "Day 3, Slide 19–29",
    "statement": "For accounts opened before '2023-01-01', return account_id, UPPER(account_type) AS acc_type, and strftime('%Y', opened_date) AS open_year, ordered by account_id ASC.",
    "context": "Audit legacy accounts opened prior to 2023 with standardized uppercase labels.",
    "tables": [
      "accounts"
    ],
    "constraints": "Filter opened_date < '2023-01-01'.",
    "orderMatters": true,
    "requiredKeywords": [
      "UPPER",
      "strftime"
    ],
    "hint": "SELECT account_id, UPPER(account_type) AS acc_type, strftime('%Y', opened_date) AS open_year FROM accounts WHERE opened_date < '2023-01-01' ORDER BY account_id ASC;",
    "explanation": "Combines ISO date comparison, string case normalization, and year extraction.",
    "solutionSql": "SELECT account_id, UPPER(account_type) AS acc_type, strftime('%Y', opened_date) AS open_year FROM accounts WHERE opened_date < '2023-01-01' ORDER BY account_id ASC;",
    "expectedPreview": {
      "columns": [
        "account_id",
        "acc_type",
        "open_year"
      ],
      "rows": [
        [
          1001,
          "SAVINGS",
          "2022"
        ],
        [
          1002,
          "CHECKING",
          "2022"
        ],
        [
          1004,
          "SAVINGS",
          "2021"
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q102",
    "title": "Complete ETL Contact Badge & ISO Date Pipeline",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Advanced",
    "difficultyOrder": 6,
    "topic": "String, Date & ETL",
    "topicModuleId": "day3-m2",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 20,
    "sourceRef": "Day 3, Slide 21 & 36",
    "statement": "From staging_customers, return id, TRIM(raw_name) || ' <' || LOWER(TRIM(raw_email)) || '>' AS contact_badge, UPPER(TRIM(raw_city)) AS city, and ISO signup_date (from DD-MM-YYYY raw_signup), ordered by id ASC.",
    "context": "Build a complete single-query ETL transformation preparing formatted contact badges and clean dates.",
    "tables": [
      "staging_customers"
    ],
    "constraints": "Combine TRIM, LOWER, UPPER, SUBSTR, and || concatenation.",
    "orderMatters": true,
    "requiredKeywords": [
      "TRIM",
      "LOWER",
      "UPPER"
    ],
    "hint": "SELECT id, TRIM(raw_name) || ' <' || LOWER(TRIM(raw_email)) || '>' AS contact_badge, UPPER(TRIM(raw_city)) AS city, SUBSTR(raw_signup, 7, 4) || '-' || SUBSTR(raw_signup, 4, 2) || '-' || SUBSTR(raw_signup, 1, 2) AS signup_date FROM staging_customers ORDER BY id ASC;",
    "explanation": "All four raw columns are cleaned, formatted, and normalized in one pipeline.",
    "solutionSql": "SELECT id, TRIM(raw_name) || ' <' || LOWER(TRIM(raw_email)) || '>' AS contact_badge, UPPER(TRIM(raw_city)) AS city, SUBSTR(raw_signup, 7, 4) || '-' || SUBSTR(raw_signup, 4, 2) || '-' || SUBSTR(raw_signup, 1, 2) AS signup_date FROM staging_customers ORDER BY id ASC;",
    "expectedPreview": {
      "columns": [
        "id",
        "contact_badge",
        "city",
        "signup_date"
      ],
      "rows": [
        [
          1,
          "asha verma <asha@example.com>",
          "KANPUR",
          "2024-01-15"
        ],
        [
          2,
          "rahul singh <rahul@example.com>",
          "LUCKNOW",
          "2024-02-10"
        ],
        [
          3,
          "meera joshi <meera@example.com>",
          "DELHI",
          "2024-03-05"
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q103",
    "title": "Orders with Customer Names (Basic INNER JOIN)",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Very Easy",
    "difficultyOrder": 1,
    "topic": "SQL Joins",
    "topicModuleId": "day4-m1",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 10,
    "sourceRef": "Day 4, Slide 9",
    "statement": "Join orders and customers to return order_id, name, and status for all orders, ordered by order_id ASC.",
    "context": "Replace numeric customer_id codes with readable customer names.",
    "tables": [
      "orders",
      "customers"
    ],
    "constraints": "Use INNER JOIN on o.customer_id = c.customer_id.",
    "orderMatters": true,
    "requiredKeywords": [
      "JOIN"
    ],
    "hint": "SELECT o.order_id, c.name, o.status FROM orders o INNER JOIN customers c ON o.customer_id = c.customer_id ORDER BY o.order_id ASC;",
    "explanation": "INNER JOIN matches each order's customer_id to its parent customer name.",
    "solutionSql": "SELECT o.order_id, c.name, o.status FROM orders o INNER JOIN customers c ON o.customer_id = c.customer_id ORDER BY o.order_id ASC;",
    "expectedPreview": {
      "columns": [
        "order_id",
        "name",
        "status"
      ],
      "rows": [
        [
          1001,
          "Asha Verma",
          "Delivered"
        ],
        [
          1002,
          "Rahul Singh",
          "Delivered"
        ],
        [
          1003,
          "Asha Verma",
          "Shipped"
        ],
        [
          1004,
          "Meera Joshi",
          "Cancelled"
        ],
        [
          1005,
          "Imran Khan",
          "Delivered"
        ],
        [
          1006,
          "Rahul Singh",
          "Delivered"
        ]
      ],
      "totalRows": 6
    }
  },
  {
    "id": "q16",
    "title": "Customers Who Never Placed an Order (Anti-Join)",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Very Easy",
    "difficultyOrder": 1,
    "topic": "SQL Joins",
    "topicModuleId": "day4-m1",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 15,
    "sourceRef": "Day 4, Slide 13 & 30",
    "statement": "Find the name of every customer who has never placed an order using LEFT JOIN.",
    "context": "CRM wants to send a welcome discount voucher to registered users with zero orders.",
    "tables": [
      "customers",
      "orders"
    ],
    "constraints": "Use LEFT JOIN and IS NULL.",
    "orderMatters": false,
    "requiredKeywords": [
      "LEFT JOIN",
      "IS NULL"
    ],
    "hint": "SELECT c.name FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id WHERE o.order_id IS NULL;",
    "explanation": "LEFT JOIN keeps Priya Nair with order_id = NULL; WHERE o.order_id IS NULL isolates only unmatched customers.",
    "solutionSql": "SELECT c.name FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id WHERE o.order_id IS NULL;",
    "expectedPreview": {
      "columns": [
        "name"
      ],
      "rows": [
        [
          "Priya Nair"
        ]
      ],
      "totalRows": 1
    }
  },
  {
    "id": "q17",
    "title": "Orders per Customer Including Zero",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Easy",
    "difficultyOrder": 2,
    "topic": "SQL Joins",
    "topicModuleId": "day4-m1",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 15,
    "sourceRef": "Day 4, Slide 24–25 & 38 (Q9)",
    "statement": "Show every customer's name and order_count (including 0 for customers with no orders), ordered by order_count DESC, name ASC.",
    "context": "Avoid the COUNT(*) pitfall after a LEFT JOIN so Priya Nair accurately shows 0.",
    "tables": [
      "customers",
      "orders"
    ],
    "constraints": "Use LEFT JOIN and COUNT(o.order_id).",
    "orderMatters": true,
    "requiredKeywords": [
      "LEFT JOIN",
      "COUNT"
    ],
    "hint": "SELECT c.name, COUNT(o.order_id) AS order_count FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id GROUP BY c.name ORDER BY order_count DESC, c.name ASC;",
    "explanation": "Counting o.order_id skips NULLs so unmatched customers report 0 instead of 1.",
    "solutionSql": "SELECT c.name, COUNT(o.order_id) AS order_count FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id GROUP BY c.name ORDER BY order_count DESC, c.name ASC;",
    "expectedPreview": {
      "columns": [
        "name",
        "order_count"
      ],
      "rows": [
        [
          "Asha Verma",
          2
        ],
        [
          "Rahul Singh",
          2
        ],
        [
          "Imran Khan",
          1
        ],
        [
          "Meera Joshi",
          1
        ],
        [
          "Priya Nair",
          0
        ]
      ],
      "totalRows": 5
    }
  },
  {
    "id": "q42",
    "title": "Branch Deposit Balance Summary (Banking)",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Easy",
    "difficultyOrder": 2,
    "topic": "SQL Joins",
    "topicModuleId": "day4-m1",
    "db": "banking_db",
    "domain": "Banking & Finance",
    "marks": 20,
    "sourceRef": "Interview Challenge",
    "statement": "For each branch_name, calculate account_count and total_balance ordered by total_balance DESC.",
    "context": "Regional banking review comparing total deposits managed per branch.",
    "tables": [
      "branches",
      "accounts"
    ],
    "constraints": "Group by branch_name.",
    "orderMatters": true,
    "requiredKeywords": [
      "JOIN",
      "SUM"
    ],
    "hint": "SELECT b.branch_name, COUNT(a.account_id) AS account_count, SUM(a.balance) AS total_balance FROM branches b INNER JOIN accounts a ON b.branch_id = a.branch_id GROUP BY b.branch_name ORDER BY total_balance DESC;",
    "explanation": "Joins branches to accounts on branch_id and aggregates count and sum per branch.",
    "solutionSql": "SELECT b.branch_name, COUNT(a.account_id) AS account_count, SUM(a.balance) AS total_balance FROM branches b INNER JOIN accounts a ON b.branch_id = a.branch_id GROUP BY b.branch_name ORDER BY total_balance DESC;",
    "isInterview": true,
    "interviewCat": "B. Intermediate SQL Interview Questions",
    "expectedPreview": {
      "columns": [
        "branch_name",
        "account_count",
        "total_balance"
      ],
      "rows": [
        [
          "Connaught Place Main",
          2,
          865000
        ],
        [
          "MG Road Central",
          2,
          362000
        ],
        [
          "BKC Corporate",
          2,
          200000
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q18",
    "title": "Revenue per Product (Join + GROUP BY)",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Medium",
    "difficultyOrder": 3,
    "topic": "SQL Joins",
    "topicModuleId": "day4-m1",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 20,
    "sourceRef": "Day 4, Slide 20–21",
    "statement": "Calculate total revenue (SUM of quantity * price) for each product_name across all orders, ordered by revenue DESC.",
    "context": "Identify which products carry the business revenue.",
    "tables": [
      "order_items",
      "products"
    ],
    "constraints": "Columns: product_name, revenue.",
    "orderMatters": true,
    "requiredKeywords": [
      "JOIN",
      "SUM",
      "GROUP BY"
    ],
    "hint": "SELECT p.product_name, SUM(oi.quantity * p.price) AS revenue FROM order_items oi INNER JOIN products p ON oi.product_id = p.product_id GROUP BY p.product_name ORDER BY revenue DESC;",
    "explanation": "Multiplies quantity by product price across line items and sums per product.",
    "solutionSql": "SELECT p.product_name, SUM(oi.quantity * p.price) AS revenue FROM order_items oi INNER JOIN products p ON oi.product_id = p.product_id GROUP BY p.product_name ORDER BY revenue DESC;",
    "expectedPreview": {
      "columns": [
        "product_name",
        "revenue"
      ],
      "rows": [
        [
          "Laptop",
          110000
        ],
        [
          "Headphones",
          7500
        ],
        [
          "Backpack",
          1800
        ],
        [
          "Notebook",
          900
        ],
        [
          "Pen Pack",
          600
        ]
      ],
      "totalRows": 5
    }
  },
  {
    "id": "q20",
    "title": "Average Salary & Headcount by Department (HR)",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Medium",
    "difficultyOrder": 3,
    "topic": "SQL Joins",
    "topicModuleId": "day4-m1",
    "db": "hr_db",
    "domain": "Human Resources",
    "marks": 15,
    "sourceRef": "Domain Practice",
    "statement": "Show dept_name, emp_count (active employees only), and rounded avg_salary (ROUND to 0 decimals) ordered by avg_salary DESC.",
    "context": "HR leadership is reviewing active headcount and average base pay across departments.",
    "tables": [
      "departments",
      "employees",
      "salaries"
    ],
    "constraints": "Filter e.status = 'Active'.",
    "orderMatters": true,
    "requiredKeywords": [
      "JOIN",
      "GROUP BY"
    ],
    "hint": "SELECT d.dept_name, COUNT(e.emp_id) AS emp_count, ROUND(AVG(s.base_salary), 0) AS avg_salary FROM departments d INNER JOIN employees e ON d.dept_id = e.dept_id INNER JOIN salaries s ON e.emp_id = s.emp_id WHERE e.status = 'Active' GROUP BY d.dept_name ORDER BY avg_salary DESC;",
    "explanation": "3-table join filtering active employees before grouping by department.",
    "solutionSql": "SELECT d.dept_name, COUNT(e.emp_id) AS emp_count, ROUND(AVG(s.base_salary), 0) AS avg_salary FROM departments d INNER JOIN employees e ON d.dept_id = e.dept_id INNER JOIN salaries s ON e.emp_id = s.emp_id WHERE e.status = 'Active' GROUP BY d.dept_name ORDER BY avg_salary DESC;",
    "expectedPreview": {
      "columns": [
        "dept_name",
        "emp_count",
        "avg_salary"
      ],
      "rows": [
        [
          "Engineering",
          3,
          149333.0
        ],
        [
          "Data Analytics",
          2,
          116500.0
        ],
        [
          "Sales",
          2,
          110000.0
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q39",
    "title": "Active Customer Retention: Repeat Buyers Only",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Intermediate",
    "difficultyOrder": 4,
    "topic": "SQL Joins",
    "topicModuleId": "day4-m1",
    "db": "ecommerce_db",
    "domain": "E-Commerce & Retail",
    "marks": 20,
    "sourceRef": "Interview Challenge",
    "statement": "Identify repeat customers who placed at least 2 non-cancelled orders. Return full_name, city, and order_count ordered by order_count DESC, full_name ASC.",
    "context": "Measuring repeat customer cohorts cleanly in Data Analyst interviews.",
    "tables": [
      "customers",
      "orders"
    ],
    "constraints": "Exclude Cancelled orders and use HAVING COUNT(o.order_id) >= 2.",
    "orderMatters": true,
    "requiredKeywords": [
      "JOIN",
      "HAVING"
    ],
    "hint": "SELECT c.full_name, c.city, COUNT(o.order_id) AS order_count FROM customers c INNER JOIN orders o ON c.customer_id = o.customer_id WHERE o.status <> 'Cancelled' GROUP BY c.customer_id, c.full_name, c.city HAVING COUNT(o.order_id) >= 2 ORDER BY order_count DESC, c.full_name ASC;",
    "explanation": "Groups by customer_id alongside full_name and city so same-named buyers never merge.",
    "solutionSql": "SELECT c.full_name, c.city, COUNT(o.order_id) AS order_count FROM customers c INNER JOIN orders o ON c.customer_id = o.customer_id WHERE o.status <> 'Cancelled' GROUP BY c.customer_id, c.full_name, c.city HAVING COUNT(o.order_id) >= 2 ORDER BY order_count DESC, c.full_name ASC;",
    "isInterview": true,
    "interviewCat": "A. Entry-Level SQL Interview Questions",
    "expectedPreview": {
      "columns": [
        "full_name",
        "city",
        "order_count"
      ],
      "rows": [
        [
          "Aarav Patel",
          "Mumbai",
          3
        ],
        [
          "Diya Sharma",
          "Bengaluru",
          2
        ]
      ],
      "totalRows": 2
    }
  },
  {
    "id": "q40",
    "title": "Doctor Workload & Completed Appointments (Healthcare)",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Intermediate",
    "difficultyOrder": 4,
    "topic": "SQL Joins",
    "topicModuleId": "day4-m1",
    "db": "healthcare_db",
    "domain": "Healthcare",
    "marks": 20,
    "sourceRef": "Interview Challenge",
    "statement": "Show doctor_name, dept_name, and completed_appts (count of Completed appointments) for every doctor, ordered by completed_appts DESC, doctor_name ASC.",
    "context": "Hospital staffing review measuring specialist utilization without dropping doctors who have 0 completed visits.",
    "tables": [
      "doctors",
      "departments",
      "appointments"
    ],
    "constraints": "Include only Completed appointments in LEFT JOIN ON clause.",
    "orderMatters": true,
    "requiredKeywords": [
      "JOIN",
      "GROUP BY"
    ],
    "hint": "SELECT d.doctor_name, dp.dept_name, COUNT(a.appt_id) AS completed_appts FROM doctors d INNER JOIN departments dp ON d.dept_id = dp.dept_id LEFT JOIN appointments a ON d.doctor_id = a.doctor_id AND a.status = 'Completed' GROUP BY d.doctor_id, d.doctor_name, dp.dept_name ORDER BY completed_appts DESC, d.doctor_name ASC;",
    "explanation": "Placing a.status = 'Completed' inside ON rather than WHERE preserves every doctor even if they had zero completed appointments.",
    "solutionSql": "SELECT d.doctor_name, dp.dept_name, COUNT(a.appt_id) AS completed_appts FROM doctors d INNER JOIN departments dp ON d.dept_id = dp.dept_id LEFT JOIN appointments a ON d.doctor_id = a.doctor_id AND a.status = 'Completed' GROUP BY d.doctor_id, d.doctor_name, dp.dept_name ORDER BY completed_appts DESC, d.doctor_name ASC;",
    "isInterview": true,
    "interviewCat": "A. Entry-Level SQL Interview Questions",
    "expectedPreview": {
      "columns": [
        "doctor_name",
        "dept_name",
        "completed_appts"
      ],
      "rows": [
        [
          "Dr. Anjali Mehta",
          "Cardiology",
          3
        ],
        [
          "Dr. Rekha Rao",
          "Pediatrics",
          1
        ],
        [
          "Dr. Suresh Nair",
          "Orthopedics",
          1
        ],
        [
          "Dr. Vivek Khanna",
          "General Medicine",
          1
        ]
      ],
      "totalRows": 4
    }
  },
  {
    "id": "q19",
    "title": "Total Spent per Customer (4-Table Join)",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Hard",
    "difficultyOrder": 5,
    "topic": "SQL Joins",
    "topicModuleId": "day4-m1",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 25,
    "sourceRef": "Day 4, Slide 22–23",
    "statement": "Calculate total_spent per customer name excluding 'Cancelled' orders, ordered by total_spent DESC.",
    "context": "Finance needs net customer spend across all 4 core shop tables.",
    "tables": [
      "customers",
      "orders",
      "order_items",
      "products"
    ],
    "constraints": "Exclude Cancelled orders via WHERE o.status <> 'Cancelled'.",
    "orderMatters": true,
    "requiredKeywords": [
      "JOIN",
      "WHERE",
      "GROUP BY"
    ],
    "hint": "Join customers -> orders -> order_items -> products, filter status <> 'Cancelled', GROUP BY c.name.",
    "explanation": "Chains 4 tables along PK=FK links and aggregates line-item revenue per customer.",
    "solutionSql": "SELECT c.name, SUM(oi.quantity * p.price) AS total_spent FROM customers c INNER JOIN orders o ON c.customer_id = o.customer_id INNER JOIN order_items oi ON o.order_id = oi.order_id INNER JOIN products p ON oi.product_id = p.product_id WHERE o.status <> 'Cancelled' GROUP BY c.name ORDER BY total_spent DESC;",
    "expectedPreview": {
      "columns": [
        "name",
        "total_spent"
      ],
      "rows": [
        [
          "Asha Verma",
          59300
        ],
        [
          "Rahul Singh",
          55900
        ],
        [
          "Imran Khan",
          600
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q46",
    "title": "Business Case: Healthcare Paid Revenue by Department",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Hard",
    "difficultyOrder": 5,
    "topic": "SQL Joins",
    "topicModuleId": "day4-m1",
    "db": "healthcare_db",
    "domain": "Healthcare",
    "marks": 25,
    "sourceRef": "Interview Challenge",
    "statement": "Calculate total paid_revenue per dept_name (where billing.paid_status = 'Paid'), ordered by paid_revenue DESC.",
    "context": "Hospital finance needs department-wise realized cash collections.",
    "tables": [
      "departments",
      "doctors",
      "appointments",
      "billing"
    ],
    "constraints": "4-table join filtering b.paid_status = 'Paid'.",
    "orderMatters": true,
    "requiredKeywords": [
      "JOIN",
      "SUM"
    ],
    "hint": "Join departments -> doctors -> appointments -> billing WHERE b.paid_status = 'Paid'.",
    "explanation": "Connects department hierarchy through doctors and appointments down to paid billing invoices.",
    "solutionSql": "SELECT dp.dept_name, SUM(b.total_amount) AS paid_revenue FROM departments dp INNER JOIN doctors d ON dp.dept_id = d.dept_id INNER JOIN appointments a ON d.doctor_id = a.doctor_id INNER JOIN billing b ON a.appt_id = b.appt_id WHERE b.paid_status = 'Paid' GROUP BY dp.dept_name ORDER BY paid_revenue DESC;",
    "isInterview": true,
    "interviewCat": "D. Real-World Business Case Studies",
    "expectedPreview": {
      "columns": [
        "dept_name",
        "paid_revenue"
      ],
      "rows": [
        [
          "Cardiology",
          13200
        ],
        [
          "Orthopedics",
          2800
        ],
        [
          "Pediatrics",
          1200
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q48",
    "title": "Company-Style Challenge: High-Risk Churn Signal (SaaS)",
    "level": 2,
    "levelName": "Intermediate",
    "difficulty": "Advanced",
    "difficultyOrder": 6,
    "topic": "SQL Joins",
    "topicModuleId": "day4-m1",
    "db": "saas_db",
    "domain": "SaaS & Technology",
    "marks": 30,
    "sourceRef": "Interview Challenge",
    "statement": "Compare average active_days and average queries_run in May 2024 between Active vs Churned subscriptions. Return status, user_count, avg_active_days, and avg_queries (rounded to 1 decimal), ordered by avg_active_days DESC.",
    "context": "Quantify behavioral engagement drop prior to subscription churn.",
    "tables": [
      "subscriptions",
      "usage_logs"
    ],
    "constraints": "Join subscriptions and usage_logs on user_id.",
    "orderMatters": true,
    "requiredKeywords": [
      "JOIN",
      "AVG",
      "GROUP BY"
    ],
    "hint": "Join subscriptions s and usage_logs u on s.user_id = u.user_id, GROUP BY s.status.",
    "explanation": "Shows Active users averaged 23.8 active days & 338.8 queries vs just 3.5 days & 15.0 queries for Churned users.",
    "solutionSql": "SELECT s.status, COUNT(*) AS user_count, ROUND(AVG(u.active_days), 1) AS avg_active_days, ROUND(AVG(u.queries_run), 1) AS avg_queries FROM subscriptions s INNER JOIN usage_logs u ON s.user_id = u.user_id GROUP BY s.status ORDER BY avg_active_days DESC;",
    "isInterview": true,
    "interviewCat": "E. Company-Style SQL Challenges",
    "expectedPreview": {
      "columns": [
        "status",
        "user_count",
        "avg_active_days",
        "avg_queries"
      ],
      "rows": [
        [
          "Active",
          4,
          23.8,
          338.8
        ],
        [
          "Churned",
          2,
          3.5,
          15.0
        ]
      ],
      "totalRows": 2
    }
  },
  {
    "id": "q21",
    "title": "Products Priced Above Average (Scalar Subquery)",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Very Easy",
    "difficultyOrder": 1,
    "topic": "Subqueries",
    "topicModuleId": "day5-m1",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 15,
    "sourceRef": "Day 5, Slide 7 & 33",
    "statement": "Find product_name and price for products priced strictly above the overall average product price.",
    "context": "Avoid hard-coding 11896 by computing AVG(price) dynamically in a subquery.",
    "tables": [
      "products"
    ],
    "constraints": "Use a scalar subquery in WHERE.",
    "orderMatters": false,
    "requiredKeywords": [
      "SELECT",
      "AVG"
    ],
    "hint": "SELECT product_name, price FROM products WHERE price > (SELECT AVG(price) FROM products);",
    "explanation": "The inner scalar subquery runs once to compute 11896, and only Laptop (55000) exceeds it.",
    "solutionSql": "SELECT product_name, price FROM products WHERE price > (SELECT AVG(price) FROM products);",
    "expectedPreview": {
      "columns": [
        "product_name",
        "price"
      ],
      "rows": [
        [
          "Laptop",
          55000
        ]
      ],
      "totalRows": 1
    }
  },
  {
    "id": "q104",
    "title": "Employees Earning Above Company Average Salary (HR)",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Very Easy",
    "difficultyOrder": 1,
    "topic": "Subqueries",
    "topicModuleId": "day5-m1",
    "db": "hr_db",
    "domain": "Human Resources",
    "marks": 15,
    "sourceRef": "Day 5, Slide 7",
    "statement": "Return emp_id and base_salary from salaries where base_salary > (SELECT AVG(base_salary) FROM salaries), ordered by base_salary DESC.",
    "context": "Benchmark higher-paid staff dynamically against the company's average base pay.",
    "tables": [
      "salaries"
    ],
    "constraints": "Use a scalar subquery inside WHERE.",
    "orderMatters": true,
    "requiredKeywords": [
      "SELECT",
      "AVG"
    ],
    "hint": "SELECT emp_id, base_salary FROM salaries WHERE base_salary > (SELECT AVG(base_salary) FROM salaries) ORDER BY base_salary DESC;",
    "explanation": "Dynamic scalar threshold compares each employee's base_salary against the overall mean (~121,625).",
    "solutionSql": "SELECT emp_id, base_salary FROM salaries WHERE base_salary > (SELECT AVG(base_salary) FROM salaries) ORDER BY base_salary DESC;",
    "expectedPreview": {
      "columns": [
        "emp_id",
        "base_salary"
      ],
      "rows": [
        [
          2,
          185000
        ],
        [
          1,
          145000
        ],
        [
          4,
          138000
        ],
        [
          6,
          132000
        ]
      ],
      "totalRows": 4
    }
  },
  {
    "id": "q105",
    "title": "Customers with Delivered Orders (IN Subquery)",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Easy",
    "difficultyOrder": 2,
    "topic": "Subqueries",
    "topicModuleId": "day5-m1",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 15,
    "sourceRef": "Day 5, Slide 9",
    "statement": "Find customer_id and name of customers who have placed at least one 'Delivered' order using an IN subquery, ordered by customer_id ASC.",
    "context": "Filter parent records using a dynamic list of customer IDs returned by an inner query.",
    "tables": [
      "customers",
      "orders"
    ],
    "constraints": "Use WHERE customer_id IN (SELECT customer_id FROM orders WHERE status = 'Delivered').",
    "orderMatters": true,
    "requiredKeywords": [
      "IN",
      "WHERE"
    ],
    "hint": "SELECT customer_id, name FROM customers WHERE customer_id IN (SELECT customer_id FROM orders WHERE status = 'Delivered') ORDER BY customer_id ASC;",
    "explanation": "Unlike a JOIN, an IN subquery never duplicates customer rows even if a customer has multiple Delivered orders.",
    "solutionSql": "SELECT customer_id, name FROM customers WHERE customer_id IN (SELECT customer_id FROM orders WHERE status = 'Delivered') ORDER BY customer_id ASC;",
    "expectedPreview": {
      "columns": [
        "customer_id",
        "name"
      ],
      "rows": [
        [
          1,
          "Asha Verma"
        ],
        [
          2,
          "Rahul Singh"
        ],
        [
          4,
          "Imran Khan"
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q106",
    "title": "Employees Without Prior Job History (NOT EXISTS)",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Easy",
    "difficultyOrder": 2,
    "topic": "Subqueries",
    "topicModuleId": "day5-m1",
    "db": "hr_db",
    "domain": "Human Resources",
    "marks": 15,
    "sourceRef": "Day 5, Slide 11 & EXISTS",
    "statement": "Find emp_id and emp_name from employees who have no rows in job_history using NOT EXISTS, ordered by emp_id ASC.",
    "context": "NOT EXISTS safely identifies unmatched rows without falling into the NOT IN NULL trap.",
    "tables": [
      "employees",
      "job_history"
    ],
    "constraints": "Use WHERE NOT EXISTS (SELECT 1 FROM job_history j WHERE j.emp_id = e.emp_id).",
    "orderMatters": true,
    "requiredKeywords": [
      "NOT EXISTS"
    ],
    "hint": "SELECT e.emp_id, e.emp_name FROM employees e WHERE NOT EXISTS (SELECT 1 FROM job_history j WHERE j.emp_id = e.emp_id) ORDER BY e.emp_id ASC;",
    "explanation": "Returns the 5 employees still in their original role with no recorded job_history transitions.",
    "solutionSql": "SELECT e.emp_id, e.emp_name FROM employees e WHERE NOT EXISTS (SELECT 1 FROM job_history j WHERE j.emp_id = e.emp_id) ORDER BY e.emp_id ASC;",
    "expectedPreview": {
      "columns": [
        "emp_id",
        "emp_name"
      ],
      "rows": [
        [
          1,
          "Siddharth Rao"
        ],
        [
          3,
          "Pranav Joshi"
        ],
        [
          5,
          "Deepak Verma"
        ],
        [
          7,
          "Alok Mishra"
        ],
        [
          8,
          "Neha Kulkarni"
        ]
      ],
      "totalRows": 5
    }
  },
  {
    "id": "q107",
    "title": "Customers Holding Delinquent Loans (Banking)",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Medium",
    "difficultyOrder": 3,
    "topic": "Subqueries",
    "topicModuleId": "day5-m1",
    "db": "banking_db",
    "domain": "Banking & Finance",
    "marks": 15,
    "sourceRef": "Day 5, Slide 9–10",
    "statement": "Return customer_id, full_name, and credit_score for customers who appear in loans with status = 'Delinquent', ordered by customer_id ASC.",
    "context": "Collections wants the customer profiles tied to delinquent loans.",
    "tables": [
      "customers",
      "loans"
    ],
    "constraints": "Use IN or EXISTS subquery on loans.",
    "orderMatters": true,
    "requiredKeywords": [
      "WHERE",
      "IN"
    ],
    "hint": "SELECT customer_id, full_name, credit_score FROM customers WHERE customer_id IN (SELECT customer_id FROM loans WHERE status = 'Delinquent') ORDER BY customer_id ASC;",
    "explanation": "Isolates Arjun Nair (660) and Farhan Qureshi (615) cleanly without row duplication.",
    "solutionSql": "SELECT customer_id, full_name, credit_score FROM customers WHERE customer_id IN (SELECT customer_id FROM loans WHERE status = 'Delinquent') ORDER BY customer_id ASC;",
    "expectedPreview": {
      "columns": [
        "customer_id",
        "full_name",
        "credit_score"
      ],
      "rows": [
        [
          3,
          "Arjun Nair",
          660
        ],
        [
          5,
          "Farhan Qureshi",
          615
        ]
      ],
      "totalRows": 2
    }
  },
  {
    "id": "q108",
    "title": "Above-Average Scorers in SQL Midterm (Education)",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Medium",
    "difficultyOrder": 3,
    "topic": "Subqueries",
    "topicModuleId": "day5-m1",
    "db": "education_db",
    "domain": "Education",
    "marks": 20,
    "sourceRef": "Day 5, Slide 7–9",
    "statement": "Find student_name for students whose marks_obtained in exam_id = 1 exceed the average marks of exam_id = 1, ordered by student_name ASC.",
    "context": "Identify learners beating the SQL Midterm cohort average.",
    "tables": [
      "students",
      "results"
    ],
    "constraints": "Join students & results for exam_id = 1 and compare against a scalar AVG subquery for exam_id = 1.",
    "orderMatters": true,
    "requiredKeywords": [
      "AVG",
      "WHERE"
    ],
    "hint": "SELECT s.student_name FROM students s JOIN results r ON s.student_id = r.student_id WHERE r.exam_id = 1 AND r.marks_obtained > (SELECT AVG(marks_obtained) FROM results WHERE exam_id = 1) ORDER BY s.student_name ASC;",
    "explanation": "Both the outer filter and inner subquery scope specifically to exam_id = 1.",
    "solutionSql": "SELECT s.student_name FROM students s JOIN results r ON s.student_id = r.student_id WHERE r.exam_id = 1 AND r.marks_obtained > (SELECT AVG(marks_obtained) FROM results WHERE exam_id = 1) ORDER BY s.student_name ASC;",
    "expectedPreview": {
      "columns": [
        "student_name"
      ],
      "rows": [
        [
          "Anil Kumar"
        ],
        [
          "Bhavna Singh"
        ],
        [
          "Divya Nair"
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q23",
    "title": "Products Above Own Category Average (Correlated)",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Intermediate",
    "difficultyOrder": 4,
    "topic": "Subqueries",
    "topicModuleId": "day5-m1",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 20,
    "sourceRef": "Day 5, Slide 13–14",
    "statement": "Using a correlated subquery, return product_name, category, and price for products priced strictly above their own category's average price, ordered by price DESC.",
    "context": "Compare each item against its peer category rather than the global catalog average.",
    "tables": [
      "products"
    ],
    "constraints": "Correlate inner alias p2.category = p.category.",
    "orderMatters": true,
    "requiredKeywords": [
      "AVG",
      "WHERE"
    ],
    "hint": "WHERE p.price > (SELECT AVG(p2.price) FROM products p2 WHERE p2.category = p.category)",
    "explanation": "Inner query re-evaluates per category: Laptop beats Electronics avg (28750) and Pen Pack beats Stationery avg (90).",
    "solutionSql": "SELECT p.product_name, p.category, p.price FROM products p WHERE p.price > (SELECT AVG(p2.price) FROM products p2 WHERE p2.category = p.category) ORDER BY p.price DESC;",
    "expectedPreview": {
      "columns": [
        "product_name",
        "category",
        "price"
      ],
      "rows": [
        [
          "Laptop",
          "Electronics",
          55000
        ],
        [
          "Pen Pack",
          "Stationery",
          120
        ]
      ],
      "totalRows": 2
    }
  },
  {
    "id": "q24",
    "title": "Each Customer's Latest Order (Correlated Subquery)",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Intermediate",
    "difficultyOrder": 4,
    "topic": "Subqueries",
    "topicModuleId": "day5-m1",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 20,
    "sourceRef": "Day 5, Slide 15 & 34",
    "statement": "Return customer_id, order_id, and order_date for the most recent order placed by each customer, ordered by customer_id ASC.",
    "context": "Support agents need each active customer's latest order at a glance.",
    "tables": [
      "orders"
    ],
    "constraints": "Use a correlated subquery with MAX(order_date).",
    "orderMatters": true,
    "requiredKeywords": [
      "MAX"
    ],
    "hint": "WHERE o.order_date = (SELECT MAX(o2.order_date) FROM orders o2 WHERE o2.customer_id = o.customer_id)",
    "explanation": "Matches each order's date against that specific customer's MAX(order_date).",
    "solutionSql": "SELECT o.customer_id, o.order_id, o.order_date FROM orders o WHERE o.order_date = (SELECT MAX(o2.order_date) FROM orders o2 WHERE o2.customer_id = o.customer_id) ORDER BY o.customer_id;",
    "expectedPreview": {
      "columns": [
        "customer_id",
        "order_id",
        "order_date"
      ],
      "rows": [
        [
          1,
          1003,
          "2024-05-10"
        ],
        [
          2,
          1006,
          "2024-06-20"
        ],
        [
          3,
          1004,
          "2024-06-01"
        ],
        [
          4,
          1005,
          "2024-06-15"
        ]
      ],
      "totalRows": 4
    }
  },
  {
    "id": "q109",
    "title": "Highest Paid Employee in Each Department (Correlated Subquery)",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Hard",
    "difficultyOrder": 5,
    "topic": "Subqueries",
    "topicModuleId": "day5-m1",
    "db": "hr_db",
    "domain": "Human Resources",
    "marks": 25,
    "sourceRef": "Interview Challenge",
    "statement": "Using a correlated subquery, find the highest-paid employee (base_salary) in each department. Return dept_name, emp_name, and base_salary ordered by base_salary DESC.",
    "context": "Classic SQL interview problem solved cleanly with a correlated MAX(base_salary) subquery.",
    "tables": [
      "departments",
      "employees",
      "salaries"
    ],
    "constraints": "Correlate inner query on e2.dept_id = e.dept_id.",
    "orderMatters": true,
    "requiredKeywords": [
      "MAX",
      "JOIN"
    ],
    "hint": "WHERE s.base_salary = (SELECT MAX(s2.base_salary) FROM employees e2 JOIN salaries s2 ON e2.emp_id = s2.emp_id WHERE e2.dept_id = e.dept_id)",
    "explanation": "Compares each employee's base_salary against the maximum salary inside their own department.",
    "solutionSql": "SELECT d.dept_name, e.emp_name, s.base_salary FROM departments d JOIN employees e ON d.dept_id = e.dept_id JOIN salaries s ON e.emp_id = s.emp_id WHERE s.base_salary = (SELECT MAX(s2.base_salary) FROM employees e2 JOIN salaries s2 ON e2.emp_id = s2.emp_id WHERE e2.dept_id = e.dept_id) ORDER BY s.base_salary DESC;",
    "isInterview": true,
    "interviewCat": "C. Advanced SQL Interview Questions",
    "expectedPreview": {
      "columns": [
        "dept_name",
        "emp_name",
        "base_salary"
      ],
      "rows": [
        [
          "Engineering",
          "Meenakshi Iyer",
          185000
        ],
        [
          "Data Analytics",
          "Tanya Kapoor",
          138000
        ],
        [
          "Sales",
          "Ritu Chauhan",
          132000
        ],
        [
          "Human Resources",
          "Alok Mishra",
          72000
        ]
      ],
      "totalRows": 4
    }
  },
  {
    "id": "q110",
    "title": "Second Highest Product Price (Tie-Safe Nested Subquery)",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Advanced",
    "difficultyOrder": 6,
    "topic": "Subqueries",
    "topicModuleId": "day5-m1",
    "db": "ecommerce_db",
    "domain": "E-Commerce & Retail",
    "marks": 25,
    "sourceRef": "Interview Challenge",
    "statement": "Find product_name and unit_price for the product(s) with the 2nd highest distinct unit_price in ecommerce_db using nested subqueries.",
    "context": "A classic SQL interview favorite: finding the 2nd highest value without failing on ties.",
    "tables": [
      "products"
    ],
    "constraints": "Compare unit_price = (SELECT MAX(unit_price) FROM products WHERE unit_price < (SELECT MAX(unit_price) FROM products)).",
    "orderMatters": false,
    "requiredKeywords": [
      "MAX",
      "WHERE"
    ],
    "hint": "SELECT product_name, unit_price FROM products WHERE unit_price = (SELECT MAX(unit_price) FROM products WHERE unit_price < (SELECT MAX(unit_price) FROM products));",
    "explanation": "The innermost subquery gets 72000; the middle subquery gets the max price below 72000 (14500); the outer query returns Ergonomic Office Chair.",
    "solutionSql": "SELECT product_name, unit_price FROM products WHERE unit_price = (SELECT MAX(unit_price) FROM products WHERE unit_price < (SELECT MAX(unit_price) FROM products));",
    "isInterview": true,
    "interviewCat": "C. Advanced SQL Interview Questions",
    "expectedPreview": {
      "columns": [
        "product_name",
        "unit_price"
      ],
      "rows": [
        [
          "Ergonomic Office Chair",
          14500
        ]
      ],
      "totalRows": 1
    }
  },
  {
    "id": "q111",
    "title": "Simple CTE for Electronics Catalog",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Very Easy",
    "difficultyOrder": 1,
    "topic": "CTEs (WITH)",
    "topicModuleId": "day5-m2",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 15,
    "sourceRef": "Day 5, Slide 17",
    "statement": "Define a CTE named electronics_items selecting product_name and price for category = 'Electronics', then return all rows from electronics_items ordered by price DESC.",
    "context": "Practice the basic WITH cte_name AS (...) syntax on a single-step query.",
    "tables": [
      "products"
    ],
    "constraints": "Use WITH electronics_items AS (...).",
    "orderMatters": true,
    "requiredKeywords": [
      "WITH"
    ],
    "hint": "WITH electronics_items AS (SELECT product_name, price FROM products WHERE category = 'Electronics') SELECT * FROM electronics_items ORDER BY price DESC;",
    "explanation": "A CTE creates a named temporary result scoped strictly to the SELECT immediately following it.",
    "solutionSql": "WITH electronics_items AS (SELECT product_name, price FROM products WHERE category = 'Electronics') SELECT product_name, price FROM electronics_items ORDER BY price DESC;",
    "expectedPreview": {
      "columns": [
        "product_name",
        "price"
      ],
      "rows": [
        [
          "Laptop",
          55000
        ],
        [
          "Headphones",
          2500
        ]
      ],
      "totalRows": 2
    }
  },
  {
    "id": "q112",
    "title": "Total Compensation Filter Using a CTE (HR)",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Very Easy",
    "difficultyOrder": 1,
    "topic": "CTEs (WITH)",
    "topicModuleId": "day5-m2",
    "db": "hr_db",
    "domain": "Human Resources",
    "marks": 15,
    "sourceRef": "Day 5, Slide 17–19",
    "statement": "Build a CTE named emp_comp returning emp_id and base_salary + bonus AS total_comp from salaries, then return emp_id and total_comp where total_comp >= 150000 ordered by total_comp DESC.",
    "context": "Avoid repeating arithmetic expressions by naming them once in a CTE.",
    "tables": [
      "salaries"
    ],
    "constraints": "Use WITH emp_comp AS (...).",
    "orderMatters": true,
    "requiredKeywords": [
      "WITH"
    ],
    "hint": "WITH emp_comp AS (SELECT emp_id, base_salary + bonus AS total_comp FROM salaries) SELECT emp_id, total_comp FROM emp_comp WHERE total_comp >= 150000 ORDER BY total_comp DESC;",
    "explanation": "Computing total_comp in the CTE makes the outer WHERE total_comp >= 150000 filter clean and readable.",
    "solutionSql": "WITH emp_comp AS (SELECT emp_id, base_salary + bonus AS total_comp FROM salaries) SELECT emp_id, total_comp FROM emp_comp WHERE total_comp >= 150000 ORDER BY total_comp DESC;",
    "expectedPreview": {
      "columns": [
        "emp_id",
        "total_comp"
      ],
      "rows": [
        [
          2,
          210000
        ],
        [
          1,
          160000
        ],
        [
          4,
          156000
        ],
        [
          6,
          154000
        ]
      ],
      "totalRows": 4
    }
  },
  {
    "id": "q25",
    "title": "Average Order Value (AOV) via CTE",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Easy",
    "difficultyOrder": 2,
    "topic": "CTEs (WITH)",
    "topicModuleId": "day5-m2",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 20,
    "sourceRef": "Day 5, Slide 20",
    "statement": "Build an order_totals CTE for non-cancelled orders, then return total_orders, total_revenue, and avg_order_value.",
    "context": "Solve the AVG(SUM(...)) restriction cleanly using a CTE.",
    "tables": [
      "orders",
      "order_items",
      "products"
    ],
    "constraints": "Use WITH order_totals AS (...).",
    "orderMatters": false,
    "requiredKeywords": [
      "WITH",
      "AVG"
    ],
    "hint": "First sum oi.quantity * p.price per order_id in a CTE, then SELECT COUNT(*), SUM(order_total), AVG(order_total).",
    "explanation": "SQL forbids AVG(SUM(...)) in one SELECT; staging per-order totals in a CTE solves two-level aggregation cleanly.",
    "solutionSql": "WITH order_totals AS (SELECT o.order_id, SUM(oi.quantity * p.price) AS order_total FROM orders o INNER JOIN order_items oi ON o.order_id = oi.order_id INNER JOIN products p ON oi.product_id = p.product_id WHERE o.status <> 'Cancelled' GROUP BY o.order_id) SELECT COUNT(*) AS total_orders, SUM(order_total) AS total_revenue, AVG(order_total) AS avg_order_value FROM order_totals;",
    "expectedPreview": {
      "columns": [
        "total_orders",
        "total_revenue",
        "avg_order_value"
      ],
      "rows": [
        [
          5,
          115800,
          23160.0
        ]
      ],
      "totalRows": 1
    }
  },
  {
    "id": "q22",
    "title": "Monthly Orders & Revenue via CTE (COUNT DISTINCT)",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Easy",
    "difficultyOrder": 2,
    "topic": "CTEs (WITH)",
    "topicModuleId": "day5-m2",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 20,
    "sourceRef": "Day 5, Slide 25–26",
    "statement": "Using a CTE, compute order_month (YYYY-MM), total_orders (distinct non-cancelled orders), and revenue ordered by order_month ASC.",
    "context": "Prevent join fan-out over-counting by using COUNT(DISTINCT o.order_id).",
    "tables": [
      "orders",
      "order_items",
      "products"
    ],
    "constraints": "Use WITH, strftime('%Y-%m', o.order_date), and COUNT(DISTINCT o.order_id).",
    "orderMatters": true,
    "requiredKeywords": [
      "WITH",
      "DISTINCT"
    ],
    "hint": "Use strftime('%Y-%m', o.order_date) AS order_month and COUNT(DISTINCT o.order_id).",
    "explanation": "Because multi-item orders duplicate rows when joined with order_items, COUNT(DISTINCT o.order_id) ensures accurate order counts.",
    "solutionSql": "WITH monthly AS (SELECT strftime('%Y-%m', o.order_date) AS order_month, COUNT(DISTINCT o.order_id) AS total_orders, SUM(oi.quantity * p.price) AS revenue FROM orders o INNER JOIN order_items oi ON o.order_id = oi.order_id INNER JOIN products p ON oi.product_id = p.product_id WHERE o.status <> 'Cancelled' GROUP BY strftime('%Y-%m', o.order_date)) SELECT order_month, total_orders, revenue FROM monthly ORDER BY order_month;",
    "expectedPreview": {
      "columns": [
        "order_month",
        "total_orders",
        "revenue"
      ],
      "rows": [
        [
          "2024-05",
          3,
          59900
        ],
        [
          "2024-06",
          2,
          55900
        ]
      ],
      "totalRows": 2
    }
  },
  {
    "id": "q26",
    "title": "Orders Above Average Order Total (Reused CTE)",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Medium",
    "difficultyOrder": 3,
    "topic": "CTEs (WITH)",
    "topicModuleId": "day5-m2",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 20,
    "sourceRef": "Day 5, Slide 21 & 35",
    "statement": "Using a CTE for non-cancelled order_totals, find order_id and order_total for orders strictly above the average order total, ordered by order_id.",
    "context": "Reference the same CTE twice: once in FROM and once inside the WHERE subquery.",
    "tables": [
      "orders",
      "order_items",
      "products"
    ],
    "constraints": "Use WITH and AVG(order_total).",
    "orderMatters": true,
    "requiredKeywords": [
      "WITH",
      "AVG"
    ],
    "hint": "SELECT order_id, order_total FROM order_totals WHERE order_total > (SELECT AVG(order_total) FROM order_totals) ORDER BY order_id;",
    "explanation": "Reusing one CTE avoids writing the 3-table join twice.",
    "solutionSql": "WITH order_totals AS (SELECT o.order_id, SUM(oi.quantity * p.price) AS order_total FROM orders o INNER JOIN order_items oi ON o.order_id = oi.order_id INNER JOIN products p ON oi.product_id = p.product_id WHERE o.status <> 'Cancelled' GROUP BY o.order_id) SELECT order_id, order_total FROM order_totals WHERE order_total > (SELECT AVG(order_total) FROM order_totals) ORDER BY order_id;",
    "expectedPreview": {
      "columns": [
        "order_id",
        "order_total"
      ],
      "rows": [
        [
          1001,
          57500
        ],
        [
          1006,
          55300
        ]
      ],
      "totalRows": 2
    }
  },
  {
    "id": "q28",
    "title": "Campaign Conversion Rate via CTE (Marketing)",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Medium",
    "difficultyOrder": 3,
    "topic": "CTEs (WITH)",
    "topicModuleId": "day5-m2",
    "db": "marketing_db",
    "domain": "Marketing",
    "marks": 20,
    "sourceRef": "Domain Practice",
    "statement": "Using a CTE campaign_leads, compute campaign_name, total_leads, converted_leads, and conversion_pct (rounded to 1 decimal), ordered by conversion_pct DESC, campaign_name ASC.",
    "context": "Growth marketing needs channel-level conversion efficiency across all campaigns.",
    "tables": [
      "campaigns",
      "leads"
    ],
    "constraints": "Use WITH campaign_leads AS (...) and conditional SUM(CASE WHEN ...).",
    "orderMatters": true,
    "requiredKeywords": [
      "WITH",
      "CASE"
    ],
    "hint": "ROUND(100.0 * converted_leads / total_leads, 1)",
    "explanation": "Staging lead counts per campaign in a CTE keeps the final conversion_pct calculation clean and readable.",
    "solutionSql": "WITH campaign_leads AS (SELECT c.campaign_name, COUNT(l.lead_id) AS total_leads, SUM(CASE WHEN l.status = 'Converted' THEN 1 ELSE 0 END) AS converted_leads FROM campaigns c INNER JOIN leads l ON c.campaign_id = l.campaign_id GROUP BY c.campaign_name) SELECT campaign_name, total_leads, converted_leads, ROUND(100.0 * converted_leads / total_leads, 1) AS conversion_pct FROM campaign_leads ORDER BY conversion_pct DESC, campaign_name ASC;",
    "expectedPreview": {
      "columns": [
        "campaign_name",
        "total_leads",
        "converted_leads",
        "conversion_pct"
      ],
      "rows": [
        [
          "Google Search Intent",
          3,
          2,
          66.7
        ],
        [
          "Instagram Reels SQL Bootcamp",
          4,
          2,
          50.0
        ],
        [
          "YouTube Tutorial Sponsor",
          2,
          1,
          50.0
        ],
        [
          "LinkedIn Analyst Ads",
          1,
          0,
          0.0
        ]
      ],
      "totalRows": 4
    }
  },
  {
    "id": "q45",
    "title": "Business Case: Marketing Channel ROI (ROAS) via CTE",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Intermediate",
    "difficultyOrder": 4,
    "topic": "CTEs (WITH)",
    "topicModuleId": "day5-m2",
    "db": "marketing_db",
    "domain": "Marketing",
    "marks": 25,
    "sourceRef": "Interview Challenge",
    "statement": "Using a CTE channel_rev, compute each campaign's channel, spend, total_revenue (0 if no sales), and roas (ROUND(1.0 * total_revenue / spend, 2)), ordered by roas DESC, channel ASC.",
    "context": "CMO is reallocating next quarter's ad budget toward the highest Return on Ad Spend channels.",
    "tables": [
      "campaigns",
      "sales"
    ],
    "constraints": "Use WITH, LEFT JOIN, COALESCE, and 1.0 * float division so zero-revenue LinkedIn still appears!",
    "orderMatters": true,
    "requiredKeywords": [
      "WITH",
      "LEFT JOIN",
      "COALESCE"
    ],
    "hint": "COALESCE(SUM(s.revenue), 0) AS total_revenue, ROUND(1.0 * total_revenue / spend, 2) AS roas",
    "explanation": "Staging revenue in channel_rev via LEFT JOIN + COALESCE ensures zero-sale LinkedIn stays in the report with ROAS 0.0.",
    "solutionSql": "WITH channel_rev AS (SELECT c.campaign_id, c.channel, c.spend, COALESCE(SUM(s.revenue), 0) AS total_revenue FROM campaigns c LEFT JOIN sales s ON c.campaign_id = s.campaign_id GROUP BY c.campaign_id, c.channel, c.spend) SELECT channel, spend, total_revenue, ROUND(1.0 * total_revenue / spend, 2) AS roas FROM channel_rev ORDER BY roas DESC, channel ASC;",
    "isInterview": true,
    "interviewCat": "D. Real-World Business Case Studies",
    "expectedPreview": {
      "columns": [
        "channel",
        "spend",
        "total_revenue",
        "roas"
      ],
      "rows": [
        [
          "Instagram",
          15000,
          48000,
          3.2
        ],
        [
          "Search",
          25000,
          80000,
          3.2
        ],
        [
          "YouTube",
          18000,
          30000,
          1.67
        ],
        [
          "LinkedIn",
          22000,
          0,
          0.0
        ]
      ],
      "totalRows": 4
    }
  },
  {
    "id": "q27",
    "title": "Customers Above Average Spend (Two Chained CTEs)",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Intermediate",
    "difficultyOrder": 4,
    "topic": "CTEs (WITH)",
    "topicModuleId": "day5-m2",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 25,
    "sourceRef": "Day 5, Slide 23–24",
    "statement": "Chain two CTEs (order_totals and customer_spend) to return name and total_spent for customers who spent more than the average customer (excluding cancelled orders), ordered by total_spent DESC.",
    "context": "Identify VIP customers whose cumulative spend beats the active buyer average (38,600).",
    "tables": [
      "customers",
      "orders",
      "order_items",
      "products"
    ],
    "constraints": "Use two comma-separated CTEs under one WITH.",
    "orderMatters": true,
    "requiredKeywords": [
      "WITH"
    ],
    "hint": "CTE 1 sums per order, CTE 2 sums per customer_id, final SELECT joins customers and filters > AVG(total_spent).",
    "explanation": "Multi-CTE pipelines break complex multi-grain analytics into clear sequential steps.",
    "solutionSql": "WITH order_totals AS (SELECT o.order_id, o.customer_id, SUM(oi.quantity * p.price) AS order_total FROM orders o INNER JOIN order_items oi ON o.order_id = oi.order_id INNER JOIN products p ON oi.product_id = p.product_id WHERE o.status <> 'Cancelled' GROUP BY o.order_id, o.customer_id), customer_spend AS (SELECT customer_id, SUM(order_total) AS total_spent FROM order_totals GROUP BY customer_id) SELECT c.name, cs.total_spent FROM customers c INNER JOIN customer_spend cs ON c.customer_id = cs.customer_id WHERE cs.total_spent > (SELECT AVG(total_spent) FROM customer_spend) ORDER BY cs.total_spent DESC;",
    "isInterview": true,
    "interviewCat": "C. Advanced SQL Interview Questions",
    "expectedPreview": {
      "columns": [
        "name",
        "total_spent"
      ],
      "rows": [
        [
          "Asha Verma",
          59300
        ],
        [
          "Rahul Singh",
          55900
        ]
      ],
      "totalRows": 2
    }
  },
  {
    "id": "q43",
    "title": "Product Gross Profit & Margin Audit via CTE (E-Commerce)",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Hard",
    "difficultyOrder": 5,
    "topic": "CTEs (WITH)",
    "topicModuleId": "day5-m2",
    "db": "ecommerce_db",
    "domain": "E-Commerce & Retail",
    "marks": 25,
    "sourceRef": "Interview Challenge",
    "statement": "Using a CTE prod_profit for non-cancelled orders, compute product_name, total_revenue, and gross_profit = SUM(oi.quantity * (p.unit_price - p.cost_price)), returning products with gross_profit >= 9000 ordered by gross_profit DESC.",
    "context": "Merchandising CFO separates high-revenue items from high-profit products.",
    "tables": [
      "orders",
      "order_items",
      "products"
    ],
    "constraints": "Use WITH prod_profit AS (...) and filter gross_profit >= 9000.",
    "orderMatters": true,
    "requiredKeywords": [
      "WITH",
      "JOIN"
    ],
    "hint": "WITH prod_profit AS (...) SELECT product_name, total_revenue, gross_profit FROM prod_profit WHERE gross_profit >= 9000 ORDER BY gross_profit DESC;",
    "explanation": "Computing both revenue and profit in a CTE lets you filter and sort cleanly on derived profit metrics.",
    "solutionSql": "WITH prod_profit AS (SELECT p.product_name, SUM(oi.quantity * p.unit_price) AS total_revenue, SUM(oi.quantity * (p.unit_price - p.cost_price)) AS gross_profit FROM orders o INNER JOIN order_items oi ON o.order_id = oi.order_id INNER JOIN products p ON oi.product_id = p.product_id WHERE o.status <> 'Cancelled' GROUP BY p.product_name) SELECT product_name, total_revenue, gross_profit FROM prod_profit WHERE gross_profit >= 9000 ORDER BY gross_profit DESC;",
    "isInterview": true,
    "interviewCat": "E. Company-Style SQL Challenges",
    "expectedPreview": {
      "columns": [
        "product_name",
        "total_revenue",
        "gross_profit"
      ],
      "rows": [
        [
          "Ultrabook Pro 14",
          144000,
          32000
        ],
        [
          "Noise-Cancel Earbuds",
          27000,
          11400
        ],
        [
          "Mechanical Keyboard",
          23200,
          9600
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q47",
    "title": "Company-Style Challenge: Category Revenue Share % via CTE",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Advanced",
    "difficultyOrder": 6,
    "topic": "CTEs (WITH)",
    "topicModuleId": "day5-m2",
    "db": "ecommerce_db",
    "domain": "E-Commerce & Retail",
    "marks": 30,
    "sourceRef": "Interview Challenge",
    "statement": "Using a CTE cat_rev for non-cancelled orders, compute each product category's revenue and rev_share_pct = ROUND(100.0 * revenue / (SELECT SUM(revenue) FROM cat_rev), 1), ordered by revenue DESC.",
    "context": "Calculate each category's percentage share of total Q2 revenue cleanly using a reused CTE.",
    "tables": [
      "orders",
      "order_items",
      "products"
    ],
    "constraints": "Use WITH cat_rev AS (...) and divide each row's revenue by (SELECT SUM(revenue) FROM cat_rev).",
    "orderMatters": true,
    "requiredKeywords": [
      "WITH",
      "JOIN"
    ],
    "hint": "ROUND(100.0 * revenue / (SELECT SUM(revenue) FROM cat_rev), 1) AS rev_share_pct",
    "explanation": "Reusing the cat_rev CTE inside a scalar subquery computes the grand total without repeating the 3-table join.",
    "solutionSql": "WITH cat_rev AS (SELECT p.category, SUM(oi.quantity * p.unit_price) AS revenue FROM orders o INNER JOIN order_items oi ON o.order_id = oi.order_id INNER JOIN products p ON oi.product_id = p.product_id WHERE o.status <> 'Cancelled' GROUP BY p.category) SELECT category, revenue, ROUND(100.0 * revenue / (SELECT SUM(revenue) FROM cat_rev), 1) AS rev_share_pct FROM cat_rev ORDER BY revenue DESC;",
    "isInterview": true,
    "interviewCat": "E. Company-Style SQL Challenges",
    "expectedPreview": {
      "columns": [
        "category",
        "revenue",
        "rev_share_pct"
      ],
      "rows": [
        [
          "Electronics",
          171000,
          71.8
        ],
        [
          "Accessories",
          39200,
          16.5
        ],
        [
          "Furniture",
          18900,
          7.9
        ],
        [
          "Wearables",
          8900,
          3.7
        ]
      ],
      "totalRows": 4
    }
  },
  {
    "id": "q113",
    "title": "Replace Missing Customer Emails with COALESCE",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Very Easy",
    "difficultyOrder": 1,
    "topic": "CASE & Set Operations",
    "topicModuleId": "supp-m1",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 10,
    "sourceRef": "Supplementary S1",
    "statement": "Return customer_id, name, and COALESCE(email, 'No Email') AS contact_email from customers, ordered by customer_id ASC.",
    "context": "Display clean fallback text instead of raw NULLs on customer contact lists.",
    "tables": [
      "customers"
    ],
    "constraints": "Use COALESCE(email, 'No Email').",
    "orderMatters": true,
    "requiredKeywords": [
      "COALESCE"
    ],
    "hint": "SELECT customer_id, name, COALESCE(email, 'No Email') AS contact_email FROM customers ORDER BY customer_id ASC;",
    "explanation": "COALESCE returns the first non-NULL argument, replacing Meera Joshi's NULL with 'No Email'.",
    "solutionSql": "SELECT customer_id, name, COALESCE(email, 'No Email') AS contact_email FROM customers ORDER BY customer_id ASC;",
    "expectedPreview": {
      "columns": [
        "customer_id",
        "name",
        "contact_email"
      ],
      "rows": [
        [
          1,
          "Asha Verma",
          "asha@example.com"
        ],
        [
          2,
          "Rahul Singh",
          "rahul@example.com"
        ],
        [
          3,
          "Meera Joshi",
          "No Email"
        ],
        [
          4,
          "Imran Khan",
          "imran@example.com"
        ],
        [
          5,
          "Priya Nair",
          "priya@example.com"
        ]
      ],
      "totalRows": 5
    }
  },
  {
    "id": "q29",
    "title": "Product Price Tier Segmentation (CASE)",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Very Easy",
    "difficultyOrder": 1,
    "topic": "CASE & Set Operations",
    "topicModuleId": "supp-m1",
    "db": "shop_db",
    "domain": "Course Dataset (Days 1–5)",
    "marks": 15,
    "sourceRef": "Supplementary S1",
    "statement": "Classify every product into price_tier: 'Premium' (>=10000), 'Mid-Range' (>=1000 and <10000), or 'Budget' (<1000). Return product_name, price, price_tier ordered by price DESC.",
    "context": "Merchandising wants catalog products bucketed into 3 pricing tiers.",
    "tables": [
      "products"
    ],
    "constraints": "Use CASE WHEN ... THEN ... ELSE ... END.",
    "orderMatters": true,
    "requiredKeywords": [
      "CASE",
      "WHEN"
    ],
    "hint": "CASE WHEN price >= 10000 THEN 'Premium' WHEN price >= 1000 THEN 'Mid-Range' ELSE 'Budget' END",
    "explanation": "CASE evaluates WHEN branches top-to-bottom and stops at the first matching condition.",
    "solutionSql": "SELECT product_name, price, CASE WHEN price >= 10000 THEN 'Premium' WHEN price >= 1000 THEN 'Mid-Range' ELSE 'Budget' END AS price_tier FROM products ORDER BY price DESC;",
    "expectedPreview": {
      "columns": [
        "product_name",
        "price",
        "price_tier"
      ],
      "rows": [
        [
          "Laptop",
          55000,
          "Premium"
        ],
        [
          "Headphones",
          2500,
          "Mid-Range"
        ],
        [
          "Backpack",
          1800,
          "Mid-Range"
        ],
        [
          "Pen Pack",
          120,
          "Budget"
        ],
        [
          "Notebook",
          60,
          "Budget"
        ]
      ],
      "totalRows": 5
    }
  },
  {
    "id": "q114",
    "title": "Customer Credit Score Bands (Banking)",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Easy",
    "difficultyOrder": 2,
    "topic": "CASE & Set Operations",
    "topicModuleId": "supp-m1",
    "db": "banking_db",
    "domain": "Banking & Finance",
    "marks": 15,
    "sourceRef": "Supplementary S1",
    "statement": "Classify banking customers into credit_band: 'Excellent' (>= 780), 'Good' (>= 700), or 'Fair' (< 700). Return full_name, credit_score, credit_band ordered by credit_score DESC.",
    "context": "Credit underwriting segments applicants into risk tiers.",
    "tables": [
      "customers"
    ],
    "constraints": "Use CASE WHEN ... THEN ... ELSE ... END.",
    "orderMatters": true,
    "requiredKeywords": [
      "CASE",
      "WHEN"
    ],
    "hint": "SELECT full_name, credit_score, CASE WHEN credit_score >= 780 THEN 'Excellent' WHEN credit_score >= 700 THEN 'Good' ELSE 'Fair' END AS credit_band FROM customers ORDER BY credit_score DESC;",
    "explanation": "Ordered WHEN thresholds classify every score cleanly into 3 bands.",
    "solutionSql": "SELECT full_name, credit_score, CASE WHEN credit_score >= 780 THEN 'Excellent' WHEN credit_score >= 700 THEN 'Good' ELSE 'Fair' END AS credit_band FROM customers ORDER BY credit_score DESC;",
    "expectedPreview": {
      "columns": [
        "full_name",
        "credit_score",
        "credit_band"
      ],
      "rows": [
        [
          "Nidhi Agarwal",
          810,
          "Excellent"
        ],
        [
          "Rajesh Malhotra",
          785,
          "Excellent"
        ],
        [
          "Kavita Menon",
          755,
          "Good"
        ],
        [
          "Sunita Deshmukh",
          740,
          "Good"
        ],
        [
          "Arjun Nair",
          660,
          "Fair"
        ],
        [
          "Farhan Qureshi",
          615,
          "Fair"
        ]
      ],
      "totalRows": 6
    }
  },
  {
    "id": "q115",
    "title": "Format Active Subscription End Dates (COALESCE)",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Easy",
    "difficultyOrder": 2,
    "topic": "CASE & Set Operations",
    "topicModuleId": "supp-m1",
    "db": "saas_db",
    "domain": "SaaS & Technology",
    "marks": 15,
    "sourceRef": "Supplementary S1",
    "statement": "From subscriptions, return sub_id, user_id, status, and COALESCE(end_date, 'Active / Ongoing') AS end_status, ordered by sub_id ASC.",
    "context": "Executive subscription reports replace NULL end_date values with 'Active / Ongoing'.",
    "tables": [
      "subscriptions"
    ],
    "constraints": "Use COALESCE(end_date, 'Active / Ongoing').",
    "orderMatters": true,
    "requiredKeywords": [
      "COALESCE"
    ],
    "hint": "SELECT sub_id, user_id, status, COALESCE(end_date, 'Active / Ongoing') AS end_status FROM subscriptions ORDER BY sub_id ASC;",
    "explanation": "Churned subscriptions display their end_date while active subscriptions show 'Active / Ongoing'.",
    "solutionSql": "SELECT sub_id, user_id, status, COALESCE(end_date, 'Active / Ongoing') AS end_status FROM subscriptions ORDER BY sub_id ASC;",
    "expectedPreview": {
      "columns": [
        "sub_id",
        "user_id",
        "status",
        "end_status"
      ],
      "rows": [
        [
          101,
          1,
          "Active",
          "Active / Ongoing"
        ],
        [
          102,
          2,
          "Active",
          "Active / Ongoing"
        ],
        [
          103,
          3,
          "Churned",
          "2024-05-02"
        ],
        [
          104,
          4,
          "Active",
          "Active / Ongoing"
        ],
        [
          105,
          5,
          "Active",
          "Active / Ongoing"
        ],
        [
          106,
          6,
          "Churned",
          "2024-05-20"
        ]
      ],
      "totalRows": 6
    }
  },
  {
    "id": "q30",
    "title": "On-Time Delivery Rate by Warehouse (Logistics)",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Medium",
    "difficultyOrder": 3,
    "topic": "CASE & Set Operations",
    "topicModuleId": "supp-m1",
    "db": "logistics_db",
    "domain": "Logistics & Supply Chain",
    "marks": 20,
    "sourceRef": "Domain Practice",
    "statement": "For each warehouse_name, calculate total_shipments and on_time_pct (percentage where delivered_date <= promised_date, rounded to 1 decimal), ordered by on_time_pct DESC.",
    "context": "Supply chain SLA monitoring compares fulfillment punctuality across regional hubs.",
    "tables": [
      "warehouses",
      "shipments"
    ],
    "constraints": "Compare s.delivered_date <= s.promised_date inside SUM(CASE WHEN ...).",
    "orderMatters": true,
    "requiredKeywords": [
      "JOIN",
      "CASE"
    ],
    "hint": "ROUND(100.0 * SUM(CASE WHEN s.delivered_date <= s.promised_date THEN 1 ELSE 0 END) / COUNT(*), 1)",
    "explanation": "Conditional aggregation counts on-time shipments in the numerator while COUNT(*) counts all hub shipments.",
    "solutionSql": "SELECT w.warehouse_name, COUNT(*) AS total_shipments, ROUND(100.0 * SUM(CASE WHEN s.delivered_date <= s.promised_date THEN 1 ELSE 0 END) / COUNT(*), 1) AS on_time_pct FROM warehouses w INNER JOIN shipments s ON w.warehouse_id = s.warehouse_id GROUP BY w.warehouse_name ORDER BY on_time_pct DESC, w.warehouse_name ASC;",
    "expectedPreview": {
      "columns": [
        "warehouse_name",
        "total_shipments",
        "on_time_pct"
      ],
      "rows": [
        [
          "South Hub",
          1,
          100.0
        ],
        [
          "North Hub",
          3,
          66.7
        ],
        [
          "West Hub",
          2,
          50.0
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q41",
    "title": "Course Pass Percentage Report (Education)",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Medium",
    "difficultyOrder": 3,
    "topic": "CASE & Set Operations",
    "topicModuleId": "supp-m1",
    "db": "education_db",
    "domain": "Education",
    "marks": 20,
    "sourceRef": "Interview Challenge",
    "statement": "For each course_name, calculate total_appeared, passed_count (marks_obtained >= pass_marks), and pass_pct (rounded to 1 decimal), ordered by pass_pct DESC.",
    "context": "EdTech academic quality KPI tracking pass rates across courses.",
    "tables": [
      "courses",
      "exams",
      "results"
    ],
    "constraints": "Join courses -> exams -> results and use SUM(CASE WHEN ...).",
    "orderMatters": true,
    "requiredKeywords": [
      "JOIN",
      "CASE"
    ],
    "hint": "SUM(CASE WHEN r.marks_obtained >= e.pass_marks THEN 1 ELSE 0 END)",
    "explanation": "Compares each student's obtained marks against the exam's pass_marks inside a conditional SUM.",
    "solutionSql": "SELECT c.course_name, COUNT(r.result_id) AS total_appeared, SUM(CASE WHEN r.marks_obtained >= e.pass_marks THEN 1 ELSE 0 END) AS passed_count, ROUND(100.0 * SUM(CASE WHEN r.marks_obtained >= e.pass_marks THEN 1 ELSE 0 END) / COUNT(r.result_id), 1) AS pass_pct FROM courses c INNER JOIN exams e ON c.course_id = e.course_id INNER JOIN results r ON e.exam_id = r.exam_id GROUP BY c.course_name ORDER BY pass_pct DESC;",
    "isInterview": true,
    "interviewCat": "B. Intermediate SQL Interview Questions",
    "expectedPreview": {
      "columns": [
        "course_name",
        "total_appeared",
        "passed_count",
        "pass_pct"
      ],
      "rows": [
        [
          "Business Analytics",
          2,
          2,
          100.0
        ],
        [
          "SQL & Databases",
          5,
          4,
          80.0
        ],
        [
          "Python for Data",
          4,
          3,
          75.0
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q44",
    "title": "SaaS Churn Rate by Subscription Plan",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Intermediate",
    "difficultyOrder": 4,
    "topic": "CASE & Set Operations",
    "topicModuleId": "supp-m1",
    "db": "saas_db",
    "domain": "SaaS & Technology",
    "marks": 25,
    "sourceRef": "Interview Challenge",
    "statement": "For each plan_name, return total_subs, churned_subs, and churn_rate_pct (rounded to 1 decimal), ordered by churn_rate_pct DESC, plan_name ASC.",
    "context": "SaaS product team wants to identify which pricing tier has the highest churn.",
    "tables": [
      "plans",
      "subscriptions"
    ],
    "constraints": "Use CASE WHEN s.status = 'Churned' THEN 1 ELSE 0 END.",
    "orderMatters": true,
    "requiredKeywords": [
      "JOIN",
      "CASE"
    ],
    "hint": "ROUND(100.0 * SUM(CASE WHEN s.status = 'Churned' THEN 1 ELSE 0 END) / COUNT(*), 1)",
    "explanation": "Conditional SUM counts churned plans accurately alongside total subscribers per tier.",
    "solutionSql": "SELECT p.plan_name, COUNT(s.sub_id) AS total_subs, SUM(CASE WHEN s.status = 'Churned' THEN 1 ELSE 0 END) AS churned_subs, ROUND(100.0 * SUM(CASE WHEN s.status = 'Churned' THEN 1 ELSE 0 END) / COUNT(s.sub_id), 1) AS churn_rate_pct FROM plans p INNER JOIN subscriptions s ON p.plan_id = s.plan_id GROUP BY p.plan_name ORDER BY churn_rate_pct DESC, p.plan_name ASC;",
    "isInterview": true,
    "interviewCat": "C. Advanced SQL Interview Questions",
    "expectedPreview": {
      "columns": [
        "plan_name",
        "total_subs",
        "churned_subs",
        "churn_rate_pct"
      ],
      "rows": [
        [
          "Pro",
          2,
          1,
          50.0
        ],
        [
          "Starter",
          2,
          1,
          50.0
        ],
        [
          "Enterprise",
          2,
          0,
          0.0
        ]
      ],
      "totalRows": 3
    }
  },
  {
    "id": "q116",
    "title": "Customer Total Spend Including Zero-Spend Buyers (LEFT JOIN + COALESCE)",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Intermediate",
    "difficultyOrder": 4,
    "topic": "CASE & Set Operations",
    "topicModuleId": "supp-m1",
    "db": "ecommerce_db",
    "domain": "E-Commerce & Retail",
    "marks": 25,
    "sourceRef": "Supplementary S1 + Day 4",
    "statement": "Show every customer's full_name, segment, and total_spent = COALESCE(SUM(oi.quantity * p.unit_price), 0) for non-cancelled orders (preserving customers with 0 spend), ordered by total_spent DESC, full_name ASC.",
    "context": "Ensure zero-spend customers like Rohan Das and Pooja Kulkarni show 0 instead of NULL or disappearing.",
    "tables": [
      "customers",
      "orders",
      "order_items",
      "products"
    ],
    "constraints": "Put o.status <> 'Cancelled' in the LEFT JOIN ON clause and wrap SUM in COALESCE(..., 0).",
    "orderMatters": true,
    "requiredKeywords": [
      "LEFT JOIN",
      "COALESCE"
    ],
    "hint": "LEFT JOIN orders o ON c.customer_id = o.customer_id AND o.status <> 'Cancelled' ... COALESCE(SUM(oi.quantity * p.unit_price), 0)",
    "explanation": "Combining LEFT JOIN with ON-clause filtering and COALESCE guarantees every customer gets an exact numeric spend.",
    "solutionSql": "SELECT c.full_name, c.segment, COALESCE(SUM(oi.quantity * p.unit_price), 0) AS total_spent FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id AND o.status <> 'Cancelled' LEFT JOIN order_items oi ON o.order_id = oi.order_id LEFT JOIN products p ON oi.product_id = p.product_id GROUP BY c.customer_id, c.full_name, c.segment ORDER BY total_spent DESC, c.full_name ASC;",
    "expectedPreview": {
      "columns": [
        "full_name",
        "segment",
        "total_spent"
      ],
      "rows": [
        [
          "Aarav Patel",
          "Premium",
          102700
        ],
        [
          "Ananya Iyer",
          "Premium",
          72000
        ],
        [
          "Diya Sharma",
          "Regular",
          20600
        ],
        [
          "Sneha Reddy",
          "Regular",
          18900
        ],
        [
          "Kabir Verma",
          "Premium",
          13500
        ],
        [
          "Vikram Nair",
          "Regular",
          10300
        ]
      ],
      "totalRows": 8
    }
  },
  {
    "id": "q117",
    "title": "Department Appointment Completion & Cancellation Breakdown (Healthcare)",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Hard",
    "difficultyOrder": 5,
    "topic": "CASE & Set Operations",
    "topicModuleId": "supp-m1",
    "db": "healthcare_db",
    "domain": "Healthcare",
    "marks": 25,
    "sourceRef": "Interview Challenge",
    "statement": "For each dept_name, calculate total_appts, completed_count, cancelled_count, and completion_pct = ROUND(100.0 * completed_count / NULLIF(total_appts, 0), 1), ordered by completion_pct DESC, dept_name ASC.",
    "context": "Pivot appointment outcomes into columns per hospital department safely using NULLIF against zero division.",
    "tables": [
      "departments",
      "doctors",
      "appointments"
    ],
    "constraints": "Use SUM(CASE WHEN a.status = ... THEN 1 ELSE 0 END) and NULLIF(..., 0).",
    "orderMatters": true,
    "requiredKeywords": [
      "CASE",
      "NULLIF"
    ],
    "hint": "ROUND(100.0 * SUM(CASE WHEN a.status = 'Completed' THEN 1 ELSE 0 END) / NULLIF(COUNT(a.appt_id), 0), 1)",
    "explanation": "Conditional aggregation builds a department KPI scorecard in a single query pass.",
    "solutionSql": "SELECT dp.dept_name, COUNT(a.appt_id) AS total_appts, SUM(CASE WHEN a.status = 'Completed' THEN 1 ELSE 0 END) AS completed_count, SUM(CASE WHEN a.status = 'Cancelled' THEN 1 ELSE 0 END) AS cancelled_count, ROUND(100.0 * SUM(CASE WHEN a.status = 'Completed' THEN 1 ELSE 0 END) / NULLIF(COUNT(a.appt_id), 0), 1) AS completion_pct FROM departments dp INNER JOIN doctors d ON dp.dept_id = d.dept_id LEFT JOIN appointments a ON d.doctor_id = a.doctor_id GROUP BY dp.dept_name ORDER BY completion_pct DESC, dp.dept_name ASC;",
    "isInterview": true,
    "interviewCat": "D. Real-World Business Case Studies",
    "expectedPreview": {
      "columns": [
        "dept_name",
        "total_appts",
        "completed_count",
        "cancelled_count",
        "completion_pct"
      ],
      "rows": [
        [
          "Cardiology",
          3,
          3,
          0,
          100.0
        ],
        [
          "General Medicine",
          1,
          1,
          0,
          100.0
        ],
        [
          "Orthopedics",
          2,
          1,
          1,
          50.0
        ],
        [
          "Pediatrics",
          2,
          1,
          1,
          50.0
        ]
      ],
      "totalRows": 4
    }
  },
  {
    "id": "q118",
    "title": "Full Marketing Channel Scorecard with Zero-Safe CPL & COALESCE",
    "level": 3,
    "levelName": "Advanced",
    "difficulty": "Advanced",
    "difficultyOrder": 6,
    "topic": "CASE & Set Operations",
    "topicModuleId": "supp-m1",
    "db": "marketing_db",
    "domain": "Marketing",
    "marks": 30,
    "sourceRef": "Interview Challenge",
    "statement": "Using CTEs or conditional logic, return for each channel: spend, total_leads, converted_leads, and cpl = ROUND(1.0 * spend / NULLIF(total_leads, 0), 2), ordered by spend DESC.",
    "context": "Combine CASE, COALESCE, and NULLIF into an executive marketing attribution scorecard.",
    "tables": [
      "campaigns",
      "leads"
    ],
    "constraints": "Use SUM(CASE WHEN l.status = 'Converted' THEN 1 ELSE 0 END) and NULLIF(COUNT(l.lead_id), 0).",
    "orderMatters": true,
    "requiredKeywords": [
      "CASE",
      "NULLIF"
    ],
    "hint": "ROUND(1.0 * c.spend / NULLIF(COUNT(l.lead_id), 0), 2) AS cpl",
    "explanation": "Protects Cost Per Lead against divide-by-zero with NULLIF and computes conversion counts with CASE WHEN.",
    "solutionSql": "SELECT c.channel, c.spend, COUNT(l.lead_id) AS total_leads, SUM(CASE WHEN l.status = 'Converted' THEN 1 ELSE 0 END) AS converted_leads, ROUND(1.0 * c.spend / NULLIF(COUNT(l.lead_id), 0), 2) AS cpl FROM campaigns c LEFT JOIN leads l ON c.campaign_id = l.campaign_id GROUP BY c.campaign_id, c.channel, c.spend ORDER BY c.spend DESC;",
    "isInterview": true,
    "interviewCat": "E. Company-Style SQL Challenges",
    "expectedPreview": {
      "columns": [
        "channel",
        "spend",
        "total_leads",
        "converted_leads",
        "cpl"
      ],
      "rows": [
        [
          "Search",
          25000,
          3,
          2,
          8333.33
        ],
        [
          "LinkedIn",
          22000,
          1,
          0,
          22000.0
        ],
        [
          "YouTube",
          18000,
          2,
          1,
          9000.0
        ],
        [
          "Instagram",
          15000,
          4,
          2,
          3750.0
        ]
      ],
      "totalRows": 4
    }
  }
];
