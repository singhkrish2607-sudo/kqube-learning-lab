const DATABASES = {
  "shop_db": {
    "id": "shop_db",
    "name": "Online Shop (Course PPTX)",
    "domain": "Course Dataset (Days 1–5)",
    "icon": "shopping-bag",
    "badge": "Primary PPTX DB",
    "description": "The exact shop_db sample dataset used across Krish's SQL Days 1–5 slides, including customers, products, orders, order_items, employees (Day 2), staging_customers (Day 3 ETL), and students (Day 1).",
    "relationships": [
      "customers.customer_id (1) → orders.customer_id (N)",
      "orders.order_id (1) → order_items.order_id (N)",
      "products.product_id (1) → order_items.product_id (N)"
    ],
    "sql": `
CREATE TABLE customers (
    customer_id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    city VARCHAR(50),
    signup_date DATE
);
CREATE TABLE products (
    product_id INT PRIMARY KEY,
    product_name VARCHAR(100) NOT NULL,
    category VARCHAR(50),
    price DECIMAL(10,2)
);
CREATE TABLE orders (
    order_id INT PRIMARY KEY,
    customer_id INT,
    order_date DATE,
    status VARCHAR(20),
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);
CREATE TABLE order_items (
    item_id INT PRIMARY KEY,
    order_id INT,
    product_id INT,
    quantity INT,
    FOREIGN KEY (order_id) REFERENCES orders(order_id),
    FOREIGN KEY (product_id) REFERENCES products(product_id)
);
CREATE TABLE employees (
    emp_id INT PRIMARY KEY,
    emp_name VARCHAR(100),
    department VARCHAR(50),
    salary DECIMAL(10,2)
);
CREATE TABLE staging_customers (
    id INT,
    raw_name VARCHAR(100),
    raw_email VARCHAR(100),
    raw_city VARCHAR(50),
    raw_signup VARCHAR(20)
);
CREATE TABLE students (
    student_id INT PRIMARY KEY,
    student_name VARCHAR(100),
    course VARCHAR(50),
    marks INT
);

INSERT INTO customers VALUES
(1, 'Asha Verma', 'asha@example.com', 'Kanpur', '2024-01-15'),
(2, 'Rahul Singh', 'rahul@example.com', 'Lucknow', '2024-02-10'),
(3, 'Meera Joshi', NULL, 'Delhi', '2024-03-05'),
(4, 'Imran Khan', 'imran@example.com', 'Kanpur', '2024-03-20'),
(5, 'Priya Nair', 'priya@example.com', 'Mumbai', '2024-04-02');

INSERT INTO products VALUES
(101, 'Laptop', 'Electronics', 55000.00),
(102, 'Headphones', 'Electronics', 2500.00),
(103, 'Notebook', 'Stationery', 60.00),
(104, 'Pen Pack', 'Stationery', 120.00),
(105, 'Backpack', 'Accessories', 1800.00);

INSERT INTO orders VALUES
(1001, 1, '2024-05-01', 'Delivered'),
(1002, 2, '2024-05-03', 'Delivered'),
(1003, 1, '2024-05-10', 'Shipped'),
(1004, 3, '2024-06-01', 'Cancelled'),
(1005, 4, '2024-06-15', 'Delivered'),
(1006, 2, '2024-06-20', 'Delivered');

INSERT INTO order_items VALUES
(1, 1001, 101, 1),
(2, 1001, 102, 1),
(3, 1002, 103, 10),
(4, 1003, 105, 1),
(5, 1004, 102, 2),
(6, 1005, 104, 5),
(7, 1006, 101, 1),
(8, 1006, 103, 5);

INSERT INTO employees VALUES
(1, 'Aman Gupta', 'Sales', 30000),
(2, 'Neha Sharma', 'HR', 28000),
(3, 'Ravi Kumar', 'Sales', 32000),
(4, 'Sita Rao', 'IT', 45000),
(5, 'Karan Mehta', 'IT', 40000);

INSERT INTO staging_customers VALUES
(1, '  asha verma ', 'ASHA@Example.com', 'kanpur', '15-01-2024'),
(2, 'rahul singh', 'Rahul@example.com ', ' LUCKNOW', '10-02-2024'),
(3, '  meera joshi', 'meera@example.com', 'delhi ', '05-03-2024');

INSERT INTO students VALUES
(1, 'Anil', 'SQL', 78),
(2, 'Bhavna', 'SQL', 85),
(3, 'Chetan', 'Python', 69),
(4, 'Divya', 'Python', 92),
(5, 'Esha', 'SQL', 74);
`
  },
  "ecommerce_db": {
    "id": "ecommerce_db",
    "name": "E-Commerce & Retail",
    "domain": "E-Commerce & Retail",
    "icon": "shopping-cart",
    "badge": "Domain 1",
    "description": "Full retail analytics schema with customers, products, multi-month orders, order_items, payments, and warehouse inventory.",
    "relationships": [
      "customers.customer_id (1) → orders.customer_id (N)",
      "orders.order_id (1) → order_items.order_id (N)",
      "products.product_id (1) → order_items.product_id (N)",
      "orders.order_id (1) → payments.order_id (1)",
      "products.product_id (1) → inventory.product_id (1)"
    ],
    "sql": `
CREATE TABLE customers (
    customer_id INT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    city VARCHAR(50),
    segment VARCHAR(30),
    signup_date DATE
);
CREATE TABLE products (
    product_id INT PRIMARY KEY,
    product_name VARCHAR(100) NOT NULL,
    category VARCHAR(50),
    unit_price DECIMAL(10,2),
    cost_price DECIMAL(10,2)
);
CREATE TABLE orders (
    order_id INT PRIMARY KEY,
    customer_id INT,
    order_date DATE,
    status VARCHAR(20),
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);
CREATE TABLE order_items (
    item_id INT PRIMARY KEY,
    order_id INT,
    product_id INT,
    quantity INT,
    discount DECIMAL(5,2),
    FOREIGN KEY (order_id) REFERENCES orders(order_id),
    FOREIGN KEY (product_id) REFERENCES products(product_id)
);
CREATE TABLE payments (
    payment_id INT PRIMARY KEY,
    order_id INT,
    payment_method VARCHAR(30),
    amount DECIMAL(10,2),
    payment_status VARCHAR(20),
    payment_date DATE,
    FOREIGN KEY (order_id) REFERENCES orders(order_id)
);
CREATE TABLE inventory (
    product_id INT PRIMARY KEY,
    stock_qty INT,
    reorder_level INT,
    warehouse_zone VARCHAR(20),
    FOREIGN KEY (product_id) REFERENCES products(product_id)
);

INSERT INTO customers VALUES
(1, 'Aarav Patel', 'aarav@retail.in', 'Mumbai', 'Premium', '2024-01-10'),
(2, 'Diya Sharma', 'diya@retail.in', 'Bengaluru', 'Regular', '2024-01-22'),
(3, 'Kabir Verma', 'kabir@retail.in', 'Delhi', 'Premium', '2024-02-05'),
(4, 'Sneha Reddy', 'sneha@retail.in', 'Hyderabad', 'Regular', '2024-02-18'),
(5, 'Rohan Das', NULL, 'Kolkata', 'New', '2024-03-04'),
(6, 'Ananya Iyer', 'ananya@retail.in', 'Chennai', 'Premium', '2024-03-19'),
(7, 'Vikram Nair', 'vikram@retail.in', 'Mumbai', 'Regular', '2024-04-01'),
(8, 'Pooja Kulkarni', 'pooja@retail.in', 'Pune', 'New', '2024-04-12');

INSERT INTO products VALUES
(101, 'Ultrabook Pro 14', 'Electronics', 72000.00, 56000.00),
(102, 'Noise-Cancel Earbuds', 'Electronics', 4500.00, 2600.00),
(103, 'Ergonomic Office Chair', 'Furniture', 14500.00, 9200.00),
(104, 'Standing Desk Mat', 'Furniture', 2200.00, 1100.00),
(105, 'Mechanical Keyboard', 'Accessories', 5800.00, 3400.00),
(106, 'USB-C Docking Hub', 'Accessories', 3200.00, 1800.00),
(107, 'Smart Fitness Watch', 'Wearables', 8900.00, 5400.00);

INSERT INTO orders VALUES
(2001, 1, '2024-04-02', 'Delivered'),
(2002, 2, '2024-04-08', 'Delivered'),
(2003, 3, '2024-04-15', 'Cancelled'),
(2004, 1, '2024-05-03', 'Delivered'),
(2005, 4, '2024-05-11', 'Delivered'),
(2006, 6, '2024-05-18', 'Delivered'),
(2007, 2, '2024-06-04', 'Delivered'),
(2008, 3, '2024-06-10', 'Delivered'),
(2009, 5, '2024-06-14', 'Cancelled'),
(2010, 1, '2024-06-22', 'Shipped'),
(2011, 7, '2024-06-25', 'Delivered');

INSERT INTO order_items VALUES
(1, 2001, 101, 1, 0),
(2, 2001, 105, 1, 0),
(3, 2002, 102, 2, 0),
(4, 2003, 103, 1, 0),
(5, 2004, 107, 1, 0),
(6, 2004, 106, 2, 0),
(7, 2005, 103, 1, 0),
(8, 2005, 104, 2, 0),
(9, 2006, 101, 1, 0),
(10, 2007, 105, 2, 0),
(11, 2008, 102, 3, 0),
(12, 2009, 107, 1, 0),
(13, 2010, 106, 3, 0),
(14, 2011, 102, 1, 0),
(15, 2011, 105, 1, 0);

INSERT INTO payments VALUES
(501, 2001, 'Credit Card', 77800.00, 'Completed', '2024-04-02'),
(502, 2002, 'UPI', 9000.00, 'Completed', '2024-04-08'),
(503, 2003, 'Credit Card', 14500.00, 'Refunded', '2024-04-16'),
(504, 2004, 'UPI', 15300.00, 'Completed', '2024-05-03'),
(505, 2005, 'Net Banking', 18900.00, 'Completed', '2024-05-11'),
(506, 2006, 'Credit Card', 72000.00, 'Completed', '2024-05-18'),
(507, 2007, 'UPI', 11600.00, 'Completed', '2024-06-04'),
(508, 2008, 'Debit Card', 13500.00, 'Completed', '2024-06-10'),
(509, 2009, 'UPI', 8900.00, 'Refunded', '2024-06-15'),
(510, 2010, 'Credit Card', 9600.00, 'Completed', '2024-06-22'),
(511, 2011, 'UPI', 10300.00, 'Completed', '2024-06-25');

INSERT INTO inventory VALUES
(101, 8, 10, 'Zone-A'),
(102, 45, 20, 'Zone-A'),
(103, 12, 10, 'Zone-B'),
(104, 30, 15, 'Zone-B'),
(105, 14, 15, 'Zone-C'),
(106, 52, 20, 'Zone-C'),
(107, 6, 12, 'Zone-A');
`
  },
  "banking_db": {
    "id": "banking_db",
    "name": "Banking & Finance",
    "domain": "Banking & Finance",
    "icon": "landmark",
    "badge": "Domain 2",
    "description": "Synthetic retail banking database with customers, branches, accounts, transactions, loans, and loan payments.",
    "relationships": [
      "branches.branch_id (1) → accounts.branch_id (N)",
      "customers.customer_id (1) → accounts.customer_id (N)",
      "accounts.account_id (1) → transactions.account_id (N)",
      "customers.customer_id (1) → loans.customer_id (N)",
      "loans.loan_id (1) → payments.loan_id (N)"
    ],
    "sql": `
CREATE TABLE branches (
    branch_id INT PRIMARY KEY,
    branch_name VARCHAR(80),
    city VARCHAR(50),
    region VARCHAR(30)
);
CREATE TABLE customers (
    customer_id INT PRIMARY KEY,
    full_name VARCHAR(100),
    city VARCHAR(50),
    credit_score INT,
    kyc_status VARCHAR(20)
);
CREATE TABLE accounts (
    account_id INT PRIMARY KEY,
    customer_id INT,
    branch_id INT,
    account_type VARCHAR(30),
    balance DECIMAL(12,2),
    opened_date DATE,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id),
    FOREIGN KEY (branch_id) REFERENCES branches(branch_id)
);
CREATE TABLE transactions (
    txn_id INT PRIMARY KEY,
    account_id INT,
    txn_type VARCHAR(20),
    amount DECIMAL(12,2),
    txn_date DATE,
    channel VARCHAR(20),
    FOREIGN KEY (account_id) REFERENCES accounts(account_id)
);
CREATE TABLE loans (
    loan_id INT PRIMARY KEY,
    customer_id INT,
    loan_type VARCHAR(30),
    principal DECIMAL(12,2),
    interest_rate DECIMAL(5,2),
    status VARCHAR(20),
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);
CREATE TABLE payments (
    payment_id INT PRIMARY KEY,
    loan_id INT,
    amount DECIMAL(12,2),
    payment_date DATE,
    FOREIGN KEY (loan_id) REFERENCES loans(loan_id)
);

INSERT INTO branches VALUES
(1, 'Connaught Place Main', 'Delhi', 'North'),
(2, 'BKC Corporate', 'Mumbai', 'West'),
(3, 'MG Road Central', 'Bengaluru', 'South');

INSERT INTO customers VALUES
(1, 'Rajesh Malhotra', 'Delhi', 785, 'Verified'),
(2, 'Sunita Deshmukh', 'Mumbai', 740, 'Verified'),
(3, 'Arjun Nair', 'Bengaluru', 660, 'Verified'),
(4, 'Nidhi Agarwal', 'Delhi', 810, 'Verified'),
(5, 'Farhan Qureshi', 'Mumbai', 615, 'Pending'),
(6, 'Kavita Menon', 'Bengaluru', 755, 'Verified');

INSERT INTO accounts VALUES
(1001, 1, 1, 'Savings', 245000.00, '2022-03-15'),
(1002, 2, 2, 'Checking', 180500.00, '2022-07-10'),
(1003, 3, 3, 'Savings', 52000.00, '2023-01-20'),
(1004, 4, 1, 'Savings', 620000.00, '2021-11-05'),
(1005, 5, 2, 'Checking', 19500.00, '2024-02-01'),
(1006, 6, 3, 'Savings', 310000.00, '2023-06-12');

INSERT INTO transactions VALUES
(1, 1001, 'Deposit', 85000.00, '2024-05-01', 'NEFT'),
(2, 1001, 'Withdrawal', 12000.00, '2024-05-04', 'ATM'),
(3, 1002, 'Deposit', 120000.00, '2024-05-06', 'RTGS'),
(4, 1003, 'Withdrawal', 45000.00, '2024-05-08', 'UPI'),
(5, 1003, 'Withdrawal', 48000.00, '2024-05-08', 'UPI'),
(6, 1004, 'Deposit', 250000.00, '2024-05-15', 'RTGS'),
(7, 1005, 'Withdrawal', 95000.00, '2024-06-02', 'Wire'),
(8, 1006, 'Deposit', 90000.00, '2024-06-05', 'NEFT'),
(9, 1002, 'Withdrawal', 25000.00, '2024-06-10', 'Card'),
(10, 1001, 'Deposit', 75000.00, '2024-06-18', 'NEFT');

INSERT INTO loans VALUES
(501, 1, 'Home', 3500000.00, 8.5, 'Active'),
(502, 2, 'Auto', 850000.00, 9.2, 'Active'),
(503, 3, 'Personal', 300000.00, 13.5, 'Delinquent'),
(504, 4, 'Home', 4200000.00, 8.1, 'Closed'),
(505, 5, 'Personal', 200000.00, 14.0, 'Delinquent');

INSERT INTO payments VALUES
(901, 501, 32000.00, '2024-05-05'),
(902, 501, 32000.00, '2024-06-05'),
(903, 502, 18500.00, '2024-05-10'),
(904, 502, 18500.00, '2024-06-10'),
(905, 503, 9500.00, '2024-05-12');
`
  },
  "hr_db": {
    "id": "hr_db",
    "name": "HR & Employee Analytics",
    "domain": "Human Resources",
    "icon": "users",
    "badge": "Domain 3",
    "description": "Workforce analytics schema covering departments, employees, compensation history, attendance, performance reviews, and job history.",
    "relationships": [
      "departments.dept_id (1) → employees.dept_id (N)",
      "employees.emp_id (1) → salaries.emp_id (N)",
      "employees.emp_id (1) → attendance.emp_id (N)",
      "employees.emp_id (1) → performance.emp_id (N)",
      "employees.emp_id (1) → job_history.emp_id (N)"
    ],
    "sql": `
CREATE TABLE departments (
    dept_id INT PRIMARY KEY,
    dept_name VARCHAR(60),
    location VARCHAR(50),
    budget DECIMAL(12,2)
);
CREATE TABLE employees (
    emp_id INT PRIMARY KEY,
    emp_name VARCHAR(100),
    dept_id INT,
    job_title VARCHAR(60),
    hire_date DATE,
    status VARCHAR(20),
    FOREIGN KEY (dept_id) REFERENCES departments(dept_id)
);
CREATE TABLE salaries (
    salary_id INT PRIMARY KEY,
    emp_id INT,
    base_salary DECIMAL(10,2),
    bonus DECIMAL(10,2),
    effective_date DATE,
    FOREIGN KEY (emp_id) REFERENCES employees(emp_id)
);
CREATE TABLE attendance (
    att_id INT PRIMARY KEY,
    emp_id INT,
    work_month VARCHAR(7),
    days_present INT,
    days_absent INT,
    FOREIGN KEY (emp_id) REFERENCES employees(emp_id)
);
CREATE TABLE performance (
    review_id INT PRIMARY KEY,
    emp_id INT,
    review_year INT,
    rating DECIMAL(3,1),
    FOREIGN KEY (emp_id) REFERENCES employees(emp_id)
);
CREATE TABLE job_history (
    hist_id INT PRIMARY KEY,
    emp_id INT,
    prev_title VARCHAR(60),
    start_date DATE,
    end_date DATE,
    FOREIGN KEY (emp_id) REFERENCES employees(emp_id)
);

INSERT INTO departments VALUES
(10, 'Engineering', 'Bengaluru', 9500000),
(20, 'Data Analytics', 'Hyderabad', 5200000),
(30, 'Sales', 'Mumbai', 4800000),
(40, 'Human Resources', 'Delhi', 2100000);

INSERT INTO employees VALUES
(1, 'Siddharth Rao', 10, 'Senior Engineer', '2021-04-10', 'Active'),
(2, 'Meenakshi Iyer', 10, 'Staff Engineer', '2020-02-15', 'Active'),
(3, 'Pranav Joshi', 20, 'Data Analyst', '2022-06-01', 'Active'),
(4, 'Tanya Kapoor', 20, 'Lead Analyst', '2021-01-12', 'Active'),
(5, 'Deepak Verma', 30, 'Account Executive', '2022-09-05', 'Active'),
(6, 'Ritu Chauhan', 30, 'Sales Manager', '2020-08-20', 'Active'),
(7, 'Alok Mishra', 40, 'HR Specialist', '2023-03-11', 'Resigned'),
(8, 'Neha Kulkarni', 10, 'Backend Engineer', '2023-07-19', 'Active');

INSERT INTO salaries VALUES
(1, 1, 145000, 15000, '2024-01-01'),
(2, 2, 185000, 25000, '2024-01-01'),
(3, 3, 95000, 8000, '2024-01-01'),
(4, 4, 138000, 18000, '2024-01-01'),
(5, 5, 88000, 14000, '2024-01-01'),
(6, 6, 132000, 22000, '2024-01-01'),
(7, 7, 72000, 4000, '2024-01-01'),
(8, 8, 118000, 10000, '2024-01-01');

INSERT INTO attendance VALUES
(1, 1, '2024-05', 21, 1),
(2, 2, '2024-05', 22, 0),
(3, 3, '2024-05', 20, 2),
(4, 4, '2024-05', 22, 0),
(5, 5, '2024-05', 18, 4),
(6, 6, '2024-05', 21, 1),
(7, 7, '2024-05', 15, 7),
(8, 8, '2024-05', 22, 0);

INSERT INTO performance VALUES
(1, 1, 2024, 4.5),
(2, 2, 2024, 4.9),
(3, 3, 2024, 4.1),
(4, 4, 2024, 4.7),
(5, 5, 2024, 3.6),
(6, 6, 2024, 4.4),
(7, 7, 2024, 3.2),
(8, 8, 2024, 4.3);

INSERT INTO job_history VALUES
(1, 2, 'Senior Engineer', '2020-02-15', '2022-12-31'),
(2, 4, 'Data Analyst', '2021-01-12', '2023-03-31'),
(3, 6, 'Account Executive', '2020-08-20', '2022-06-30');
`
  },
  "healthcare_db": {
    "id": "healthcare_db",
    "name": "Healthcare Analytics",
    "domain": "Healthcare",
    "icon": "heart-pulse",
    "badge": "Domain 4",
    "description": "Synthetic hospital operations dataset with departments, doctors, patients, appointments, billing, and prescriptions.",
    "relationships": [
      "departments.dept_id (1) → doctors.dept_id (N)",
      "patients.patient_id (1) → appointments.patient_id (N)",
      "doctors.doctor_id (1) → appointments.doctor_id (N)",
      "appointments.appt_id (1) → billing.appt_id (1)",
      "appointments.appt_id (1) → prescriptions.appt_id (N)"
    ],
    "sql": `
CREATE TABLE departments (
    dept_id INT PRIMARY KEY,
    dept_name VARCHAR(60)
);
CREATE TABLE doctors (
    doctor_id INT PRIMARY KEY,
    doctor_name VARCHAR(100),
    dept_id INT,
    consultation_fee DECIMAL(8,2),
    FOREIGN KEY (dept_id) REFERENCES departments(dept_id)
);
CREATE TABLE patients (
    patient_id INT PRIMARY KEY,
    patient_name VARCHAR(100),
    age INT,
    city VARCHAR(50)
);
CREATE TABLE appointments (
    appt_id INT PRIMARY KEY,
    patient_id INT,
    doctor_id INT,
    appt_date DATE,
    status VARCHAR(20),
    FOREIGN KEY (patient_id) REFERENCES patients(patient_id),
    FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id)
);
CREATE TABLE billing (
    bill_id INT PRIMARY KEY,
    appt_id INT,
    total_amount DECIMAL(10,2),
    paid_status VARCHAR(20),
    FOREIGN KEY (appt_id) REFERENCES appointments(appt_id)
);
CREATE TABLE prescriptions (
    rx_id INT PRIMARY KEY,
    appt_id INT,
    medication VARCHAR(80),
    days_supply INT,
    FOREIGN KEY (appt_id) REFERENCES appointments(appt_id)
);

INSERT INTO departments VALUES
(1, 'Cardiology'), (2, 'Orthopedics'), (3, 'Pediatrics'), (4, 'General Medicine');

INSERT INTO doctors VALUES
(101, 'Dr. Anjali Mehta', 1, 1200),
(102, 'Dr. Suresh Nair', 2, 900),
(103, 'Dr. Rekha Rao', 3, 700),
(104, 'Dr. Vivek Khanna', 4, 600);

INSERT INTO patients VALUES
(1, 'Patient Synth A', 54, 'Delhi'),
(2, 'Patient Synth B', 32, 'Lucknow'),
(3, 'Patient Synth C', 8, 'Kanpur'),
(4, 'Patient Synth D', 61, 'Delhi'),
(5, 'Patient Synth E', 41, 'Mumbai'),
(6, 'Patient Synth F', 27, 'Kanpur');

INSERT INTO appointments VALUES
(1001, 1, 101, '2024-05-02', 'Completed'),
(1002, 2, 102, '2024-05-05', 'Completed'),
(1003, 3, 103, '2024-05-09', 'Cancelled'),
(1004, 4, 101, '2024-05-14', 'Completed'),
(1005, 5, 104, '2024-06-01', 'Completed'),
(1006, 1, 101, '2024-06-08', 'Completed'),
(1007, 6, 102, '2024-06-12', 'Cancelled'),
(1008, 3, 103, '2024-06-18', 'Completed');

INSERT INTO billing VALUES
(1, 1001, 4200.00, 'Paid'),
(2, 1002, 2800.00, 'Paid'),
(3, 1004, 5100.00, 'Paid'),
(4, 1005, 1400.00, 'Pending'),
(5, 1006, 3900.00, 'Paid'),
(6, 1008, 1200.00, 'Paid');

INSERT INTO prescriptions VALUES
(1, 1001, 'Atorvastatin', 30),
(2, 1002, 'Calcium D3', 15),
(3, 1004, 'Aspirin Low Dose', 30),
(4, 1005, 'Paracetamol', 5),
(5, 1006, 'Atorvastatin', 30),
(6, 1008, 'Vitamin C Syrup', 10);
`
  },
  "logistics_db": {
    "id": "logistics_db",
    "name": "Logistics & Supply Chain",
    "domain": "Logistics & Supply Chain",
    "icon": "truck",
    "badge": "Domain 5",
    "description": "Supply chain tracking schema with warehouses, products, customers, orders, shipments, and delivery status logs.",
    "relationships": [
      "warehouses.warehouse_id (1) → shipments.warehouse_id (N)",
      "orders.order_id (1) → shipments.order_id (1)",
      "shipments.shipment_id (1) → delivery_status.shipment_id (N)"
    ],
    "sql": `
CREATE TABLE warehouses (
    warehouse_id INT PRIMARY KEY,
    warehouse_name VARCHAR(60),
    city VARCHAR(50)
);
CREATE TABLE customers (
    customer_id INT PRIMARY KEY,
    company_name VARCHAR(80),
    city VARCHAR(50)
);
CREATE TABLE products (
    product_id INT PRIMARY KEY,
    sku VARCHAR(20),
    product_name VARCHAR(80),
    weight_kg DECIMAL(6,2)
);
CREATE TABLE orders (
    order_id INT PRIMARY KEY,
    customer_id INT,
    product_id INT,
    qty INT,
    order_date DATE,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id),
    FOREIGN KEY (product_id) REFERENCES products(product_id)
);
CREATE TABLE shipments (
    shipment_id INT PRIMARY KEY,
    order_id INT,
    warehouse_id INT,
    carrier VARCHAR(40),
    shipping_cost DECIMAL(8,2),
    promised_date DATE,
    delivered_date DATE,
    FOREIGN KEY (order_id) REFERENCES orders(order_id),
    FOREIGN KEY (warehouse_id) REFERENCES warehouses(warehouse_id)
);
CREATE TABLE delivery_status (
    status_id INT PRIMARY KEY,
    shipment_id INT,
    status VARCHAR(30),
    updated_at DATE,
    FOREIGN KEY (shipment_id) REFERENCES shipments(shipment_id)
);

INSERT INTO warehouses VALUES
(1, 'North Hub', 'Delhi'),
(2, 'West Hub', 'Mumbai'),
(3, 'South Hub', 'Chennai');

INSERT INTO customers VALUES
(1, 'Apex Retail', 'Lucknow'),
(2, 'Metro Mart', 'Pune'),
(3, 'Southern Goods', 'Bengaluru'),
(4, 'Prime Traders', 'Jaipur');

INSERT INTO products VALUES
(101, 'SKU-A1', 'LED Monitor 27', 5.2),
(102, 'SKU-B2', 'Laser Printer', 8.5),
(103, 'SKU-C3', 'Router Pro', 1.1);

INSERT INTO orders VALUES
(301, 1, 101, 20, '2024-05-01'),
(302, 2, 102, 10, '2024-05-04'),
(303, 3, 103, 50, '2024-05-10'),
(304, 4, 101, 15, '2024-06-02'),
(305, 1, 103, 40, '2024-06-08'),
(306, 2, 102, 12, '2024-06-14');

INSERT INTO shipments VALUES
(701, 301, 1, 'BlueDart', 2400.00, '2024-05-05', '2024-05-04'),
(702, 302, 2, 'Delhivery', 3100.00, '2024-05-08', '2024-05-11'),
(703, 303, 3, 'BlueDart', 1800.00, '2024-05-14', '2024-05-14'),
(704, 304, 1, 'DTDC', 2200.00, '2024-06-06', '2024-06-09'),
(705, 305, 1, 'BlueDart', 1950.00, '2024-06-12', '2024-06-11'),
(706, 306, 2, 'Delhivery', 3400.00, '2024-06-18', '2024-06-18');

INSERT INTO delivery_status VALUES
(1, 701, 'Delivered', '2024-05-04'),
(2, 702, 'Delayed', '2024-05-11'),
(3, 703, 'Delivered', '2024-05-14'),
(4, 704, 'Delayed', '2024-06-09'),
(5, 705, 'Delivered', '2024-06-11'),
(6, 706, 'Delivered', '2024-06-18');
`
  },
  "education_db": {
    "id": "education_db",
    "name": "Education & Student Analytics",
    "domain": "Education",
    "icon": "graduation-cap",
    "badge": "Domain 6",
    "description": "Academic analytics schema with students, courses, enrollments, exams, results, and attendance percentages.",
    "relationships": [
      "students.student_id (1) → enrollments.student_id (N)",
      "courses.course_id (1) → enrollments.course_id (N)",
      "courses.course_id (1) → exams.course_id (N)",
      "exams.exam_id (1) → results.exam_id (N)"
    ],
    "sql": `
CREATE TABLE students (
    student_id INT PRIMARY KEY,
    student_name VARCHAR(80),
    batch VARCHAR(20),
    city VARCHAR(40)
);
CREATE TABLE courses (
    course_id INT PRIMARY KEY,
    course_name VARCHAR(60),
    instructor VARCHAR(60),
    credits INT
);
CREATE TABLE enrollments (
    enroll_id INT PRIMARY KEY,
    student_id INT,
    course_id INT,
    enroll_date DATE,
    FOREIGN KEY (student_id) REFERENCES students(student_id),
    FOREIGN KEY (course_id) REFERENCES courses(course_id)
);
CREATE TABLE exams (
    exam_id INT PRIMARY KEY,
    course_id INT,
    exam_name VARCHAR(50),
    max_marks INT,
    pass_marks INT,
    FOREIGN KEY (course_id) REFERENCES courses(course_id)
);
CREATE TABLE results (
    result_id INT PRIMARY KEY,
    exam_id INT,
    student_id INT,
    marks_obtained INT,
    FOREIGN KEY (exam_id) REFERENCES exams(exam_id),
    FOREIGN KEY (student_id) REFERENCES students(student_id)
);
CREATE TABLE attendance (
    att_id INT PRIMARY KEY,
    student_id INT,
    course_id INT,
    attendance_pct DECIMAL(5,2),
    FOREIGN KEY (student_id) REFERENCES students(student_id),
    FOREIGN KEY (course_id) REFERENCES courses(course_id)
);

INSERT INTO students VALUES
(1, 'Anil Kumar', '2024-A', 'Kanpur'),
(2, 'Bhavna Singh', '2024-A', 'Lucknow'),
(3, 'Chetan Rao', '2024-A', 'Delhi'),
(4, 'Divya Nair', '2024-B', 'Mumbai'),
(5, 'Esha Verma', '2024-B', 'Jhansi'),
(6, 'Gaurav Patel', '2024-B', 'Pune');

INSERT INTO courses VALUES
(101, 'SQL & Databases', 'Krish', 4),
(102, 'Python for Data', 'Krish', 4),
(103, 'Business Analytics', 'Meera', 3);

INSERT INTO enrollments VALUES
(1, 1, 101, '2024-01-10'), (2, 1, 102, '2024-01-10'),
(3, 2, 101, '2024-01-11'), (4, 2, 103, '2024-01-11'),
(5, 3, 101, '2024-01-12'), (6, 3, 102, '2024-01-12'),
(7, 4, 101, '2024-01-13'), (8, 4, 102, '2024-01-13'),
(9, 5, 101, '2024-01-14'), (10, 5, 103, '2024-01-14'),
(11, 6, 102, '2024-01-15');

INSERT INTO exams VALUES
(1, 101, 'SQL Midterm', 100, 40),
(2, 102, 'Python Midterm', 100, 40),
(3, 103, 'Analytics Case', 100, 40);

INSERT INTO results VALUES
(1, 1, 1, 82), (2, 1, 2, 91), (3, 1, 3, 38), (4, 1, 4, 95), (5, 1, 5, 76),
(6, 2, 1, 74), (7, 2, 3, 68), (8, 2, 4, 92), (9, 2, 6, 35),
(10, 3, 2, 88), (11, 3, 5, 84);

INSERT INTO attendance VALUES
(1, 1, 101, 92.0), (2, 2, 101, 96.0), (3, 3, 101, 64.0),
(4, 4, 101, 98.0), (5, 5, 101, 88.0), (6, 6, 102, 58.0);
`
  },
  "marketing_db": {
    "id": "marketing_db",
    "name": "Marketing & Customer Analytics",
    "domain": "Marketing",
    "icon": "megaphone",
    "badge": "Domain 7",
    "description": "Growth and campaign attribution schema with campaigns, customers, leads, conversions, interactions, and sales.",
    "relationships": [
      "campaigns.campaign_id (1) → leads.campaign_id (N)",
      "leads.lead_id (1) → conversions.lead_id (1)",
      "customers.customer_id (1) → sales.customer_id (N)"
    ],
    "sql": `
CREATE TABLE campaigns (
    campaign_id INT PRIMARY KEY,
    campaign_name VARCHAR(80),
    channel VARCHAR(30),
    spend DECIMAL(10,2),
    start_date DATE
);
CREATE TABLE customers (
    customer_id INT PRIMARY KEY,
    customer_name VARCHAR(80),
    city VARCHAR(40),
    acq_channel VARCHAR(30)
);
CREATE TABLE leads (
    lead_id INT PRIMARY KEY,
    campaign_id INT,
    lead_email VARCHAR(80),
    created_date DATE,
    status VARCHAR(20),
    FOREIGN KEY (campaign_id) REFERENCES campaigns(campaign_id)
);
CREATE TABLE conversions (
    conv_id INT PRIMARY KEY,
    lead_id INT,
    customer_id INT,
    conv_date DATE,
    FOREIGN KEY (lead_id) REFERENCES leads(lead_id),
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);
CREATE TABLE interactions (
    interaction_id INT PRIMARY KEY,
    lead_id INT,
    touchpoint VARCHAR(30),
    interaction_date DATE,
    FOREIGN KEY (lead_id) REFERENCES leads(lead_id)
);
CREATE TABLE sales (
    sale_id INT PRIMARY KEY,
    customer_id INT,
    campaign_id INT,
    revenue DECIMAL(10,2),
    sale_date DATE,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id),
    FOREIGN KEY (campaign_id) REFERENCES campaigns(campaign_id)
);

INSERT INTO campaigns VALUES
(1, 'Instagram Reels SQL Bootcamp', 'Instagram', 15000.00, '2024-04-01'),
(2, 'Google Search Intent', 'Search', 25000.00, '2024-04-01'),
(3, 'YouTube Tutorial Sponsor', 'YouTube', 18000.00, '2024-05-01'),
(4, 'LinkedIn Analyst Ads', 'LinkedIn', 22000.00, '2024-05-01');

INSERT INTO customers VALUES
(1, 'Kunal Shah', 'Mumbai', 'Instagram'),
(2, 'Riya Sen', 'Delhi', 'Search'),
(3, 'Aditya Jain', 'Bengaluru', 'Search'),
(4, 'Nisha Verma', 'Lucknow', 'YouTube'),
(5, 'Varun Gill', 'Pune', 'Instagram');

INSERT INTO leads VALUES
(101, 1, 'kunal@m.in', '2024-04-03', 'Converted'),
(102, 1, 'varun@m.in', '2024-04-05', 'Converted'),
(103, 1, 'lead3@m.in', '2024-04-07', 'Dropped'),
(104, 1, 'lead4@m.in', '2024-04-09', 'Dropped'),
(105, 2, 'riya@m.in', '2024-04-11', 'Converted'),
(106, 2, 'aditya@m.in', '2024-04-14', 'Converted'),
(107, 2, 'lead7@m.in', '2024-04-18', 'Dropped'),
(108, 3, 'nisha@m.in', '2024-05-04', 'Converted'),
(109, 3, 'lead9@m.in', '2024-05-08', 'Dropped'),
(110, 4, 'lead10@m.in', '2024-05-12', 'Dropped');

INSERT INTO conversions VALUES
(1, 101, 1, '2024-04-06'),
(2, 102, 5, '2024-04-08'),
(3, 105, 2, '2024-04-15'),
(4, 106, 3, '2024-04-20'),
(5, 108, 4, '2024-05-09');

INSERT INTO interactions VALUES
(1, 101, 'Ad Click', '2024-04-03'),
(2, 101, 'Webinar', '2024-04-05'),
(3, 105, 'Search Click', '2024-04-11'),
(4, 108, 'Video Link', '2024-05-04');

INSERT INTO sales VALUES
(1, 1, 1, 24000.00, '2024-04-06'),
(2, 5, 1, 24000.00, '2024-04-08'),
(3, 2, 2, 42000.00, '2024-04-15'),
(4, 3, 2, 38000.00, '2024-04-20'),
(5, 4, 3, 30000.00, '2024-05-09');
`
  },
  "saas_db": {
    "id": "saas_db",
    "name": "SaaS & Technology",
    "domain": "SaaS & Technology",
    "icon": "cloud",
    "badge": "Domain 8",
    "description": "Subscription analytics schema with users, plans, subscriptions, recurring payments, usage logs, and support tickets.",
    "relationships": [
      "users.user_id (1) → subscriptions.user_id (N)",
      "plans.plan_id (1) → subscriptions.plan_id (N)",
      "subscriptions.sub_id (1) → payments.sub_id (N)",
      "users.user_id (1) → usage_logs.user_id (N)",
      "users.user_id (1) → support_tickets.user_id (N)"
    ],
    "sql": `
CREATE TABLE users (
    user_id INT PRIMARY KEY,
    user_name VARCHAR(80),
    company VARCHAR(80),
    signup_date DATE
);
CREATE TABLE plans (
    plan_id INT PRIMARY KEY,
    plan_name VARCHAR(40),
    monthly_price DECIMAL(8,2)
);
CREATE TABLE subscriptions (
    sub_id INT PRIMARY KEY,
    user_id INT,
    plan_id INT,
    start_date DATE,
    end_date DATE,
    status VARCHAR(20),
    FOREIGN KEY (user_id) REFERENCES users(user_id),
    FOREIGN KEY (plan_id) REFERENCES plans(plan_id)
);
CREATE TABLE payments (
    payment_id INT PRIMARY KEY,
    sub_id INT,
    amount DECIMAL(8,2),
    billing_month VARCHAR(7),
    FOREIGN KEY (sub_id) REFERENCES subscriptions(sub_id)
);
CREATE TABLE usage_logs (
    log_id INT PRIMARY KEY,
    user_id INT,
    active_days INT,
    queries_run INT,
    log_month VARCHAR(7),
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);
CREATE TABLE support_tickets (
    ticket_id INT PRIMARY KEY,
    user_id INT,
    priority VARCHAR(20),
    resolution_hours DECIMAL(5,1),
    status VARCHAR(20),
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);

INSERT INTO users VALUES
(1, 'Arjun Dev', 'FinStack', '2024-01-05'),
(2, 'Maya Krishnan', 'CloudNine', '2024-01-18'),
(3, 'Rohan Mehta', 'DataPulse', '2024-02-02'),
(4, 'Sana Ali', 'BrightOps', '2024-02-14'),
(5, 'Nikhil Rao', 'ScaleGrid', '2024-03-01'),
(6, 'Tara Bose', 'MetricFlow', '2024-03-20');

INSERT INTO plans VALUES
(1, 'Starter', 999.00),
(2, 'Pro', 2999.00),
(3, 'Enterprise', 7999.00);

INSERT INTO subscriptions VALUES
(101, 1, 3, '2024-01-05', NULL, 'Active'),
(102, 2, 2, '2024-01-18', NULL, 'Active'),
(103, 3, 2, '2024-02-02', '2024-05-02', 'Churned'),
(104, 4, 1, '2024-02-14', NULL, 'Active'),
(105, 5, 3, '2024-03-01', NULL, 'Active'),
(106, 6, 1, '2024-03-20', '2024-05-20', 'Churned');

INSERT INTO payments VALUES
(1, 101, 7999, '2024-04'), (2, 101, 7999, '2024-05'), (3, 101, 7999, '2024-06'),
(4, 102, 2999, '2024-04'), (5, 102, 2999, '2024-05'), (6, 102, 2999, '2024-06'),
(7, 103, 2999, '2024-04'), (8, 103, 2999, '2024-05'),
(9, 104, 999, '2024-04'), (10, 104, 999, '2024-05'), (11, 104, 999, '2024-06'),
(12, 105, 7999, '2024-04'), (13, 105, 7999, '2024-05'), (14, 105, 7999, '2024-06'),
(15, 106, 999, '2024-04'), (16, 106, 999, '2024-05');

INSERT INTO usage_logs VALUES
(1, 1, 26, 420, '2024-05'), (2, 2, 22, 280, '2024-05'),
(3, 3, 4, 18, '2024-05'), (4, 4, 19, 145, '2024-05'),
(5, 5, 28, 510, '2024-05'), (6, 6, 3, 12, '2024-05');

INSERT INTO support_tickets VALUES
(1, 1, 'High', 2.5, 'Resolved'),
(2, 2, 'Medium', 6.0, 'Resolved'),
(3, 3, 'High', 18.0, 'Resolved'),
(4, 5, 'Low', 12.0, 'Resolved'),
(5, 4, 'Medium', 5.5, 'Open');
`
  }
};

// QUESTIONS moved to data-questions.js

const CHALLENGES = [
  {
    "id": "ch-ecom",
    "title": "E-Commerce Executive Revenue & Retention Audit",
    "domain": "E-Commerce & Retail",
    "db": "ecommerce_db",
    "difficulty": "Intermediate → Advanced",
    "background": "An online electronics & office-gear retailer wants a Q2 2024 executive audit covering total realized revenue, top-performing products, monthly revenue trends, repeat buyers, and average order value.",
    "insightPrompt": "Based on your query outputs, which single product and customer segment drive the majority of revenue, and what inventory/retention action would you recommend?",
    "tasks": [
      {
        "id": "t1",
        "title": "1. Calculate Total Realized Revenue",
        "prompt": "Return a single column total_revenue summing quantity * unit_price for all non-cancelled orders.",
        "solutionSql": "SELECT SUM(oi.quantity * p.unit_price) AS total_revenue FROM orders o JOIN order_items oi ON o.order_id = oi.order_id JOIN products p ON oi.product_id = p.product_id WHERE o.status <> 'Cancelled';",
        "expectedPreview": { "columns": ["total_revenue"], "rows": [[238000]], "totalRows": 1 }
      },
      {
        "id": "t2",
        "title": "2. Top 5 Best-Selling Products by Revenue",
        "prompt": "Return product_name and revenue for the top 5 products (excluding Cancelled orders), ordered by revenue DESC LIMIT 5.",
        "solutionSql": "SELECT p.product_name, SUM(oi.quantity * p.unit_price) AS revenue FROM orders o JOIN order_items oi ON o.order_id = oi.order_id JOIN products p ON oi.product_id = p.product_id WHERE o.status <> 'Cancelled' GROUP BY p.product_name ORDER BY revenue DESC LIMIT 5;",
        "expectedPreview": { "columns": ["product_name", "revenue"], "rows": [["Ultrabook Pro 14", 144000], ["Noise-Cancel Earbuds", 27000], ["Mechanical Keyboard", 23200], ["USB-C Docking Hub", 16000], ["Ergonomic Office Chair", 14500]], "totalRows": 5 }
      },
      {
        "id": "t3",
        "title": "3. Monthly Revenue Trend",
        "prompt": "Return order_month (YYYY-MM), order_count (distinct non-cancelled orders), and monthly_revenue ordered by order_month ASC.",
        "solutionSql": "SELECT strftime('%Y-%m', o.order_date) AS order_month, COUNT(DISTINCT o.order_id) AS order_count, SUM(oi.quantity * p.unit_price) AS monthly_revenue FROM orders o JOIN order_items oi ON o.order_id = oi.order_id JOIN products p ON oi.product_id = p.product_id WHERE o.status <> 'Cancelled' GROUP BY order_month ORDER BY order_month;",
        "expectedPreview": { "columns": ["order_month", "order_count", "monthly_revenue"], "rows": [["2024-04", 2, 86800], ["2024-05", 3, 106200], ["2024-06", 4, 45000]], "totalRows": 3 }
      },
      {
        "id": "t4",
        "title": "4. Identify Repeat Customers",
        "prompt": "List full_name and order_count for customers with 2+ non-cancelled orders, ordered by order_count DESC, full_name ASC.",
        "solutionSql": "SELECT c.full_name, COUNT(o.order_id) AS order_count FROM customers c JOIN orders o ON c.customer_id = o.customer_id WHERE o.status <> 'Cancelled' GROUP BY c.customer_id, c.full_name HAVING COUNT(o.order_id) >= 2 ORDER BY order_count DESC, c.full_name ASC;",
        "expectedPreview": { "columns": ["full_name", "order_count"], "rows": [["Aarav Patel", 3], ["Diya Sharma", 2]], "totalRows": 2 }
      },
      {
        "id": "t5",
        "title": "5. Average Order Value (AOV)",
        "prompt": "Using a CTE, calculate avg_order_value (rounded to 2 decimals) across non-cancelled orders.",
        "solutionSql": "WITH ot AS (SELECT o.order_id, SUM(oi.quantity * p.unit_price) AS amt FROM orders o JOIN order_items oi ON o.order_id = oi.order_id JOIN products p ON oi.product_id = p.product_id WHERE o.status <> 'Cancelled' GROUP BY o.order_id) SELECT ROUND(AVG(amt), 2) AS avg_order_value FROM ot;",
        "expectedPreview": { "columns": ["avg_order_value"], "rows": [[26444.44]], "totalRows": 1 }
      }
    ]
  },
  {
    "id": "ch-bank",
    "title": "Banking Deposit, Loan Risk & Fraud Screening",
    "domain": "Banking & Finance",
    "db": "banking_db",
    "difficulty": "Intermediate → Advanced",
    "background": "A retail bank's risk analytics team needs to audit branch deposits, monthly deposit inflows, delinquent loan exposure, and same-day rapid withdrawal patterns.",
    "insightPrompt": "Which branch leads in total balances, how much principal is at risk in Delinquent loans, and which account triggered the rapid-withdrawal indicator?",
    "tasks": [
      {
        "id": "t1",
        "title": "1. Branch Deposit Performance",
        "prompt": "Return branch_name and total_balance ordered by total_balance DESC.",
        "solutionSql": "SELECT b.branch_name, SUM(a.balance) AS total_balance FROM branches b JOIN accounts a ON b.branch_id = a.branch_id GROUP BY b.branch_name ORDER BY total_balance DESC;",
        "expectedPreview": { "columns": ["branch_name", "total_balance"], "rows": [["Connaught Place Main", 865000], ["MG Road Central", 362000], ["BKC Corporate", 200000]], "totalRows": 3 }
      },
      {
        "id": "t2",
        "title": "2. Monthly Deposit Inflows",
        "prompt": "Return txn_month (YYYY-MM) and total_deposits for txn_type = 'Deposit', ordered by txn_month ASC.",
        "solutionSql": "SELECT strftime('%Y-%m', txn_date) AS txn_month, SUM(amount) AS total_deposits FROM transactions WHERE txn_type = 'Deposit' GROUP BY txn_month ORDER BY txn_month;",
        "expectedPreview": { "columns": ["txn_month", "total_deposits"], "rows": [["2024-05", 455000], ["2024-06", 165000]], "totalRows": 2 }
      },
      {
        "id": "t3",
        "title": "3. Delinquent Loan Exposure",
        "prompt": "Return customer full_name, loan_type, and principal for loans with status = 'Delinquent', ordered by principal DESC.",
        "solutionSql": "SELECT c.full_name, l.loan_type, l.principal FROM customers c JOIN loans l ON c.customer_id = l.customer_id WHERE l.status = 'Delinquent' ORDER BY l.principal DESC;",
        "expectedPreview": { "columns": ["full_name", "loan_type", "principal"], "rows": [["Arjun Nair", "Personal", 300000], ["Farhan Qureshi", "Personal", 200000]], "totalRows": 2 }
      },
      {
        "id": "t4",
        "title": "4. Same-Day Multiple Withdrawals (Fraud Indicator)",
        "prompt": "Return account_id, txn_date, and txn_count for accounts with 2+ withdrawals on the same date.",
        "solutionSql": "SELECT account_id, txn_date, COUNT(*) AS txn_count FROM transactions WHERE txn_type = 'Withdrawal' GROUP BY account_id, txn_date HAVING COUNT(*) >= 2;",
        "expectedPreview": { "columns": ["account_id", "txn_date", "txn_count"], "rows": [[1003, "2024-05-08", 2]], "totalRows": 1 }
      }
    ]
  },
  {
    "id": "ch-hr",
    "title": "HR Compensation Equity & Performance Review",
    "domain": "Human Resources",
    "db": "hr_db",
    "difficulty": "Intermediate → Advanced",
    "background": "People Analytics is preparing the annual board deck on department payroll, top earners, high-performer ratings, and attendance risk.",
    "insightPrompt": "How does Engineering compensation compare with Data Analytics, and what correlation do you notice between attendance and performance ratings?",
    "tasks": [
      {
        "id": "t1",
        "title": "1. Active Headcount & Total Payroll by Department",
        "prompt": "Return dept_name, headcount, and total_comp (SUM(base_salary + bonus)) for Active employees, ordered by total_comp DESC.",
        "solutionSql": "SELECT d.dept_name, COUNT(e.emp_id) AS headcount, SUM(s.base_salary + s.bonus) AS total_comp FROM departments d JOIN employees e ON d.dept_id = e.dept_id JOIN salaries s ON e.emp_id = s.emp_id WHERE e.status = 'Active' GROUP BY d.dept_name ORDER BY total_comp DESC;",
        "expectedPreview": { "columns": ["dept_name", "headcount", "total_comp"], "rows": [["Engineering", 3, 498000], ["Data Analytics", 2, 259000], ["Sales", 2, 256000]], "totalRows": 3 }
      },
      {
        "id": "t2",
        "title": "2. Top Performers (Rating >= 4.5)",
        "prompt": "Return emp_name, dept_name, and rating for employees rated 4.5 or higher, ordered by rating DESC.",
        "solutionSql": "SELECT e.emp_name, d.dept_name, p.rating FROM employees e JOIN departments d ON e.dept_id = d.dept_id JOIN performance p ON e.emp_id = p.emp_id WHERE p.rating >= 4.5 ORDER BY p.rating DESC;",
        "expectedPreview": { "columns": ["emp_name", "dept_name", "rating"], "rows": [["Meenakshi Iyer", "Engineering", 4.9], ["Tanya Kapoor", "Data Analytics", 4.7], ["Siddharth Rao", "Engineering", 4.5]], "totalRows": 3 }
      },
      {
        "id": "t3",
        "title": "3. High Absenteeism Watchlist",
        "prompt": "Return emp_name, days_absent, and status for employees with days_absent >= 3, ordered by days_absent DESC.",
        "solutionSql": "SELECT e.emp_name, a.days_absent, e.status FROM employees e JOIN attendance a ON e.emp_id = a.emp_id WHERE a.days_absent >= 3 ORDER BY a.days_absent DESC;",
        "expectedPreview": { "columns": ["emp_name", "days_absent", "status"], "rows": [["Alok Mishra", 7, "Resigned"], ["Deepak Verma", 4, "Active"]], "totalRows": 2 }
      },
      {
        "id": "t4",
        "title": "4. Highest Paid Employee per Department",
        "prompt": "Using a correlated subquery or CTE with MAX(base_salary), return dept_name, emp_name, and base_salary for the #1 earner in each department, ordered by base_salary DESC.",
        "solutionSql": "SELECT d.dept_name, e.emp_name, s.base_salary FROM departments d JOIN employees e ON d.dept_id = e.dept_id JOIN salaries s ON e.emp_id = s.emp_id WHERE s.base_salary = (SELECT MAX(s2.base_salary) FROM employees e2 JOIN salaries s2 ON e2.emp_id = s2.emp_id WHERE e2.dept_id = e.dept_id) ORDER BY s.base_salary DESC;",
        "expectedPreview": { "columns": ["dept_name", "emp_name", "base_salary"], "rows": [["Engineering", "Meenakshi Iyer", 185000], ["Data Analytics", "Tanya Kapoor", 138000], ["Sales", "Ritu Chauhan", 132000], ["Human Resources", "Alok Mishra", 72000]], "totalRows": 4 }
      }
    ]
  },
  {
    "id": "ch-health",
    "title": "Healthcare Clinic Utilization & Billing Audit",
    "domain": "Healthcare",
    "db": "healthcare_db",
    "difficulty": "Intermediate",
    "background": "Hospital operations wants to analyze department patient volume, cancellation rates, doctor workload, and realized billing revenue (all synthetic data).",
    "insightPrompt": "Which department drives the highest paid billing revenue, and where should scheduling reminders focus to reduce cancellations?",
    "tasks": [
      {
        "id": "t1",
        "title": "1. Appointments by Status",
        "prompt": "Return status and appt_count from appointments ordered by appt_count DESC.",
        "solutionSql": "SELECT status, COUNT(*) AS appt_count FROM appointments GROUP BY status ORDER BY appt_count DESC;",
        "expectedPreview": { "columns": ["status", "appt_count"], "rows": [["Completed", 6], ["Cancelled", 2]], "totalRows": 2 }
      },
      {
        "id": "t2",
        "title": "2. Paid Revenue by Department",
        "prompt": "Return dept_name and paid_revenue where paid_status = 'Paid', ordered by paid_revenue DESC.",
        "solutionSql": "SELECT dp.dept_name, SUM(b.total_amount) AS paid_revenue FROM departments dp JOIN doctors d ON dp.dept_id = d.dept_id JOIN appointments a ON d.doctor_id = a.doctor_id JOIN billing b ON a.appt_id = b.appt_id WHERE b.paid_status = 'Paid' GROUP BY dp.dept_name ORDER BY paid_revenue DESC;",
        "expectedPreview": { "columns": ["dept_name", "paid_revenue"], "rows": [["Cardiology", 13200], ["Orthopedics", 2800], ["Pediatrics", 1200]], "totalRows": 3 }
      },
      {
        "id": "t3",
        "title": "3. Doctor Workload Summary",
        "prompt": "Return doctor_name and total_appts ordered by total_appts DESC, doctor_name ASC.",
        "solutionSql": "SELECT d.doctor_name, COUNT(a.appt_id) AS total_appts FROM doctors d LEFT JOIN appointments a ON d.doctor_id = a.doctor_id GROUP BY d.doctor_name ORDER BY total_appts DESC, d.doctor_name ASC;",
        "expectedPreview": { "columns": ["doctor_name", "total_appts"], "rows": [["Dr. Anjali Mehta", 3], ["Dr. Rekha Rao", 2], ["Dr. Suresh Nair", 2], ["Dr. Vivek Khanna", 1]], "totalRows": 4 }
      },
      {
        "id": "t4",
        "title": "4. Most Prescribed Medications",
        "prompt": "Return medication and rx_count ordered by rx_count DESC, medication ASC.",
        "solutionSql": "SELECT medication, COUNT(*) AS rx_count FROM prescriptions GROUP BY medication ORDER BY rx_count DESC, medication ASC;",
        "expectedPreview": { "columns": ["medication", "rx_count"], "rows": [["Atorvastatin", 2], ["Aspirin Low Dose", 1], ["Calcium D3", 1], ["Paracetamol", 1], ["Vitamin C Syrup", 1]], "totalRows": 5 }
      }
    ]
  },
  {
    "id": "ch-log",
    "title": "Logistics SLA & Carrier Cost Optimization",
    "domain": "Logistics & Supply Chain",
    "db": "logistics_db",
    "difficulty": "Intermediate → Advanced",
    "background": "Supply chain leadership is evaluating warehouse on-time delivery performance, carrier costs, and delayed shipments.",
    "insightPrompt": "Which carrier has the best combination of cost and reliability, and which warehouse needs immediate SLA intervention?",
    "tasks": [
      {
        "id": "t1",
        "title": "1. Delayed Shipments List",
        "prompt": "Return shipment_id, carrier, promised_date, and delivered_date for shipments delivered after promised_date.",
        "solutionSql": "SELECT shipment_id, carrier, promised_date, delivered_date FROM shipments WHERE delivered_date > promised_date ORDER BY shipment_id;",
        "expectedPreview": { "columns": ["shipment_id", "carrier", "promised_date", "delivered_date"], "rows": [[702, "Delhivery", "2024-05-08", "2024-05-11"], [704, "DTDC", "2024-06-06", "2024-06-09"]], "totalRows": 2 }
      },
      {
        "id": "t2",
        "title": "2. Carrier Cost & Shipment Volume",
        "prompt": "Return carrier, shipments_count, and total_cost ordered by total_cost DESC.",
        "solutionSql": "SELECT carrier, COUNT(*) AS shipments_count, SUM(shipping_cost) AS total_cost FROM shipments GROUP BY carrier ORDER BY total_cost DESC;",
        "expectedPreview": { "columns": ["carrier", "shipments_count", "total_cost"], "rows": [["Delhivery", 2, 6500], ["BlueDart", 3, 6150], ["DTDC", 1, 2200]], "totalRows": 3 }
      },
      {
        "id": "t3",
        "title": "3. Warehouse On-Time Delivery %",
        "prompt": "Return warehouse_name and on_time_pct (rounded to 1 decimal) ordered by on_time_pct DESC, warehouse_name ASC.",
        "solutionSql": "SELECT w.warehouse_name, ROUND(100.0 * SUM(CASE WHEN s.delivered_date <= s.promised_date THEN 1 ELSE 0 END) / COUNT(*), 1) AS on_time_pct FROM warehouses w JOIN shipments s ON w.warehouse_id = s.warehouse_id GROUP BY w.warehouse_name ORDER BY on_time_pct DESC, w.warehouse_name ASC;",
        "expectedPreview": { "columns": ["warehouse_name", "on_time_pct"], "rows": [["South Hub", 100.0], ["North Hub", 66.7], ["West Hub", 50.0]], "totalRows": 3 }
      },
      {
        "id": "t4",
        "title": "4. Total Units Shipped per Product",
        "prompt": "Return product_name and total_qty from orders joined with products, ordered by total_qty DESC.",
        "solutionSql": "SELECT p.product_name, SUM(o.qty) AS total_qty FROM products p JOIN orders o ON p.product_id = o.product_id GROUP BY p.product_name ORDER BY total_qty DESC;",
        "expectedPreview": { "columns": ["product_name", "total_qty"], "rows": [["Router Pro", 90], ["LED Monitor 27", 35], ["Laser Printer", 22]], "totalRows": 3 }
      }
    ]
  },
  {
    "id": "ch-edu",
    "title": "Education Cohort Performance & Attendance Study",
    "domain": "Education",
    "db": "education_db",
    "difficulty": "Intermediate → Advanced",
    "background": "An EdTech academy wants to measure course enrollment demand, average exam scores, pass rates, and low-attendance students at risk of failing.",
    "insightPrompt": "How strongly does low attendance (<75%) align with failing exam marks, and which course has the highest enrollment?",
    "tasks": [
      {
        "id": "t1",
        "title": "1. Course Enrollment Counts",
        "prompt": "Return course_name and enrolled_students ordered by enrolled_students DESC, course_name ASC.",
        "solutionSql": "SELECT c.course_name, COUNT(e.enroll_id) AS enrolled_students FROM courses c LEFT JOIN enrollments e ON c.course_id = e.course_id GROUP BY c.course_name ORDER BY enrolled_students DESC, c.course_name ASC;",
        "expectedPreview": { "columns": ["course_name", "enrolled_students"], "rows": [["SQL & Databases", 5], ["Python for Data", 4], ["Business Analytics", 2]], "totalRows": 3 }
      },
      {
        "id": "t2",
        "title": "2. Subject-Wise Average Marks",
        "prompt": "Return course_name and avg_marks (rounded to 1 decimal) ordered by avg_marks DESC.",
        "solutionSql": "SELECT c.course_name, ROUND(AVG(r.marks_obtained), 1) AS avg_marks FROM courses c JOIN exams e ON c.course_id = e.course_id JOIN results r ON e.exam_id = r.exam_id GROUP BY c.course_name ORDER BY avg_marks DESC;",
        "expectedPreview": { "columns": ["course_name", "avg_marks"], "rows": [["Business Analytics", 86.0], ["SQL & Databases", 76.4], ["Python for Data", 67.3]], "totalRows": 3 }
      },
      {
        "id": "t3",
        "title": "3. Students Below 75% Attendance",
        "prompt": "Return student_name and attendance_pct for attendance_pct < 75, ordered by attendance_pct ASC.",
        "solutionSql": "SELECT s.student_name, a.attendance_pct FROM students s JOIN attendance a ON s.student_id = a.student_id WHERE a.attendance_pct < 75 ORDER BY a.attendance_pct ASC;",
        "expectedPreview": { "columns": ["student_name", "attendance_pct"], "rows": [["Gaurav Patel", 58], ["Chetan Rao", 64]], "totalRows": 2 }
      },
      {
        "id": "t4",
        "title": "4. Course Pass Percentage",
        "prompt": "Return course_name and pass_pct (rounded to 1 decimal) ordered by pass_pct DESC.",
        "solutionSql": "SELECT c.course_name, ROUND(100.0 * SUM(CASE WHEN r.marks_obtained >= e.pass_marks THEN 1 ELSE 0 END) / COUNT(*), 1) AS pass_pct FROM courses c JOIN exams e ON c.course_id = e.course_id JOIN results r ON e.exam_id = r.exam_id GROUP BY c.course_name ORDER BY pass_pct DESC;",
        "expectedPreview": { "columns": ["course_name", "pass_pct"], "rows": [["Business Analytics", 100.0], ["SQL & Databases", 80.0], ["Python for Data", 75.0]], "totalRows": 3 }
      }
    ]
  },
  {
    "id": "ch-mkt",
    "title": "Marketing Funnel & Campaign Attribution ROI",
    "domain": "Marketing",
    "db": "marketing_db",
    "difficulty": "Intermediate → Advanced",
    "background": "Growth leadership needs to evaluate lead volume, conversion rate, Cost Per Lead (CPL), and Return on Ad Spend (ROAS) across all paid channels.",
    "insightPrompt": "Which campaign should receive increased budget based on ROAS and conversion efficiency, and which channel should be paused?",
    "tasks": [
      {
        "id": "t1",
        "title": "1. Leads & Cost Per Lead (CPL) by Campaign",
        "prompt": "Return campaign_name, lead_count, and cpl (ROUND(1.0 * spend / COUNT(lead_id), 2)) ordered by cpl ASC.",
        "solutionSql": "SELECT c.campaign_name, COUNT(l.lead_id) AS lead_count, ROUND(1.0 * c.spend / COUNT(l.lead_id), 2) AS cpl FROM campaigns c JOIN leads l ON c.campaign_id = l.campaign_id GROUP BY c.campaign_id, c.campaign_name, c.spend ORDER BY cpl ASC;",
        "expectedPreview": { "columns": ["campaign_name", "lead_count", "cpl"], "rows": [["Instagram Reels SQL Bootcamp", 4, 3750.0], ["Google Search Intent", 3, 8333.33], ["YouTube Tutorial Sponsor", 2, 9000.0], ["LinkedIn Analyst Ads", 1, 22000.0]], "totalRows": 4 }
      },
      {
        "id": "t2",
        "title": "2. Conversion Rate by Channel",
        "prompt": "Return channel and conversion_pct (rounded to 1 decimal) ordered by conversion_pct DESC, channel ASC.",
        "solutionSql": "SELECT c.channel, ROUND(100.0 * SUM(CASE WHEN l.status = 'Converted' THEN 1 ELSE 0 END) / COUNT(l.lead_id), 1) AS conversion_pct FROM campaigns c JOIN leads l ON c.campaign_id = l.campaign_id GROUP BY c.channel ORDER BY conversion_pct DESC, c.channel ASC;",
        "expectedPreview": { "columns": ["channel", "conversion_pct"], "rows": [["Search", 66.7], ["Instagram", 50.0], ["YouTube", 50.0], ["LinkedIn", 0.0]], "totalRows": 4 }
      },
      {
        "id": "t3",
        "title": "3. Campaign ROAS (Including Zero-Sale Channels)",
        "prompt": "Return channel, spend, total_revenue, and roas (ROUND(1.0 * total_revenue / spend, 2)) ordered by roas DESC, channel ASC.",
        "solutionSql": "SELECT c.channel, c.spend, COALESCE(SUM(s.revenue), 0) AS total_revenue, ROUND(1.0 * COALESCE(SUM(s.revenue), 0) / c.spend, 2) AS roas FROM campaigns c LEFT JOIN sales s ON c.campaign_id = s.campaign_id GROUP BY c.campaign_id, c.channel, c.spend ORDER BY roas DESC, c.channel ASC;",
        "expectedPreview": { "columns": ["channel", "spend", "total_revenue", "roas"], "rows": [["Instagram", 15000, 48000, 3.2], ["Search", 25000, 80000, 3.2], ["YouTube", 18000, 30000, 1.67], ["LinkedIn", 22000, 0, 0.0]], "totalRows": 4 }
      },
      {
        "id": "t4",
        "title": "4. Revenue by Customer City",
        "prompt": "Return city and total_revenue from customers joined with sales, ordered by total_revenue DESC.",
        "solutionSql": "SELECT cu.city, SUM(s.revenue) AS total_revenue FROM customers cu JOIN sales s ON cu.customer_id = s.customer_id GROUP BY cu.city ORDER BY total_revenue DESC;",
        "expectedPreview": { "columns": ["city", "total_revenue"], "rows": [["Delhi", 42000], ["Bengaluru", 38000], ["Lucknow", 30000], ["Mumbai", 24000], ["Pune", 24000]], "totalRows": 5 }
      }
    ]
  },
  {
    "id": "ch-saas",
    "title": "SaaS MRR Growth, Churn & Support SLA Analysis",
    "domain": "SaaS & Technology",
    "db": "saas_db",
    "difficulty": "Advanced",
    "background": "A B2B SaaS leadership team wants a complete health check on monthly MRR, churn rate by plan, engagement drop among churned users, and support resolution speed.",
    "insightPrompt": "What explains the June MRR dip, and how can product & support teams use usage_logs to intervene before churn occurs?",
    "tasks": [
      {
        "id": "t1",
        "title": "1. Monthly Recurring Revenue (MRR) Trend",
        "prompt": "Return billing_month and mrr ordered by billing_month ASC.",
        "solutionSql": "SELECT billing_month, SUM(amount) AS mrr FROM payments GROUP BY billing_month ORDER BY billing_month;",
        "expectedPreview": { "columns": ["billing_month", "mrr"], "rows": [["2024-04", 23994], ["2024-05", 23994], ["2024-06", 19996]], "totalRows": 3 }
      },
      {
        "id": "t2",
        "title": "2. Churn Rate by Plan",
        "prompt": "Return plan_name, total_subs, churned_subs, and churn_pct (rounded to 1 decimal) ordered by churn_pct DESC, plan_name ASC.",
        "solutionSql": "SELECT p.plan_name, COUNT(*) AS total_subs, SUM(CASE WHEN s.status = 'Churned' THEN 1 ELSE 0 END) AS churned_subs, ROUND(100.0 * SUM(CASE WHEN s.status = 'Churned' THEN 1 ELSE 0 END) / COUNT(*), 1) AS churn_pct FROM plans p JOIN subscriptions s ON p.plan_id = s.plan_id GROUP BY p.plan_name ORDER BY churn_pct DESC, p.plan_name ASC;",
        "expectedPreview": { "columns": ["plan_name", "total_subs", "churned_subs", "churn_pct"], "rows": [["Pro", 2, 1, 50.0], ["Starter", 2, 1, 50.0], ["Enterprise", 2, 0, 0.0]], "totalRows": 3 }
      },
      {
        "id": "t3",
        "title": "3. Active vs Churned Usage Benchmark",
        "prompt": "Return status, avg_active_days, and avg_queries (rounded to 1 decimal) ordered by avg_active_days DESC.",
        "solutionSql": "SELECT s.status, ROUND(AVG(u.active_days), 1) AS avg_active_days, ROUND(AVG(u.queries_run), 1) AS avg_queries FROM subscriptions s JOIN usage_logs u ON s.user_id = u.user_id GROUP BY s.status ORDER BY avg_active_days DESC;",
        "expectedPreview": { "columns": ["status", "avg_active_days", "avg_queries"], "rows": [["Active", 23.8, 338.8], ["Churned", 3.5, 15.0]], "totalRows": 2 }
      },
      {
        "id": "t4",
        "title": "4. Average Ticket Resolution Time by Priority",
        "prompt": "Return priority and avg_resolution_hours (rounded to 1 decimal) for Resolved tickets, ordered by avg_resolution_hours DESC.",
        "solutionSql": "SELECT priority, ROUND(AVG(resolution_hours), 1) AS avg_resolution_hours FROM support_tickets WHERE status = 'Resolved' GROUP BY priority ORDER BY avg_resolution_hours DESC;",
        "expectedPreview": { "columns": ["priority", "avg_resolution_hours"], "rows": [["Low", 12.0], ["High", 10.3], ["Medium", 6.0]], "totalRows": 3 }
      }
    ]
  }
];

const DIALECT_MATRIX = [
  { task: 'Limit Top 5 Rows', sqlite: 'SELECT * FROM products LIMIT 5;', mysql: 'SELECT * FROM products LIMIT 5;', postgres: 'SELECT * FROM products LIMIT 5;', sqlserver: 'SELECT TOP 5 * FROM products;' },
  { task: 'Format Date (YYYY-MM)', sqlite: "strftime('%Y-%m', order_date)", mysql: "DATE_FORMAT(order_date, '%Y-%m')", postgres: "TO_CHAR(order_date, 'YYYY-MM')", sqlserver: "FORMAT(order_date, 'yyyy-MM')" },
  { task: 'Days Between Two Dates', sqlite: "CAST(julianday(a) - julianday(b) AS INT)", mysql: "DATEDIFF(a, b)", postgres: "(a::date - b::date)", sqlserver: "DATEDIFF(day, b, a)" },
  { task: 'String Concatenation', sqlite: "name || ' - ' || city", mysql: "CONCAT(name, ' - ', city)", postgres: "CONCAT(name, ' - ', city) or ||", sqlserver: "CONCAT(name, ' - ', city)" },
  { task: 'Inspect Table Columns', sqlite: "PRAGMA table_info(customers);", mysql: "DESCRIBE customers;", postgres: "\\d customers (psql) / information_schema", sqlserver: "EXEC sp_help 'customers';" },
  { task: 'Auto-Increment Primary Key', sqlite: "INTEGER PRIMARY KEY AUTOINCREMENT", mysql: "INT AUTO_INCREMENT PRIMARY KEY", postgres: "SERIAL PRIMARY KEY / GENERATED AS IDENTITY", sqlserver: "INT IDENTITY(1,1) PRIMARY KEY" },
  { task: 'Replace NULL Value', sqlite: "COALESCE(email, 'N/A')", mysql: "IFNULL(email, 'N/A') or COALESCE", postgres: "COALESCE(email, 'N/A')", sqlserver: "ISNULL(email, 'N/A') or COALESCE" }
];

const INTERVIEW_FAQ = [
  {
    level: 'Beginner',
    q: 'What is the difference between a Primary Key and a Foreign Key?',
    a: 'A Primary Key (PK) uniquely identifies each row in its own table and cannot be NULL or duplicated (e.g., customers.customer_id). A Foreign Key (FK) is a column in a child table that points to a Primary Key in a parent table (e.g., orders.customer_id) to enforce referential integrity so orphan orders cannot exist.',
    sql: "SELECT o.order_id, c.name\nFROM orders o\nINNER JOIN customers c ON o.customer_id = c.customer_id;"
  },
  {
    level: 'Beginner',
    q: 'Why does WHERE email = NULL return zero rows even when NULLs exist?',
    a: 'In SQL three-valued logic (TRUE, FALSE, UNKNOWN), NULL represents a missing/unknown value, not a concrete value. Comparing anything to NULL using = or <> evaluates to UNKNOWN, and WHERE only keeps TRUE rows. Always use IS NULL or IS NOT NULL.',
    sql: "SELECT name, city FROM customers WHERE email IS NULL;"
  },
  {
    level: 'Beginner',
    q: 'What is the difference between DELETE, TRUNCATE, and DROP?',
    a: 'DELETE (DML) removes specific rows filtered by WHERE, can be rolled back in a transaction, and fires triggers. TRUNCATE (DDL in most RDBMS; SQLite uses DELETE FROM table) removes all rows quickly without logging individual row deletions. DROP (DDL) permanently deletes the entire table structure and data.',
    sql: "-- Always preview with SELECT before deleting:\nSELECT * FROM orders WHERE status = 'Cancelled';"
  },
  {
    level: 'Intermediate',
    q: 'What is the exact logical execution order of a SQL SELECT query?',
    a: 'Even though you write SELECT first, the database evaluates clauses in this order: 1. FROM & JOIN → 2. WHERE → 3. GROUP BY → 4. HAVING → 5. SELECT → 6. DISTINCT → 7. ORDER BY → 8. LIMIT. This explains why WHERE cannot use column aliases defined in SELECT or aggregate functions like COUNT(*).',
    sql: "SELECT customer_id, COUNT(*) AS order_count\nFROM orders\nWHERE status <> 'Cancelled'\nGROUP BY customer_id\nHAVING COUNT(*) >= 2\nORDER BY order_count DESC;"
  },
  {
    level: 'Intermediate',
    q: 'How does COUNT(*) differ from COUNT(column) and COUNT(DISTINCT column)?',
    a: 'COUNT(*) counts every row in the group, including rows with NULLs. COUNT(column) ignores NULLs in that specific column. COUNT(DISTINCT column) counts only unique non-NULL values — crucial after a 1-to-many JOIN so you do not over-count orders.',
    sql: "SELECT COUNT(*) AS total_rows,\n       COUNT(email) AS rows_with_email,\n       COUNT(DISTINCT city) AS unique_cities\nFROM customers;"
  },
  {
    level: 'Intermediate',
    q: 'Why does filtering a right-table column in WHERE turn a LEFT JOIN into an INNER JOIN?',
    a: 'A LEFT JOIN keeps unmatched left rows and fills right-table columns with NULL. If you then write WHERE o.status = \'Delivered\', those NULL rows evaluate to UNKNOWN and get dropped! Move right-table conditions into the ON clause (AND o.status = \'Delivered\') to keep all left rows.',
    sql: "SELECT c.name, COUNT(o.order_id) AS delivered_orders\nFROM customers c\nLEFT JOIN orders o\n  ON c.customer_id = o.customer_id AND o.status = 'Delivered'\nGROUP BY c.name;"
  },
  {
    level: 'Advanced',
    q: 'Why can NOT IN return zero rows unexpectedly, and what should you use instead?',
    a: 'x NOT IN (1, 2, NULL) expands to x <> 1 AND x <> 2 AND x <> NULL, which evaluates to UNKNOWN for every row and returns 0 rows. Use NOT EXISTS or LEFT JOIN ... WHERE right.pk IS NULL instead, as both handle NULLs safely.',
    sql: "SELECT c.name\nFROM customers c\nLEFT JOIN orders o ON c.customer_id = o.customer_id\nWHERE o.order_id IS NULL;"
  },
  {
    level: 'Advanced',
    q: 'When should you choose a CTE (WITH) over a subquery?',
    a: 'Use a scalar subquery for a single one-off comparison (WHERE price > (SELECT AVG(price) FROM products)). Use a CTE when logic has multiple sequential stages (e.g., order_totals → customer_spend), when you need to reuse an intermediate result twice, or when readability matters.',
    sql: "WITH order_totals AS (\n  SELECT o.order_id, SUM(oi.quantity * p.price) AS total\n  FROM orders o\n  JOIN order_items oi ON o.order_id = oi.order_id\n  JOIN products p ON oi.product_id = p.product_id\n  WHERE o.status <> 'Cancelled'\n  GROUP BY o.order_id\n)\nSELECT ROUND(AVG(total), 2) AS avg_order_value FROM order_totals;"
  },
  {
    level: 'Advanced',
    q: 'What is a SARGable predicate and why does WHERE YEAR(order_date) = 2024 hurt performance?',
    a: 'SARGable means "Search ARGument-able" — written so the optimizer can perform an index range seek. Wrapping an indexed column in a function (YEAR(order_date) = 2024) forces a full table scan because the engine must compute the function on every row. Rewrite it as order_date >= \'2024-01-01\' AND order_date < \'2025-01-01\'.',
    sql: "EXPLAIN QUERY PLAN\nSELECT * FROM orders\nWHERE order_date >= '2024-05-01' AND order_date < '2024-06-01';"
  }
];
