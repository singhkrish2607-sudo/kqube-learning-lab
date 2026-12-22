// ==================== PYTHON DATASETS (FROM DAY 6–8 PPTs) ====================
const PYTHON_DATASETS = {
  python_core: {
    id: 'python_core',
    name: 'Day 6 Core Sales & Shop Lists',
    domain: 'Python Basics (Day 6)',
    library: 'Core Python 3',
    description: 'Clean shop lists, customer variables, coordinates tuple, product dictionaries, and the 5-order sales list [57500, 600, 1800, 600, 55300] used throughout Day 6.',
    files: [],
    sampleObjects: [
      { name: 'sales', type: 'list[int]', preview: '[57500, 600, 1800, 600, 55300]' },
      { name: 'prices', type: 'list[int]', preview: '[55000, 2500, 60, 120, 1800]' },
      { name: 'product', type: 'dict', preview: "{'product_id': 101, 'name': 'Laptop', 'price': 55000}" }
    ]
  },
  numpy_sales: {
    id: 'numpy_sales',
    name: 'Day 7 NumPy Sales Arrays',
    domain: 'NumPy Analytics (Day 7)',
    library: 'NumPy (np)',
    description: '1D sales & prices NumPy arrays plus 2D grid matrices used for vectorized arithmetic, axis=0/1 sums, statistics, and boolean mask filtering.',
    files: [],
    sampleObjects: [
      { name: 'sales', type: 'ndarray (5,)', preview: 'np.array([57500, 600, 1800, 600, 55300])' },
      { name: 'prices', type: 'ndarray (5,)', preview: 'np.array([55000, 2500, 60, 120, 1800])' },
      { name: 'grid', type: 'ndarray (2, 3)', preview: 'np.array([[1, 2, 3], [4, 5, 6]])' }
    ]
  },
  sales_csv: {
    id: 'sales_csv',
    name: 'sales.csv (Clean Orders Table)',
    domain: 'pandas Basics (Day 7)',
    library: 'pandas (pd)',
    description: '5 clean non-cancelled orders exported from MySQL shop_db (order_id, customer, city, amount, order_date). Total = 115800, Mean = 23160.0.',
    files: ['sales.csv'],
    columns: ['order_id (int64)', 'customer (object)', 'city (object)', 'amount (int64)', 'order_date (object)'],
    rows: [
      [1001, 'Asha Verma', 'Kanpur', 57500, '2024-05-01'],
      [1002, 'Rahul Singh', 'Lucknow', 600, '2024-05-03'],
      [1003, 'Asha Verma', 'Kanpur', 1800, '2024-05-10'],
      [1005, 'Imran Khan', 'Kanpur', 600, '2024-06-15'],
      [1006, 'Rahul Singh', 'Lucknow', 55300, '2024-06-20']
    ],
    csvContent: "order_id,customer,city,amount,order_date\n1001,Asha Verma,Kanpur,57500,2024-05-01\n1002,Rahul Singh,Lucknow,600,2024-05-03\n1003,Asha Verma,Kanpur,1800,2024-05-10\n1005,Imran Khan,Kanpur,600,2024-06-15\n1006,Rahul Singh,Lucknow,55300,2024-06-20\n"
  },
  raw_sales_csv: {
    id: 'raw_sales_csv',
    name: 'raw_sales.csv (Messy ETL Table)',
    domain: 'Data Cleaning & Pipeline (Day 8)',
    library: 'pandas + Matplotlib',
    description: '7 raw rows containing leading/trailing spaces, mixed casing, a duplicate row (order 1003), missing city (None), missing amount (NaN on 1007 Test User), and DD-MM-YYYY date strings.',
    files: ['raw_sales.csv'],
    columns: ['order_id', 'customer', 'city', 'amount', 'order_date'],
    rows: [
      [1001, '  asha verma', 'Kanpur ', 57500, '01-05-2024'],
      [1002, 'Rahul Singh ', 'LUCKNOW', 600, '03-05-2024'],
      [1003, 'Asha Verma', 'kanpur', 1800, '10-05-2024'],
      [1003, 'Asha Verma', 'kanpur', 1800, '10-05-2024'],
      [1005, 'imran khan', null, 600, '15-06-2024'],
      [1006, 'Rahul Singh', 'Lucknow', 55300, '20-06-2024'],
      [1007, 'Test User', 'Delhi', null, '25-06-2024']
    ],
    csvContent: "order_id,customer,city,amount,order_date\n1001,  asha verma,Kanpur ,57500,01-05-2024\n1002,Rahul Singh ,LUCKNOW,600,03-05-2024\n1003,Asha Verma,kanpur,1800,10-05-2024\n1003,Asha Verma,kanpur,1800,10-05-2024\n1005,imran khan,,600,15-06-2024\n1006,Rahul Singh,Lucknow,55300,20-06-2024\n1007,Test User,Delhi,,25-06-2024\n"
  },
  customers_csv: {
    id: 'customers_csv',
    name: 'customers.csv (Lookup Merge Table)',
    domain: 'Merging & Joins (Day 8)',
    library: 'pandas (pd.merge)',
    description: '4 customer email records (Asha Verma, Rahul Singh, Imran Khan, Priya Nair) merged with cleaned orders to replicate SQL LEFT JOIN and find zero-order customers.',
    files: ['customers.csv', 'sales.csv'],
    columns: ['customer', 'email'],
    rows: [
      ['Asha Verma', 'asha@example.com'],
      ['Rahul Singh', 'rahul@example.com'],
      ['Imran Khan', 'imran@example.com'],
      ['Priya Nair', 'priya@example.com']
    ],
    csvContent: "customer,email\nAsha Verma,asha@example.com\nRahul Singh,rahul@example.com\nImran Khan,imran@example.com\nPriya Nair,priya@example.com\n"
  }
};

// ==================== PYTHON CURRICULUM (11 MODULES FROM DAY 6–8 PPTs) ====================
const PYTHON_CURRICULUM = [
  // -------------------- LEVEL 1: BEGINNER (DAY 6: PYTHON BASICS) --------------------
  {
    id: 'py-d6-m1',
    module: 'Day 6: Python Basics (Setup & Variables)',
    sourceType: 'PPTX Course Material',
    sourceFile: 'Data_Analysis_Day6.pptx',
    slides: 'Slides 1–16',
    title: 'Setting Up Python, Jupyter/Colab, Variables & Data Types',
    level: 1,
    levelName: 'Beginner',
    topicTag: 'Setup, Variables & Data Types',
    intro: 'Start Python for Data Analysis by learning how Jupyter Notebook and Google Colab run cells, printing output, writing comments, storing values in variables, and checking the four basic data types (int, float, str, bool).',
    objectives: [
      'Understand how Python complements SQL (SQL gets data; Python cleans, calculates, and charts data).',
      'Install and launch Jupyter Notebook or open Google Colab and run your first cell with Shift+Enter.',
      'Store values in variables with = following Python naming rules.',
      'Identify int, float, str, and bool data types using type().'
    ],
    definition: {
      formal: 'Python is a readable general-purpose programming language. A variable is a named reference that stores a value in memory using =, and a data type (int, float, str, bool) defines what kind of value the variable holds.',
      simple: 'Think of a variable as a labelled storage box: the variable name is the sticker on the outside (city), and the value inside is what Python remembers (\'Kanpur\'). Data types tell Python whether the box holds a whole number (int), decimal (float), quoted text (str), or True/False flag (bool).',
      whyItMatters: 'SQL excels at pulling rows out of a database, while Python handles the next steps: cleaning messy records, running custom calculations, and drawing charts. Clear variable names and types prevent calculation bugs early.',
      whenUsed: 'Used at the start of every Python notebook and data-analysis pipeline whenever you configure parameters, store totals, or label customer attributes.'
    },
    detailedSections: [
      {
        heading: '1. Python, Jupyter Notebook & Google Colab',
        explanation: 'You write Python instructions in interactive notebook cells (Jupyter locally via pip install notebook and jupyter notebook in a terminal, or Google Colab online in your browser). Pressing Shift+Enter executes the cell and displays output directly underneath. Any text after # on a line is a comment ignored by Python.',
        analogy: 'A notebook cell is like a single SQL query tab with a mini result grid directly beneath it—you can run one step at a time and read the result immediately.',
        keyTerms: [
          { term: 'Jupyter Notebook', desc: 'Browser-based interactive environment where Python code runs cell by cell.' },
          { term: 'Google Colab', desc: 'Free cloud-hosted Jupyter Notebook requiring only a Google account and browser.' },
          { term: 'print() & # comment', desc: 'print() displays values on screen; # adds human-readable notes ignored by Python.' }
        ]
      },
      {
        heading: '2. Variables & The 4 Core Data Types',
        explanation: 'Variables are assigned with variable_name = value (= means store, not math equality). Python automatically determines the type: int for whole numbers (orders = 2), float for decimals (total_spent = 59300.0), str for quoted text (city = \'Kanpur\'), and bool for True or False (is_active = True). Use type(x) to inspect any variable.',
        analogy: 'Even 59300.0 has a decimal point, so Python treats it as a float—just like putting coins with paise/cents in a decimal jar rather than a whole-rupee jar.',
        keyTerms: [
          { term: 'int / float', desc: 'int = whole numbers (25); float = numbers with decimal points (2500.50, 59300.0).' },
          { term: 'str / bool', desc: 'str = text inside quotes (\'Kanpur\'); bool = unquoted True or False.' },
          { term: 'type()', desc: 'Built-in function returning the exact data type, such as <class \'int\'>.' }
        ]
      },
      {
        heading: '3. Variable Naming Rules',
        explanation: 'Variable names can only contain letters, digits, and underscores (_). They cannot start with a digit (2orders is invalid; order2 is valid), cannot contain spaces (total spent is invalid; total_spent is valid), and are case-sensitive (city and City are two separate variables).',
        analogy: 'Like table column names in SQL, descriptive snake_case names such as customer_name and total_spent keep notebooks self-documenting.'
      }
    ],
    definitions: [
      { term: 'Variable', desc: 'A name storing a value via = (e.g., city = \'Kanpur\').' },
      { term: 'int', desc: 'Whole number with no decimal point (e.g., orders = 2).' },
      { term: 'float', desc: 'Decimal number (e.g., total_spent = 59300.0).' },
      { term: 'str', desc: 'Text wrapped in single or double quotes (e.g., \'Asha Verma\').' },
      { term: 'bool', desc: 'Logical True or False (capitalized, no quotes).' }
    ],
    syntax: "# Terminal commands (run in terminal, NOT inside notebook cell):\n# pip install notebook\n# jupyter notebook\n\n# Variable assignment & type inspection\ncustomer_name = 'Asha Verma'\norders = 2\ntotal_spent = 59300.0\nis_active = True\nprint(type(orders))",
    syntaxExplanation: 'The variable name goes on the left of = and the value goes on the right. Strings must be enclosed in single or double quotes; numbers and True/False booleans are written without quotes.',
    syntaxBreakdown: [
      { part: 'variable_name = value', meaning: 'Assigns the value on the right to the name on the left.' },
      { part: 'print(...)', meaning: 'Displays text or variable values in cell output.' },
      { part: 'type(variable_name)', meaning: 'Returns the variable\'s class (int, float, str, bool).' }
    ],
    examples: [
      {
        title: 'Example 1: Your First Python Cell (Slide 10)',
        code: "# First Python cell\nprint('Hello, data analysis!')",
        sampleInputNote: 'Single notebook cell execution',
        stepByStep: '1. Python ignores the # comment line. 2. Calls print() with the text string. 3. Prints Hello, data analysis! below the cell.',
        note: 'Expected output: Hello, data analysis!'
      },
      {
        title: 'Example 2: Checking Shop Variables with type() (Slide 16)',
        code: "customer_name = 'Asha Verma'\norders = 2\ntotal_spent = 59300.0\nis_active = True\n\nprint(type(customer_name))\nprint(type(orders))\nprint(type(total_spent))\nprint(type(is_active))",
        sampleInputNote: 'Asha Verma shop record variables',
        stepByStep: '1. Stores four values across the four core types. 2. Prints <class \'str\'>, <class \'int\'>, <class \'float\'>, and <class \'bool\'>.',
        note: '59300.0 is a float because it contains a decimal point even though the fractional part is .0.'
      }
    ],
    executionExample: "customer_name = 'Asha Verma'\norders = 2\ntotal_spent = 59300.0\nis_active = True\nprint(customer_name, type(orders), type(total_spent), type(is_active))",
    expectedOutputText: "Asha Verma <class 'int'> <class 'float'> <class 'bool'>",
    mistakesComparison: [
      {
        mistake: 'Forgetting quotes around text values',
        wrongCode: "city = Kanpur\nprint(city)",
        fixedCode: "city = 'Kanpur'\nprint(city)",
        why: 'Without quotes, Python looks for a variable named Kanpur and raises NameError: name \'Kanpur\' is not defined.'
      },
      {
        mistake: 'Starting a variable name with a digit or using a space',
        wrongCode: "2orders = 5\ntotal spent = 500",
        fixedCode: "order2 = 5\ntotal_spent = 500",
        why: 'Python variable names cannot start with digits or contain spaces; both raise SyntaxError.'
      }
    ],
    commonMistakes: [
      'Running pip install or jupyter notebook inside a notebook cell instead of a system terminal.',
      'Writing true instead of True (booleans must start with capital T or F).',
      'Confusing lowercase city with uppercase City (names are case-sensitive).'
    ],
    takeaways: [
      'Use = to store values in variables and type() to inspect their data type.',
      'Python\'s 4 core types: int, float, str, and bool.',
      'Use descriptive underscore names like total_spent—never start with a digit or include spaces.'
    ],
    confusedConcepts: [
      { pair: 'int vs float', difference: '25 is int (whole number); 25.0 or 59300.0 is float because it contains a decimal point.' },
      { pair: "'True' vs True", difference: "'True' in quotes is a text string (str); True without quotes is a boolean (bool)." }
    ],
    realWorld: 'Data analysts define configuration variables (file names, tax rates, target cities) at the top of notebooks before loading datasets.',
    interviewQuestions: [
      {
        q: 'What are the four basic Python data types taught for data analysis?',
        a: 'int (whole numbers like 2), float (decimals like 59300.0), str (quoted text like \'Kanpur\'), and bool (True or False).'
      },
      {
        q: 'What causes NameError: name \'city\' is not defined?',
        a: 'Either writing text without quotes (where Python assumes it is a variable name) or referencing a variable before creating it.'
      }
    ],
    relatedQuestionIds: ['py1', 'py2', 'py3', 'py4']
  },

  {
    id: 'py-d6-m2',
    module: 'Day 6: Python Basics (Operators & f-Strings)',
    sourceType: 'PPTX Course Material',
    sourceFile: 'Data_Analysis_Day6.pptx',
    slides: 'Slides 17–21',
    title: 'Arithmetic, Comparison, Logical Operators & f-Strings',
    level: 1,
    levelName: 'Beginner',
    topicTag: 'Operators, Expressions & f-Strings',
    intro: 'Calculate totals and taxes using Python arithmetic operators (+, -, *, /, //, %, **), evaluate conditions with comparison and logical operators, and format clean output using f-strings.',
    objectives: [
      'Compute expressions using +, -, *, /, // (floor division), % (remainder), and ** (power).',
      'Compare values using ==, !=, >, <, >=, <= and combine checks with and, or, not.',
      'Format readable dynamic sentences using f\'text {variable}\'.'
    ],
    definition: {
      formal: 'Operators are symbols that instruct Python to perform mathematical (+, -, *, /, //, %, **), comparison (==, !=, >, <, >=, <=), or boolean logical (and, or, not) computations. An f-string (formatted string literal prefixed with f) embeds variable values or expressions directly inside {}.',
      simple: 'Arithmetic operators work like a scientific calculator; comparison operators ask True/False questions (such as price > 1000); logical operators join two questions together; and f-strings drop numbers cleanly into readable output sentences.',
      whyItMatters: 'Every price markup, GST calculation, and business threshold filter depends on exact arithmetic (/ always returning float, // returning whole quotient) and accurate boolean logic.',
      whenUsed: 'Used when computing totals, GST, discounts, checking order-size cutoffs, and printing summary metrics.'
    },
    detailedSections: [
      {
        heading: '1. Arithmetic Operators & Division Rules',
        explanation: 'Use +, -, * for addition, subtraction, multiplication, and ** for powers (2 ** 3 = 8). Regular division / ALWAYS returns a float even when evenly divisible (6 / 3 = 2.0, 7 / 2 = 3.5). Floor division // gives the whole quotient (7 // 2 = 3) and modulo % gives the remainder (7 % 2 = 1).',
        analogy: 'Think of splitting 7 items equally into pairs: // gives how many full pairs (3), and % gives how many items are left over (1).',
        keyTerms: [
          { term: '/ vs //', desc: '7 / 2 is 3.5 (always float); 7 // 2 is 3 (whole-number quotient).' },
          { term: '% (modulo) & ** (power)', desc: '7 % 2 = 1 (remainder); 2 ** 3 = 8 (exponent).' }
        ]
      },
      {
        heading: '2. Comparison & Logical Operators',
        explanation: 'Comparison operators (== equal, != not equal, >, <, >=, <=) always evaluate to True or False. Logical operators combine booleans: and requires both True; or requires at least one True; not flips True to False.',
        analogy: 'At checkout, free shipping might require total >= 1000 and is_member == True; == tests equality whereas = stores a value.'
      },
      {
        heading: '3. Printing Results with f-Strings',
        explanation: 'Prefixing a string with f lets you insert variable names inside curly braces {}, such as f\'Final price: {final_price}\'. You can also print comma-separated values with print(\'GST:\', gst).',
        analogy: 'An f-string works like a mail-merge template letter where {final_price} gets replaced with the calculated value when printed.'
      }
    ],
    definitions: [
      { term: '// (Floor Division)', desc: 'Divides and keeps only the whole-number part (7 // 2 -> 3).' },
      { term: '% (Modulo)', desc: 'Returns the remainder after division (7 % 2 -> 1).' },
      { term: '== vs =', desc: '= assigns a variable; == compares whether two values are equal.' },
      { term: 'f-string', desc: 'String starting with f allowing {variable} interpolation.' }
    ],
    syntax: "# Arithmetic & f-strings\nprice = 2500\ngst = price * 0.18\nfinal_price = price + gst\nprint(f'Final price: {final_price}')\n\n# Comparison & Logical\nprint(price > 1000 and price < 3000)  # True",
    syntaxExplanation: 'Comparisons always return True or False. Place variables or expressions inside {} within f\'...\' to format clean reports.',
    syntaxBreakdown: [
      { part: 'price == 2500', meaning: 'Checks equality (True/False) rather than assigning.' },
      { part: 'cond1 and cond2', meaning: 'True only when both cond1 and cond2 are True.' },
      { part: "f'Final price: {final_price}'", meaning: 'Replaces {final_price} with 2950.0 in the output string.' }
    ],
    examples: [
      {
        title: 'Example 1: GST & f-Strings (Slide 21)',
        code: "price = 2500\ngst = price * 0.18\nfinal_price = price + gst\nprint('GST:', gst)\nprint(f'Final price: {final_price}')",
        sampleInputNote: 'price = 2500, 18% GST rate',
        stepByStep: '1. Computes gst = 450.0. 2. Computes final_price = 2950.0. 3. Prints both using print() and an f-string.',
        note: 'Outputs GST: 450.0 and Final price: 2950.0'
      },
      {
        title: 'Example 2: Division, Floor Division, Modulo & Power (Slide 18)',
        code: "print(7 / 2)\nprint(7 // 2)\nprint(7 % 2)\nprint(2 ** 3)",
        sampleInputNote: 'Arithmetic operators test',
        stepByStep: '7 / 2 produces float 3.5; 7 // 2 produces whole 3; 7 % 2 produces remainder 1; 2 ** 3 computes 8.',
        note: 'Even 6 / 3 evaluates to float 2.0.'
      }
    ],
    executionExample: "price = 2500\ngst = price * 0.18\nfinal_price = price + gst\nprint('GST:', gst)\nprint(f'Final price: {final_price}')",
    expectedOutputText: "GST: 450.0\nFinal price: 2950.0",
    mistakesComparison: [
      {
        mistake: 'Using = instead of == in a comparison',
        wrongCode: "price = 2500\nprint(price = 2500)",
        fixedCode: "price = 2500\nprint(price == 2500)",
        why: '= is assignment, not comparison, causing a TypeError/SyntaxError inside comparisons.'
      },
      {
        mistake: 'Forgetting the f before quotes in an f-string',
        wrongCode: "gst = 450.0\nprint('GST is {gst}')",
        fixedCode: "gst = 450.0\nprint(f'GST is {gst}')",
        why: 'Without the leading f, Python prints the literal characters {gst} instead of 450.0.'
      }
    ],
    commonMistakes: [
      'Assuming 6 / 3 returns int 2 (single slash / always returns float 2.0).',
      'Using = instead of == when testing equality.',
      'Forgetting the f prefix on formatted strings.'
    ],
    takeaways: [
      '/ returns float; // returns whole quotient; % returns remainder; ** computes power.',
      'Comparison and logical operators always yield True or False.',
      'f-strings let you embed {variables} cleanly inside printed text.'
    ],
    confusedConcepts: [
      { pair: '= vs ==', difference: '= stores a value in a variable; == tests whether two values are equal.' },
      { pair: '/ vs //', difference: '7 / 2 gives 3.5 (float); 7 // 2 gives 3 (whole quotient).' }
    ],
    realWorld: 'E-commerce billing scripts compute taxes, shipping fees, and multi-condition eligibility checks (order_total >= 1000 and status == \'Active\').',
    interviewQuestions: [
      {
        q: 'What does 6 / 3 evaluate to in Python 3, and why?',
        a: '2.0 (a float). In Python 3, single-slash / always performs true division and returns a float.'
      }
    ],
    relatedQuestionIds: ['py9', 'py10', 'py11', 'py12']
  },

  {
    id: 'py-d6-m3',
    module: 'Day 6: Python Basics (Strings)',
    sourceType: 'PPTX Course Material',
    sourceFile: 'Data_Analysis_Day6.pptx',
    slides: 'Slides 22–27',
    title: 'Strings: Indexing, Slicing, len() & String Methods',
    level: 1,
    levelName: 'Beginner',
    topicTag: 'Strings, Indexing, Slicing & Methods',
    intro: 'Work with text data just like SQL Day 3 text functions: access characters by positive or negative index, extract substrings with slicing, measure length with len(), and clean text using .upper(), .lower(), .strip(), .replace(), and .split().',
    objectives: [
      'Access characters from the left (0, 1, 2...) or right (-1, -2...).',
      'Extract substrings with text[start:end] (remembering end is NOT included).',
      'Clean and split strings with .upper(), .lower(), .strip(), .replace(), .split().'
    ],
    definition: {
      formal: 'A string (str) is an ordered sequence of characters enclosed in quotes. Indexing retrieves a single character by position, slicing (text[start:end]) extracts a range up to end - 1, and string methods return transformed new strings.',
      simple: 'Every character in \'Asha Verma\' sits in a numbered seat starting at 0 (or -1 from the back). Slicing cuts out a span of seats, while dot methods like .strip() and .upper() return a neat new copy without altering the original variable.',
      whyItMatters: 'Real-world customer names and cities arrive with extra spaces and inconsistent capitalization (\'  kanpur \'). Cleaning text is essential before matching or grouping records.',
      whenUsed: 'Used for trimming whitespace, extracting first names/codes, normalizing case, replacing labels, and splitting words into lists.'
    },
    detailedSections: [
      {
        heading: '1. Zero-Based & Negative Indexing',
        explanation: 'For text = \'Asha Verma\' (10 characters including the space at index 4), text[0] is \'A\', text[3] is \'a\', and text[-1] counts from the end to give \'a\'. len(text) counts every character including spaces (10).',
        analogy: 'Think of house numbers starting at 0 from the start of the street, while negative numbers walk backward from the last house (-1).'
      },
      {
        heading: '2. Slicing: text[start:end]',
        explanation: 'text[start:end] includes the start index and STOPS BEFORE the end index. So text[0:4] gives positions 0, 1, 2, 3 -> \'Asha\' (4 characters, NOT 5!). Leaving out start starts at 0; leaving out end goes to the end.',
        analogy: 'Slicing [0:4] works like a ruler mark from tick 0 to tick 4—the span is 4 units wide and ends right before index 4.'
      },
      {
        heading: '3. String Methods & Their SQL Twins',
        explanation: 'String methods correspond directly to SQL Day 3: text.upper() = SQL UPPER, text.lower() = SQL LOWER, text.strip() = SQL TRIM, text.replace(old, new) = SQL REPLACE, len(text) = SQL LENGTH. text.split(\' \') breaks a string into a Python list of words. Methods return a new string—the original text stays unchanged unless reassigned.',
        keyTerms: [
          { term: '.strip() / .upper() / .lower()', desc: 'Removes outer spaces or converts letter casing.' },
          { term: '.replace(old, new) / .split(sep)', desc: 'Replaces substrings or breaks text into a list.' }
        ]
      }
    ],
    definitions: [
      { term: 'Index', desc: 'Character position starting at 0 from left or -1 from right.' },
      { term: 'Slice [start:end]', desc: 'Extracts start through end - 1 (end index excluded).' },
      { term: 'String Method', desc: 'Dot action like text.strip() returning a new modified string.' }
    ],
    syntax: "text = 'Asha Verma'\nprint(text[0], text[-1], text[0:4], len(text))\nprint(text.upper())\nprint('  kanpur '.strip())\nprint(text.replace('Asha', 'Neha'))\nprint(text.split(' '))",
    syntaxExplanation: 'Dot notation calls methods on a string without mutating the original string. Assign text = text.strip() to save the cleaned result.',
    syntaxBreakdown: [
      { part: 'text[0:4]', meaning: 'Returns indices 0, 1, 2, 3 (\'Asha\'). Index 4 is excluded.' },
      { part: 'text.strip()', meaning: 'Removes leading/trailing whitespace (\'kanpur\').' },
      { part: "text.split(' ')", meaning: "Splits into ['Asha', 'Verma']." }
    ],
    examples: [
      {
        title: 'Example 1: Slicing and len() (Slide 26)',
        code: "text = 'Asha Verma'\nprint(text[0])\nprint(text[-1])\nprint(text[0:4])\nprint(len(text))",
        sampleInputNote: "text = 'Asha Verma'",
        stepByStep: '1. text[0] = A. 2. text[-1] = a. 3. text[0:4] = Asha. 4. len(text) = 10 (space counts!).',
        note: 'Prints A, a, Asha, and 10 on separate lines.'
      },
      {
        title: 'Example 2: String Methods (Slide 27)',
        code: "text = 'Asha Verma'\nprint(text.upper())\nprint(text.lower())\nprint('  kanpur '.strip())\nprint(text.replace('Asha', 'Neha'))\nprint(text.split(' '))",
        sampleInputNote: 'Text cleanup & split',
        stepByStep: 'Applies upper, lower, strip, replace, and split cleanly while leaving original text untouched.',
        note: 'Notice text.split(\' \') returns a Python list [\'Asha\', \'Verma\'].'
      }
    ],
    executionExample: "text = '  Asha Verma '\nclean = text.strip()\nprint(clean.upper(), len(clean), clean[0:4], clean[-1])",
    expectedOutputText: "ASHA VERMA 10 Asha a",
    mistakesComparison: [
      {
        mistake: 'Expecting text[0:4] to return 5 characters',
        wrongCode: "text = 'Asha Verma'\nprint(text[0:4])  # expecting 'Asha '",
        fixedCode: "text = 'Asha Verma'\nprint(text[0:5])  # gives 5 chars if needed",
        why: 'The stop index in Python slicing is always excluded: 0:4 returns 4 - 0 = 4 characters.'
      },
      {
        mistake: 'Assuming text.upper() modifies text in place',
        wrongCode: "city = 'kanpur'\ncity.upper()\nprint(city)",
        fixedCode: "city = 'kanpur'\ncity = city.upper()\nprint(city)",
        why: 'Strings are immutable; methods return a new string you must assign back if you want to keep it.'
      }
    ],
    commonMistakes: [
      'Forgetting that the end index in text[start:end] is NOT included.',
      'Forgetting that spaces count in len(text) and indexing.',
      'Calling text.upper() without assigning the result.'
    ],
    takeaways: [
      'Indexes start at 0 (left) and -1 (last character).',
      'text[start:end] stops before end; len() counts all characters including spaces.',
      '.strip(), .upper(), .lower(), .replace(), and .split() return new strings.'
    ],
    confusedConcepts: [
      { pair: 'Positive vs Negative Index', difference: 'text[0] is the first character; text[-1] is the last character.' }
    ],
    realWorld: 'Standardizing messy customer names, email addresses, and city labels before combining or grouping data.',
    interviewQuestions: [
      {
        q: 'In Python, what does \'Asha Verma\'[0:4] return and why?',
        a: '\'Asha\' — slicing includes the start index (0) and excludes the end index (4), yielding characters at positions 0, 1, 2, and 3.'
      }
    ],
    relatedQuestionIds: ['py17', 'py18', 'py19', 'py20']
  },

  {
    id: 'py-d6-m4',
    module: 'Day 6: Python Basics (Lists, Tuples & Dictionaries)',
    sourceType: 'PPTX Course Material',
    sourceFile: 'Data_Analysis_Day6.pptx',
    slides: 'Slides 28–36',
    title: 'Collections: Lists [ ], Tuples ( ), Dictionaries { } & Table Bridge',
    level: 1,
    levelName: 'Beginner',
    topicTag: 'Lists, Tuples & Dictionaries',
    intro: 'Store many values under one name using Python collections: mutable ordered lists [], fixed immutable tuples (), key-value dictionaries {}, and a list of dictionaries that mirrors a SQL table.',
    objectives: [
      'Create, index, slice, modify (.append, .remove), and summarize (len, sum, max, min) Python lists.',
      'Understand when to use an immutable tuple () vs a mutable list [].',
      'Store, retrieve, update, and add key-value pairs in a dictionary {}.',
      'Recognize how a list of dictionaries bridges directly to pandas tables.'
    ],
    definition: {
      formal: 'A collection stores multiple values under one variable name. A list ([]) is ordered and mutable; a tuple (()) is ordered and immutable; a dictionary ({}) maps unique keys to values.',
      simple: 'Use [] lists for growing/changing series of numbers (prices), () tuples for fixed coordinates that must never change, and {} dictionaries for a single record where fields have names (\'name\': \'Laptop\'). Put dictionaries inside a list and you have a complete table!',
      whyItMatters: 'Data analysis works on collections of records rather than single numbers. Lists and dictionaries form the exact foundation of NumPy arrays and pandas DataFrames.',
      whenUsed: 'Used everywhere you hold multiple prices, fixed geographic coordinates, structured item records, or row-oriented tables.'
    },
    detailedSections: [
      {
        heading: '1. Lists [ ] — Ordered & Changeable',
        explanation: 'Create a list with square brackets: prices = [55000, 2500, 60, 120, 1800]. Indexing (prices[0]) and slicing (prices[1:3]) work just like strings. Use prices.append(999) to add to the end, prices.remove(60) to delete a value, and len(), sum(), max(), min() to summarize.',
        analogy: 'A list is a shopping basket: items stay in order and you can add or remove items anytime.'
      },
      {
        heading: '2. Tuples ( ) — Ordered & Fixed',
        explanation: 'Create a tuple with round brackets: coordinates = (26.45, 80.33). You can read items by index (coordinates[0]), but trying to change an element (coordinates[0] = 27.0) raises TypeError because tuples are immutable.',
        analogy: 'A tuple is a laminated ID card or city GPS coordinates—readable anytime, intentionally locked against accidental edits.'
      },
      {
        heading: '3. Dictionaries { } & Bridge to Tables',
        explanation: 'Dictionaries store key: value pairs inside curly brackets: product = {\'product_id\': 101, \'name\': \'Laptop\', \'price\': 55000}. Look up or update with product[\'name\'] and product[\'price\'] = 52000; assign a brand-new key to add it (product[\'category\'] = \'Electronics\'). When you put multiple dictionaries inside a list, each dictionary is a row and each key is a column—the exact bridge to Day 7 pandas DataFrames.',
        keyTerms: [
          { term: 'append() / remove()', desc: 'append(x) adds to the end of a list; remove(x) removes the first matching value.' },
          { term: 'List of dicts', desc: "[{'order_id': 1001, 'amount': 57500}, ...] acts like a SQL table in Python." }
        ]
      }
    ],
    definitions: [
      { term: 'List [ ]', desc: 'Ordered collection you can modify (.append, .remove, item assignment).' },
      { term: 'Tuple ( )', desc: 'Ordered collection that cannot be changed after creation.' },
      { term: 'Dictionary { }', desc: 'Key-value pairs looked up by key name (e.g., product[\'price\']).' }
    ],
    syntax: "# List\nprices = [55000, 2500, 60, 120, 1800]\nprices.append(999)\nprices.remove(60)\nprint(len(prices), sum(prices), max(prices), min(prices))\n\n# Tuple (fixed)\ncoords = (26.45, 80.33)\n\n# Dictionary\nproduct = {'product_id': 101, 'name': 'Laptop', 'price': 55000}\nproduct['price'] = 52000\nproduct['category'] = 'Electronics'",
    syntaxExplanation: 'Match brackets carefully: [] for list, () for tuple, {} for dictionary.',
    syntaxBreakdown: [
      { part: 'prices[1:3]', meaning: 'Slices items at index 1 and 2 ([2500, 60]).' },
      { part: "product['name']", meaning: "Looks up the value for key 'name' ('Laptop')." },
      { part: "product['category'] = 'Electronics'", meaning: 'Adds a new key-value pair when the key does not exist yet.' }
    ],
    examples: [
      {
        title: 'Example 1: Changing a List & Summarizing (Slide 32)',
        code: "prices = [55000, 2500, 60, 120, 1800]\nprices.append(999)\nprices.remove(60)\nprint(len(prices))\nprint(sum(prices))\nprint(max(prices), min(prices))",
        sampleInputNote: 'Starting 5 product prices',
        stepByStep: '1. append(999) grows list to 6 items. 2. remove(60) shrinks it back to 5. 3. Prints len=5, sum=60419, max=55000, min=120.',
        note: 'Verify by hand: 55000 + 2500 + 120 + 1800 + 999 = 60419.'
      },
      {
        title: 'Example 2: Updating & Adding Keys in a Dictionary (Slide 35)',
        code: "product = {'product_id': 101, 'name': 'Laptop', 'price': 55000}\nprint(product['name'])\nproduct['price'] = 52000\nproduct['category'] = 'Electronics'\nprint(product)",
        sampleInputNote: 'Single product record',
        stepByStep: 'Reads product name, updates existing price key to 52000, adds new category key, and prints full dictionary.',
        note: 'Assigning to an existing key updates it; assigning to a new key adds it.'
      }
    ],
    executionExample: "orders = [\n    {'order_id': 1001, 'amount': 57500},\n    {'order_id': 1002, 'amount': 600}\n]\nprint(orders[0]['amount'], orders[1]['order_id'])",
    expectedOutputText: "57500 1002",
    mistakesComparison: [
      {
        mistake: 'Trying to modify an item inside a tuple',
        wrongCode: "coordinates = (26.45, 80.33)\ncoordinates[0] = 27.0",
        fixedCode: "coordinates = [26.45, 80.33]\ncoordinates[0] = 27.0",
        why: "Tuples cannot be altered after creation; Python raises TypeError: 'tuple' object does not support item assignment."
      }
    ],
    commonMistakes: [
      'Mixing brackets ([], (), {}) when creating or indexing collections.',
      'Attempting item assignment on a tuple.',
      'Looking up a missing dictionary key with d[\'missing\'] (raises KeyError).'
    ],
    takeaways: [
      'Lists [] are mutable sequences; Tuples () are immutable; Dictionaries {} use key-value pairs.',
      'Use sum(), len(), min(), max() to summarize numeric lists instantly.',
      'A list of dictionaries works just like rows and columns in a database table.'
    ],
    confusedConcepts: [
      { pair: 'List vs Tuple', difference: 'Lists use [] and can change with append/remove/assignment; Tuples use () and stay fixed.' }
    ],
    realWorld: 'JSON API responses and raw records exported for pandas DataFrames are structured as lists of dictionaries.',
    interviewQuestions: [
      {
        q: 'List vs Tuple — what is the key difference and when do you use each?',
        a: 'A list ([]) can be modified after creation (append, remove, update), while a tuple (()) cannot be changed (TypeError on item assignment). Use tuples for fixed data like city coordinates.'
      }
    ],
    relatedQuestionIds: ['py26', 'py27', 'py28', 'py29']
  },

  {
    id: 'py-d6-m5',
    module: 'Day 6: Python Basics (Conditions & Loops)',
    sourceType: 'PPTX Course Material',
    sourceFile: 'Data_Analysis_Day6.pptx',
    slides: 'Slides 37–47',
    title: 'Control Flow: Conditions (if/elif/else) & Loops (for/while)',
    level: 1,
    levelName: 'Beginner',
    topicTag: 'Conditions & Loops',
    intro: 'Make programs choose paths using if, elif, and else with proper 4-space indentation, and repeat calculations cleanly across lists or sequences using for, range(), and while loops.',
    objectives: [
      'Write multi-branch decisions with if, elif, else, colons (:), and 4-space indentation.',
      'Iterate through collections using for item in collection and sequences using range(start, stop).',
      'Build accumulator totals and filtered counters inside loops, and control while loops safely.'
    ],
    definition: {
      formal: 'Conditions (if/elif/else) branch execution based on boolean expressions checked top-to-bottom. Loops (for and while) repeatedly execute an indented block—for iterates over a collection or range, while continues as long as a condition stays True.',
      simple: 'if/elif/else acts like a sorting gate checking rules in order and taking the first True branch. A for loop walks down every order in a list, while a while loop keeps running until a counter or goal turns False.',
      whyItMatters: 'Business rules (High/Medium/Low order labels) and batch row calculations depend on conditions and loops—and understanding loops explains why NumPy/pandas vectorization is faster later.',
      whenUsed: 'Used when tagging categories, counting matching transactions, accumulating totals, and repeating fixed steps.'
    },
    detailedSections: [
      {
        heading: '1. Conditions (if / elif / else) & Indentation',
        explanation: 'Every if, elif, and else line MUST end with a colon (:), and its body lines MUST be indented by 4 spaces. Python evaluates conditions top-to-bottom and runs ONLY the first block that is True, skipping the rest.',
        analogy: 'Like tiered tax slabs or package sizes: once an order matches amount >= 50000 (\'High\'), Python skips checking Medium and Low.',
        keyTerms: [
          { term: 'Colon (:) & Indentation', desc: 'Missing : gives SyntaxError; missing 4-space indent gives IndentationError.' }
        ]
      },
      {
        heading: '2. for Loops, range() & Accumulators',
        explanation: 'A for loop repeats once for each item in a collection (for amount in sales:). Using an accumulator variable (total = 0; total = total + amount) sums all values. range(start, stop) generates numbers from start up to stop - 1 (so range(1, 4) yields 1, 2, 3).',
        analogy: 'Tracing a loop pass-by-pass like a ledger table (Pass 1..5 showing total_before and total_after) is the clearest way to debug totals.'
      },
      {
        heading: '3. while Loops & Infinite-Loop Safety',
        explanation: 'A while loop runs as long as its condition remains True (e.g., while count < 3: count = count + 1). Always update the loop variable inside the block so the condition eventually becomes False; otherwise the loop runs forever.',
        keyTerms: [
          { term: 'for vs while', desc: 'Use for when looping over a list/known count; use while when you stop on a changing condition.' }
        ]
      }
    ],
    definitions: [
      { term: 'Condition', desc: 'A True/False test used by if/elif/else to choose a code path.' },
      { term: 'Indentation', desc: 'The 4 spaces marking which statements belong inside an if, loop, or function.' },
      { term: 'Accumulator', desc: 'A variable initialized before a loop (total = 0) that builds up a running total.' },
      { term: 'range(start, stop)', desc: 'Generates numbers starting at start and stopping before stop.' }
    ],
    syntax: "# Condition\nif amount >= 50000:\n    level = 'High'\nelif amount >= 1000:\n    level = 'Medium'\nelse:\n    level = 'Low'\n\n# for loop with accumulator\ntotal = 0\nfor amount in sales:\n    total = total + amount\n\n# while loop\ncount = 0\nwhile count < 3:\n    count = count + 1",
    syntaxExplanation: 'Always end if/elif/else/for/while headers with : and indent the body by 4 spaces.',
    syntaxBreakdown: [
      { part: 'if ...: / elif ...: / else:', meaning: 'Runs only the first True branch top-to-bottom.' },
      { part: 'for item in collection:', meaning: 'Binds each element of the list to item one pass at a time.' },
      { part: 'range(1, 4)', meaning: 'Generates 1, 2, 3 (4 is excluded).' }
    ],
    examples: [
      {
        title: 'Example 1: Labelling an Order Amount (Slide 40)',
        code: "amount = 1800\nif amount >= 50000:\n    level = 'High'\nelif amount >= 1000:\n    level = 'Medium'\nelse:\n    level = 'Low'\nprint(level)",
        sampleInputNote: 'amount = 1800',
        stepByStep: '1. amount >= 50000 is False. 2. amount >= 1000 is True -> level = Medium. 3. else is skipped. 4. Prints Medium.',
        note: 'Prints Medium.'
      },
      {
        title: 'Example 2: Summing Sales with a for Loop (Slide 45)',
        code: "sales = [57500, 600, 1800, 600, 55300]\ntotal = 0\nfor amount in sales:\n    total = total + amount\nprint(total)",
        sampleInputNote: '5 shop orders',
        stepByStep: 'Accumulator starts at 0 and adds 57500 -> 58100 -> 59900 -> 60500 -> 115800 across 5 passes.',
        note: 'Same total revenue (115800) computed by SQL SUM(amount) in Day 5!'
      }
    ],
    executionExample: "sales = [57500, 600, 1800, 600, 55300]\nlarge_count = 0\nfor x in sales:\n    if x > 1000:\n        large_count = large_count + 1\nprint(large_count)",
    expectedOutputText: "3",
    mistakesComparison: [
      {
        mistake: 'Forgetting the colon or 4-space indentation',
        wrongCode: "amount = 1800\nif amount >= 1000\nprint('Medium')",
        fixedCode: "amount = 1800\nif amount >= 1000:\n    print('Medium')",
        why: 'Missing : raises SyntaxError; unindented body lines raise IndentationError.'
      },
      {
        mistake: 'Infinite while loop (condition never updates)',
        wrongCode: "count = 0\nwhile count < 3:\n    print(count)",
        fixedCode: "count = 0\nwhile count < 3:\n    count = count + 1\n    print(count)",
        why: 'Without count = count + 1 inside the loop, count < 3 stays True forever.'
      }
    ],
    commonMistakes: [
      'Forgetting : after if, elif, else, for, or while.',
      'Inconsistent indentation causing IndentationError.',
      'Expecting range(1, 4) to include 4.'
    ],
    takeaways: [
      'Python checks if/elif/else top-to-bottom and runs only the first True block.',
      'Use an accumulator/counter variable before a for loop to aggregate across items.',
      'Always update the loop state inside while loops.'
    ],
    confusedConcepts: [
      { pair: 'for vs while', difference: 'for runs once per item in a list/range; while keeps repeating until a condition becomes False.' }
    ],
    realWorld: 'Row-by-row order classification, threshold alerts, and custom multi-step ETL counting loops.',
    interviewQuestions: [
      {
        q: 'Why does indentation matter in Python?',
        a: 'Python uses 4-space indentation (not curly braces) to define which lines belong inside an if, loop, or function block. Wrong indentation causes IndentationError.'
      }
    ],
    relatedQuestionIds: ['py36', 'py37', 'py38', 'py39']
  },

  {
    id: 'py-d6-m6',
    module: 'Day 6: Python Basics (Functions & Hands-On)',
    sourceType: 'PPTX Course Material',
    sourceFile: 'Data_Analysis_Day6.pptx',
    slides: 'Slides 48–60',
    title: 'Functions (def, return, Default Params) & summarize() Capstone',
    level: 1,
    levelName: 'Beginner',
    topicTag: 'Functions & Return Values',
    intro: 'Package reusable calculations using def and return, supply optional default parameter values like rate=0.18, and build the Day 6 summarize(values) function combining lists, loops, conditions, and tuple unpacking.',
    objectives: [
      'Define reusable functions with def, parameters, and return.',
      'Distinguish parameters (names in def) from arguments (values passed in call).',
      'Use default parameter values such as def add_gst(price, rate=0.18).',
      'Return multiple values from summarize(values) and unpack them into separate variables.'
    ],
    definition: {
      formal: 'A function is a named, reusable block of code defined with def that accepts inputs (parameters), performs operations, and optionally sends a result back via return (or returns None if return is omitted).',
      simple: 'Think of a function like a vending machine: you feed inputs in (parameters), the machine does its calculation inside, and return hands the answer back so you can reuse the logic anywhere without copying code.',
      whyItMatters: 'Writing helper functions prevents copy-paste bugs and lets you summarize new datasets cleanly with a single function call.',
      whenUsed: 'Used whenever the same calculation (averages, GST, category tagging, dataset summaries) is needed repeatedly.'
    },
    detailedSections: [
      {
        heading: '1. def, Parameters, Arguments & return',
        explanation: 'Start a function with def function_name(param): followed by a 4-space indented body. The names inside () are parameters; the real values you pass when calling it are arguments. The return statement sends the computed value back to the caller—without return, a function returns None.',
        analogy: 'Parameters are the blank slots on a form; arguments are the actual numbers you write in when submitting the form.'
      },
      {
        heading: '2. Default Parameters & Multi-Value Return',
        explanation: 'Write param=default (such as def add_gst(price, rate=0.18):) after normal parameters so callers can omit optional arguments. Functions can also return multiple values separated by commas (return total, average, large_orders) and unpack them on call: total, average, large_orders = summarize(sales).',
        keyTerms: [
          { term: 'Default parameter', desc: 'Fallback value used when caller omits that argument (must follow required params).' },
          { term: 'return vs print()', desc: 'return sends a usable value back to code; print() only writes text to screen.' }
        ]
      }
    ],
    definitions: [
      { term: 'def', desc: 'Keyword that starts a function definition.' },
      { term: 'Parameter vs Argument', desc: 'Parameter = variable name in def; Argument = actual value passed in the call.' },
      { term: 'return', desc: 'Sends result back to caller; omitting return yields None.' },
      { term: 'Unpacking', desc: 'a, b, c = func(...) stores multiple returned values into separate variables.' }
    ],
    syntax: "def calculate_average(values):\n    return sum(values) / len(values)\n\ndef add_gst(price, rate=0.18):\n    return price + price * rate\n\n# Return & unpack multiple values\ndef summarize(values):\n    ...\n    return total, average, large_orders",
    syntaxExplanation: 'Default parameters must come after normal parameters. Callers receive returned values cleanly with assignment.',
    syntaxBreakdown: [
      { part: 'def name(param):', meaning: 'Declares the function header ending with a colon.' },
      { part: 'rate=0.18', meaning: 'Optional parameter defaulting to 0.18 unless overridden.' },
      { part: 'a, b, c = summarize(sales)', meaning: 'Unpacks three returned values into three variables.' }
    ],
    examples: [
      {
        title: 'Example 1: add_gst() with Default Rate (Slide 53)',
        code: "def add_gst(price, rate=0.18):\n    return price + price * rate\n\nprint(add_gst(2500))\nprint(add_gst(2500, 0.12))",
        sampleInputNote: 'price = 2500 with default 18% and custom 12%',
        stepByStep: 'First call uses default 0.18 -> 2950.0. Second call overrides rate with 0.12 -> 2800.0.',
        note: 'Prints 2950.0 and 2800.0.'
      },
      {
        title: 'Example 2: summarize(sales) Capstone (Slide 57)',
        code: "sales = [57500, 600, 1800, 600, 55300]\n\ndef summarize(values):\n    total = sum(values)\n    average = total / len(values)\n    large_orders = 0\n    for amount in values:\n        if amount > 1000:\n            large_orders = large_orders + 1\n    return total, average, large_orders\n\ntotal, average, large_orders = summarize(sales)\nprint('Total:', total)\nprint('Average:', average)\nprint('Orders above 1000:', large_orders)",
        sampleInputNote: 'Day 6 capstone function',
        stepByStep: 'Combines a list, sum(), len(), for loop, if check, multi-value return, and unpacking.',
        note: 'Produces Total: 115800, Average: 23160.0, Orders above 1000: 3.'
      }
    ],
    executionExample: "def calculate_average(values):\n    return sum(values) / len(values)\n\nprint(calculate_average([10, 20, 30]))",
    expectedOutputText: "20.0",
    mistakesComparison: [
      {
        mistake: 'Using print() instead of return inside a calculation function',
        wrongCode: "def double(x):\n    print(x * 2)\nans = double(5)\nprint(ans + 1)  # TypeError!",
        fixedCode: "def double(x):\n    return x * 2\nans = double(5)\nprint(ans + 1)",
        why: 'Without return, ans receives None, and None + 1 raises a TypeError.'
      }
    ],
    commonMistakes: [
      'Forgetting return so the function evaluates to None.',
      'Placing a default parameter before a non-default parameter.',
      'Forgetting indentation inside def.'
    ],
    takeaways: [
      'def defines reusable logic; return sends results back to callers.',
      'Default parameters make functions flexible while keeping calls short.',
      'Functions can return multiple values separated by commas for clean unpacking.'
    ],
    confusedConcepts: [
      { pair: 'print vs return', difference: 'print shows output on screen and gives None; return hands a value back to the calling expression.' }
    ],
    realWorld: 'Packaging KPI formulas (average order value, GST calculation, summary reports) into reusable notebook utilities.',
    interviewQuestions: [
      {
        q: 'What does a Python function return if it has no return statement?',
        a: 'It returns None.'
      }
    ],
    relatedQuestionIds: ['py46', 'py47', 'py48', 'py54']
  },

  // -------------------- LEVEL 2: INTERMEDIATE (DAY 7: NUMPY & PANDAS BASICS) --------------------
  {
    id: 'py-d7-m1',
    module: 'Day 7: NumPy & pandas Basics (NumPy Arrays)',
    sourceType: 'PPTX Course Material',
    sourceFile: 'Data_Analysis_Day7.pptx',
    slides: 'Slides 1–30',
    title: 'NumPy Arrays: Import, Shape, Slicing, Vectorized Math & Boolean Filters',
    level: 2,
    levelName: 'Intermediate',
    topicTag: 'NumPy Arrays, Math & Statistics',
    intro: 'Upgrade from Python loops to fast NumPy arrays: import numpy as np, create 1D and 2D arrays, inspect .shape and .dtype, run vectorized math across every element at once, compute sum/mean/min/max, and filter values with boolean masks.',
    objectives: [
      'Import NumPy using standard alias import numpy as np.',
      'Create 1D/2D arrays with np.array(), np.arange(), np.zeros() and check .shape, .dtype, axis=0/1.',
      'Apply vectorized arithmetic (sales * 1.18) without loops.',
      'Summarize with .sum(), .mean(), .min(), .max() and filter using boolean masks (sales[sales > 1000]).'
    ],
    definition: {
      formal: 'A NumPy array (ndarray) is a homogeneous collection of numeric values stored contiguously so mathematical operations, statistics, and boolean mask filters execute across all elements in one vectorized expression.',
      simple: 'While a Python list needs a for loop to multiply every price by 1.18 (and crashes with TypeError if you write list * 1.18), a NumPy array multiplies every number in a single line.',
      whyItMatters: 'NumPy powers pandas and almost every Python data library. Knowing .shape, axis=0 vs axis=1, vectorized math, and boolean masks makes numeric analysis clean and fast.',
      whenUsed: 'Used whenever performing calculations, taxes, summaries, or condition filtering over numeric columns or arrays.'
    },
    detailedSections: [
      {
        heading: '1. Setup, 1D/2D Arrays, .shape, .dtype & axis',
        explanation: 'Always run import numpy as np first (forgetting raises NameError). np.array([57500, 600, 1800, 600, 55300]) makes a 1D array with shape (5,) and dtype int64. A 2D array np.array([[1, 2, 3], [4, 5, 6]]) has shape (2, 3): 2 rows, 3 columns. sum(axis=0) collapses rows (one sum per column); sum(axis=1) collapses columns (one sum per row). np.arange(1, 6) gives [1, 2, 3, 4, 5]; np.zeros(3) gives [0. 0. 0.].',
        keyTerms: [
          { term: '.shape & .dtype', desc: 'shape is (count,) for 1D or (rows, cols) for 2D; dtype is the element numeric type.' },
          { term: 'axis=0 vs axis=1', desc: 'axis=0 works down rows (column totals); axis=1 works across columns (row totals).' }
        ]
      },
      {
        heading: '2. Indexing, Slicing & Vectorized Arithmetic',
        explanation: 'arr[0], arr[-1], and arr[start:end] (end excluded) work identically to Python lists. Arithmetic operators (+, -, *, /) apply to every element at once without modifying the original array.',
        analogy: 'Vectorized arithmetic is like applying an Excel formula to an entire column in one click instead of editing each cell manually.'
      },
      {
        heading: '3. Statistics & Boolean Mask Filtering',
        explanation: 'Use arr.sum(), arr.mean(), arr.min(), arr.max() for instant summaries (always pair mean with min/max so outliers don\'t mislead you). A condition like sales > 1000 produces a True/False boolean mask; sales[sales > 1000] keeps only True elements, and (sales > 1000).sum() counts matches because True counts as 1.',
        keyTerms: [
          { term: 'Boolean Mask', desc: 'True/False array from sales > 1000 used to filter or count matches.' }
        ]
      }
    ],
    definitions: [
      { term: 'ndarray', desc: 'Homogeneous NumPy numeric array supporting fast vectorized operations.' },
      { term: 'Vectorized operation', desc: 'An expression like sales * 1.18 applied to every element at once with no loop.' },
      { term: 'Boolean mask', desc: 'An array of True and False generated by a condition like sales > 1000.' }
    ],
    syntax: "import numpy as np\nsales = np.array([57500, 600, 1800, 600, 55300])\nprint(sales.shape, sales.dtype)\nprint(sales * 1.18)\nprint(sales.sum(), sales.mean(), sales.min(), sales.max())\nprint(sales[sales > 1000])\nprint((sales > 1000).sum())",
    syntaxExplanation: 'Import NumPy once as np, convert lists via np.array(...), then apply element-wise arithmetic or condition masks directly.',
    syntaxBreakdown: [
      { part: 'arr.sum(axis=0)', meaning: 'Sums down the rows (one total per column in a 2D array).' },
      { part: 'sales * 1.18', meaning: 'Multiplies all array items by 1.18 in one expression.' },
      { part: '(sales > 1000).sum()', meaning: 'Counts how many values exceed 1000 (True=1, False=0).' }
    ],
    examples: [
      {
        title: 'Example 1: 2D Grid & axis=0 vs axis=1 (Slide 16)',
        code: "import numpy as np\ngrid = np.array([[1, 2, 3], [4, 5, 6]])\nprint(grid.shape)\nprint(grid.sum(axis=0))\nprint(grid.sum(axis=1))",
        sampleInputNote: '2x3 integer grid',
        stepByStep: 'shape is (2, 3). axis=0 sums down rows -> [5 7 9]. axis=1 sums across cols -> [6 15].',
        note: 'Remember: axis=0 collapses rows, axis=1 collapses columns.'
      },
      {
        title: 'Example 2: Filtering Sales with Boolean Masks (Slide 30)',
        code: "import numpy as np\nsales = np.array([57500, 600, 1800, 600, 55300])\nprint(sales > 1000)\nprint(sales[sales > 1000])\nprint((sales > 1000).sum())",
        sampleInputNote: '5 order values',
        stepByStep: 'Mask marks 3 True values -> selects [57500, 1800, 55300] -> .sum() counts 3.',
        note: 'Matches the 3 orders above 1000 found on Day 6!'
      }
    ],
    executionExample: "import numpy as np\nprices = np.array([55000, 2500, 60, 120, 1800])\nprint(prices.sum(), prices.mean(), (prices > 1000).sum())",
    expectedOutputText: "59480 11896.0 3",
    mistakesComparison: [
      {
        mistake: 'Multiplying a plain Python list by a float directly',
        wrongCode: "prices = [100, 200]\nprint(prices * 1.18)  # TypeError!",
        fixedCode: "import numpy as np\nprices = np.array([100, 200])\nprint(prices * 1.18)",
        why: 'Plain Python lists cannot multiply by floats; wrap with np.array(...) first.'
      }
    ],
    commonMistakes: [
      'Forgetting import numpy as np (causes NameError: np is not defined).',
      'Trying list * 1.18 on a Python list instead of a NumPy array.',
      'Mixing up axis=0 (column sums) and axis=1 (row sums).'
    ],
    takeaways: [
      'NumPy arrays apply math across all values at once without loops.',
      'Check .shape and .dtype before running statistics (.sum, .mean, .min, .max).',
      'Use boolean masks arr[arr > n] to filter and (arr > n).sum() to count matches.'
    ],
    confusedConcepts: [
      { pair: 'Python List vs NumPy Array', difference: 'Lists support general items and loops; NumPy arrays hold same-type numbers for fast vectorized math.' },
      { pair: 'axis=0 vs axis=1', difference: 'axis=0 collapses rows (gives column sums); axis=1 collapses columns (gives row sums).' }
    ],
    realWorld: 'Applying uniform taxes/discounts across product catalogs and running fast array aggregations.',
    interviewQuestions: [
      {
        q: 'Why is a NumPy array better than a Python list for calculations?',
        a: 'A NumPy array stores homogeneous numeric values and runs vectorized operations across every value at once without writing a for loop.'
      }
    ],
    relatedQuestionIds: ['py55', 'py56', 'py57', 'py58']
  },

  {
    id: 'py-d7-m2',
    module: 'Day 7: NumPy & pandas Basics (DataFrames, Load & Explore)',
    sourceType: 'PPTX Course Material',
    sourceFile: 'Data_Analysis_Day7.pptx',
    slides: 'Slides 31–45',
    title: 'pandas Series & DataFrame, Loading CSV/Excel & Exploring Data',
    level: 2,
    levelName: 'Intermediate',
    topicTag: 'pandas Series, DataFrames & Loading/Exploring',
    intro: 'Work with tables in Python just like SQL tables or Excel sheets: build a DataFrame from a dictionary, inspect single Series columns, load and save CSV/Excel files safely, and run first-look exploration checks.',
    objectives: [
      'Build a DataFrame using pd.DataFrame(dict) and understand Series vs DataFrame and index.',
      'Save tables with df.to_csv(..., index=False) and load data via pd.read_csv() and pd.read_excel().',
      'Run the essential 4-step inspection workflow: head()/tail(), shape/columns, info(), describe().'
    ],
    definition: {
      formal: 'A pandas DataFrame is a 2D labeled tabular structure of rows and columns (like a SQL table), while a Series is a single 1D labeled column extracted from a DataFrame. Exploring inspects structure, data types, missing counts, and summary statistics before analysis.',
      simple: 'A DataFrame is the whole spreadsheet/SQL table; a Series is one column from that table. Just as you inspect PRAGMA or SELECT * LIMIT 5 in SQL, in pandas you immediately call .head(), .shape, .info(), and .describe().',
      whyItMatters: 'Checking info() and describe() right after loading catches missing values, wrong text types, and skewed averages (mean pulled up by huge outliers) before you build reports.',
      whenUsed: 'Used at the beginning of every real dataset analysis right after loading sales.csv or an Excel export.'
    },
    detailedSections: [
      {
        heading: '1. Series & DataFrame Creation',
        explanation: 'In import pandas as pd, passing a dictionary of lists to pd.DataFrame(data) creates a table where each dictionary key is a column name, each list fills that column, and pandas automatically adds row index labels 0, 1, 2... Selecting df[\'amount\'] returns a 1D Series.',
        analogy: 'A DataFrame is a SQL table with row numbers down the left; df[\'amount\'] pulls out a single vertical column strip (Series).'
      },
      {
        heading: '2. Loading & Saving CSV / Excel Files',
        explanation: 'df.to_csv(\'sales.csv\', index=False) writes the table to disk cleanly (always pass index=False so pandas does not write an extra Unnamed: 0 column!). pd.read_csv(\'sales.csv\') loads it back, and pd.read_excel(\'sales.xlsx\') loads Excel files (requires openpyxl).',
        keyTerms: [
          { term: 'index=False', desc: 'Prevents saving row numbers 0, 1, 2... as an extra Unnamed: 0 CSV column.' }
        ]
      },
      {
        heading: '3. First-Look Exploration: head, shape, columns, info, describe',
        explanation: 'Note: df.shape and df.columns are attributes with NO parentheses; df.head(), df.tail(), df.info(), and df.describe() are methods WITH parentheses (). df.describe() shows count, mean, std, min, quartiles (25%, 50% median, 75%), and max—comparing median (1800) vs mean (23160) reveals right-skewed sales data.',
        keyTerms: [
          { term: 'shape / columns', desc: 'df.shape -> (rows, cols); df.columns -> column names list (no brackets ()).' },
          { term: 'info() vs describe()', desc: 'info() checks column types & non-null counts; describe() summarizes numeric distributions.' }
        ]
      }
    ],
    definitions: [
      { term: 'DataFrame', desc: '2D labeled table of rows and columns in pandas.' },
      { term: 'Series', desc: 'A single 1D column of a DataFrame with an index.' },
      { term: 'describe()', desc: 'Summary stats (count, mean, std, min, 25%, 50%, 75%, max) for numeric columns.' }
    ],
    syntax: "import pandas as pd\ndf = pd.DataFrame({'order_id': [1001, 1002], 'amount': [57500, 600]})\ndf.to_csv('my_sales.csv', index=False)\ndf2 = pd.read_csv('sales.csv')\nprint(df2.shape)\nprint(df2.columns)\nprint(df2.head(3))\nprint(df2['amount'].describe())",
    syntaxExplanation: 'Remember: shape and columns have NO parentheses, while head(), tail(), info(), and describe() take parentheses.',
    syntaxBreakdown: [
      { part: 'pd.read_csv(\'sales.csv\')', meaning: 'Loads comma-separated rows into a DataFrame.' },
      { part: 'df.to_csv(file, index=False)', meaning: 'Exports cleanly without an extra Unnamed: 0 column.' },
      { part: 'df.shape', meaning: 'Tuple (rows, columns), e.g. (5, 5).' }
    ],
    examples: [
      {
        title: 'Example 1: Loading sales.csv & Exploring (Slides 39 & 44)',
        code: "import pandas as pd\nsales_df = pd.read_csv('sales.csv')\nprint(sales_df.shape)\nprint(list(sales_df.columns))\nprint(sales_df.head(3))",
        sampleInputNote: 'Preloaded sales.csv (5 orders)',
        stepByStep: 'Loads sales.csv into sales_df, prints (5, 5), lists all 5 columns, and displays the first 3 rows.',
        note: '5 rows x 5 columns matching non-cancelled Day 5 shop_db orders.'
      },
      {
        title: 'Example 2: describe() Reveals Skewed Order Amounts (Slide 45)',
        code: "import pandas as pd\nsales_df = pd.read_csv('sales.csv')\nprint(sales_df['amount'].describe())",
        sampleInputNote: 'amount column of sales.csv',
        stepByStep: 'Computes min=600, 50% median=1800, max=57500, mean=23160.0.',
        note: 'Notice how two large orders (57500 and 55300) pull the mean far above the median (1800).'
      }
    ],
    executionExample: "import pandas as pd\ndf = pd.read_csv('sales.csv')\nprint(df.shape, df['amount'].sum(), df['amount'].mean())",
    expectedOutputText: "(5, 5) 115800 23160.0",
    mistakesComparison: [
      {
        mistake: 'Adding parentheses to df.shape or omitting index=False in to_csv',
        wrongCode: "print(df.shape())\ndf.to_csv('out.csv')",
        fixedCode: "print(df.shape)\ndf.to_csv('out.csv', index=False)",
        why: 'df.shape is a tuple attribute (calling it raises TypeError), and to_csv without index=False writes an extra Unnamed: 0 column.'
      }
    ],
    commonMistakes: [
      'Calling df.shape() or df.columns() with parentheses.',
      'Forgetting index=False when calling to_csv(), creating Unnamed: 0.',
      'Loading files without matching filename/path (FileNotFoundError).'
    ],
    takeaways: [
      'DataFrame = table, Series = single column.',
      'Always save with index=False and immediately check shape, head(), info(), and describe().',
      'Compare median (50%) and mean in describe() to spot skewed data.'
    ],
    confusedConcepts: [
      { pair: 'Series vs DataFrame', difference: 'df[\'amount\'] (single brackets) returns a 1D Series; df[[\'customer\', \'amount\']] (double brackets) returns a 2D DataFrame.' }
    ],
    realWorld: 'Loading CSV/Excel exports from databases and running quick data health checks before building reports.',
    interviewQuestions: [
      {
        q: 'What does index=False do in df.to_csv()?',
        a: 'It stops pandas from writing the numeric row index (0, 1, 2...) as an extra Unnamed: 0 column inside the CSV file.'
      }
    ],
    relatedQuestionIds: ['py65', 'py66', 'py67', 'py68']
  },

  {
    id: 'py-d7-m3',
    module: 'Day 7: NumPy & pandas Basics (Selecting, Filtering & Sorting)',
    sourceType: 'PPTX Course Material',
    sourceFile: 'Data_Analysis_Day7.pptx',
    slides: 'Slides 46–67',
    title: 'Selecting (loc & iloc), Filtering (&, |, ~) & Sorting in pandas',
    level: 2,
    levelName: 'Intermediate',
    topicTag: 'pandas Selecting (loc/iloc), Filtering & Sorting',
    intro: 'Select specific columns and row slices using loc (labels) and iloc (integer positions), filter rows using single or combined boolean conditions (&, |, ~), sort tables with sort_values(), and translate directly between SQL and pandas.',
    objectives: [
      'Select 1 column (Series) vs multiple columns (DataFrame with double brackets [[ ]]).',
      'Master loc[0:2, cols] (end included) vs iloc[0:2] (end excluded).',
      'Filter rows with df[(cond1) & (cond2)] and sort with df.sort_values(col, ascending=False).',
      'Translate SQL SELECT, WHERE, ORDER BY, LIMIT, and COUNT(*) directly into pandas.'
    ],
    definition: {
      formal: 'Selecting extracts specific columns or row subsets (via labels with .loc or integer positions with .iloc). Filtering keeps rows matching boolean column conditions (&, |, ~), and sort_values() orders rows by column values.',
      simple: 'Memory trick from the slides: loc = label (end included); iloc = integer position (end NOT included). Double brackets [[\'a\', \'b\']] pick multiple columns, and & / | with parentheses filter rows just like SQL WHERE AND / OR.',
      whyItMatters: 'Selecting, filtering, and sorting are the pandas equivalents of SELECT, WHERE, ORDER BY, and LIMIT—the core queries of daily data analysis.',
      whenUsed: 'Used whenever isolating target cities, top high-value orders, or translating SQL queries into Python reports.'
    },
    detailedSections: [
      {
        heading: '1. Column Selection & loc vs iloc',
        explanation: 'Single brackets df[\'city\'] return a Series. Multiple columns require a list inside brackets (double brackets): df[[\'customer\', \'amount\']] (single brackets with two names cause a KeyError!). df.loc[0:2, [\'customer\', \'amount\']] selects rows with labels 0, 1, 2 (end included!). df.iloc[0:2] selects integer positions 0 and 1 (end NOT included!).',
        keyTerms: [
          { term: 'Double Brackets [[ ]]', desc: 'Needed whenever selecting a list of 2+ columns into a DataFrame.' },
          { term: 'loc vs iloc', desc: 'loc[0:2] gives 3 rows (0, 1, 2 inclusive); iloc[0:2] gives 2 rows (0, 1 exclusive).' }
        ]
      },
      {
        heading: '2. Filtering (&, |, ~) & Sorting',
        explanation: 'Single filter: df[df[\'amount\'] > 1000]. Combined filters MUST put parentheses around each condition and use &, |, or ~ (NOT Python keywords and / or, which raise ValueError: truth value is ambiguous!). Sort highest-first with df.sort_values(\'amount\', ascending=False). Notice sorted rows preserve their original index unless reset.',
        analogy: 'SQL WHERE city = \'Kanpur\' AND amount > 1000 becomes df[(df[\'city\'] == \'Kanpur\') & (df[\'amount\'] > 1000)] in pandas.'
      }
    ],
    definitions: [
      { term: 'loc', desc: 'Label-based selector; end of a slice IS included.' },
      { term: 'iloc', desc: 'Integer-position selector; end of a slice is NOT included.' },
      { term: '& | ~', desc: 'Element-wise AND, OR, NOT operators for DataFrame boolean conditions (wrap each condition in ()).' },
      { term: 'sort_values()', desc: 'Orders rows by column values; ascending=False puts largest first.' }
    ],
    syntax: "# Columns & loc/iloc\ndf[['customer', 'amount']]\ndf.loc[0:2, ['customer', 'amount']]\ndf.iloc[0:2]\n\n# Combined filter + sort (SQL WHERE + ORDER BY + LIMIT)\nres = df[(df['city'] == 'Kanpur') & (df['amount'] > 1000)]\nprint(res.sort_values('amount', ascending=False)[['customer', 'amount']].head(3))",
    syntaxExplanation: 'Use & for AND, | for OR, ~ for NOT, and always wrap each condition in parentheses ().',
    syntaxBreakdown: [
      { part: "df[['customer', 'amount']]", meaning: 'Double brackets return a DataFrame of two columns.' },
      { part: '(cond1) & (cond2)', meaning: 'Parentheses ensure comparisons run before bitwise &.' },
      { part: "sort_values('amount', ascending=False)", meaning: 'Equivalent to SQL ORDER BY amount DESC.' }
    ],
    examples: [
      {
        title: 'Example 1: loc[0:2] vs iloc[0:2] (Slide 50)',
        code: "import pandas as pd\ndf = pd.read_csv('sales.csv')\nprint(df.loc[0:2, ['customer', 'amount']])\nprint('---')\nprint(df.iloc[0:2, [1, 3]])",
        sampleInputNote: 'sales.csv',
        stepByStep: 'loc[0:2] returns rows 0, 1, 2 (3 rows). iloc[0:2] returns rows 0, 1 (2 rows).',
        note: 'Same numbers 0:2, different row count because loc is label-inclusive and iloc is position-exclusive.'
      },
      {
        title: 'Example 2: Same Query in SQL and pandas (Slide 60)',
        code: "import pandas as pd\ndf = pd.read_csv('sales.csv')\nresult = df[df['amount'] > 1000]\nresult = result.sort_values('amount', ascending=False)\nprint(result[['customer', 'amount']].head(3))",
        sampleInputNote: 'SQL WHERE amount > 1000 ORDER BY amount DESC LIMIT 3',
        stepByStep: 'Filters amount > 1000 (orders 1001, 1003, 1006), sorts descending (57500, 55300, 1800), selects 2 columns, and shows top 3.',
        note: 'Exact translation of SQL Day 2/5 filtering & sorting!'
      }
    ],
    executionExample: "import pandas as pd\ndf = pd.read_csv('sales.csv')\nprint(df[(df['city'] == 'Kanpur') & (df['amount'] > 1000)][['order_id', 'amount']])",
    expectedOutputText: "   order_id  amount\n0      1001   57500\n2      1003    1800",
    mistakesComparison: [
      {
        mistake: 'Using and/or or omitting parentheses in DataFrame filters',
        wrongCode: "df[df['city'] == 'Kanpur' and df['amount'] > 1000]",
        fixedCode: "df[(df['city'] == 'Kanpur') & (df['amount'] > 1000)]",
        why: 'and/or cannot compare Series of booleans (ValueError), and & without () binds in the wrong operator order.'
      },
      {
        mistake: 'Using single brackets for two columns',
        wrongCode: "df['customer', 'amount']",
        fixedCode: "df[['customer', 'amount']]",
        why: 'Single brackets look for one literal column tuple name and raise KeyError.'
      }
    ],
    commonMistakes: [
      'Confusing loc (end included) with iloc (end not included).',
      'Using Python keywords and/or instead of & / |.',
      'Forgetting parentheses around each condition in & / | filters.'
    ],
    takeaways: [
      'loc selects by label (end included); iloc selects by integer position (end excluded).',
      'Multiple columns require double brackets: df[[\'col1\', \'col2\']].',
      'Combine DataFrame filters using (cond1) & (cond2) or (cond1) | (cond2).'
    ],
    confusedConcepts: [
      { pair: 'loc vs iloc', difference: 'df.loc[0:2] includes label 2 (3 rows); df.iloc[0:2] stops before position 2 (2 rows).' }
    ],
    realWorld: 'Translating executive SQL report specs directly into pandas DataFrames for notebooks and dashboards.',
    interviewQuestions: [
      {
        q: 'Why do we use & with brackets instead of the keyword and when filtering a pandas DataFrame?',
        a: 'Python\'s and only handles a single True/False boolean and raises ValueError on a Series column. pandas requires bitwise & / | with parentheses around each comparison.'
      }
    ],
    relatedQuestionIds: ['py74', 'py75', 'py76', 'py82']
  },

  // -------------------- LEVEL 3: ADVANCED (DAY 8: CLEANING, GROUPBY, MERGE, CHARTS) --------------------
  {
    id: 'py-d8-m1',
    module: 'Day 8: Data Analysis & Cleaning (Clean, Dates & Columns)',
    sourceType: 'PPTX Course Material',
    sourceFile: 'Data_Analysis_Day8.pptx',
    slides: 'Slides 1–33',
    title: 'Data Cleaning: Missing Values, Duplicates, .str, Dates & New Columns',
    level: 3,
    levelName: 'Advanced',
    topicTag: 'Data Cleaning, Dates & New Columns',
    intro: 'Clean messy real-world datasets step by step: count and fix missing values (NaN/None) and duplicates, normalize text with the .str accessor, convert string dates and floats to datetime64/int, and derive new columns using .dt and np.where().',
    objectives: [
      'Detect problems with df.isnull().sum() and df.duplicated().sum().',
      'Remove duplicates (drop_duplicates()) and handle missing values thoughtfully (dropna(subset=...) vs fillna()).',
      'Clean text columns with .str.strip().str.title() and verify with .unique().',
      'Parse dates with pd.to_datetime(..., format=...), convert types with .astype(int), reset_index(drop=True), and build new columns with .dt and np.where().'
    ],
    definition: {
      formal: 'Data cleaning prepares raw records for accurate aggregation by removing duplicates, handling NaN (missing/NULL) values, trimming/normalizing text via .str, converting dtypes (pd.to_datetime, .astype), and computing derived columns.',
      simple: 'If \'Kanpur\' and \'kanpur \' sit in the same column, groupby counts them as two different cities! Cleaning fixes spaces, casing, duplicates, missing amounts, and text dates BEFORE you summarize or chart.',
      whyItMatters: 'Dirty data causes wrong revenue totals, failed date sorting, and silent KeyErrors/NaNs in merges. Never fill missing values blindly—decide column by column.',
      whenUsed: 'Always Steps 1–5 of an analysis pipeline right after loading raw CSV or Excel data.'
    },
    detailedSections: [
      {
        heading: '1. Missing Values & Duplicates (isnull, fillna, dropna, drop_duplicates)',
        explanation: 'pandas represents SQL NULL as NaN/None. Count per column with df.isnull().sum() and duplicates with df.duplicated().sum(). Remove exact duplicate rows (keeping the first copy) via df.drop_duplicates(). Choose missing-value strategy per column: fill non-essential text (df[\'city\'] = df[\'city\'].fillna(\'Unknown\')) and drop rows missing critical numbers (df.dropna(subset=[\'amount\'])).',
        keyTerms: [
          { term: 'dropna(subset=[...])', desc: 'Drops rows only where the listed essential columns are NaN (safer than bare dropna()).' },
          { term: 'NaN vs SQL NULL', desc: 'Missing cell in pandas equivalent to SQL NULL.' }
        ]
      },
      {
        heading: '2. Cleaning Text with .str, Fixing Types & Dates',
        explanation: 'Always use .str before string methods on a column: df[\'customer\'] = df[\'customer\'].str.strip().str.title() (forgetting .str gives AttributeError). Convert text dates like \'10-05-2024\' using pd.to_datetime(df[\'order_date\'], format=\'%d-%m-%Y\')—the same %d/%m/%Y codes as SQL STR_TO_DATE! Drop/fill missing amounts BEFORE calling .astype(int), then call df.reset_index(drop=True) to renumber rows cleanly 0..N-1.',
        keyTerms: [
          { term: '.str accessor', desc: 'Applies .strip(), .lower(), .upper(), .title() across an entire column.' },
          { term: 'pd.to_datetime & reset_index(drop=True)', desc: 'Parses text to real datetime64 and resets messy row labels after drops.' }
        ]
      },
      {
        heading: '3. Derived Columns, .dt & np.where()',
        explanation: 'Assign calculated columns directly (df[\'amount_with_gst\'] = df[\'amount\'] * 1.18). Extract date labels via .dt (df[\'order_month\'] = df[\'order_date\'].dt.strftime(\'%Y-%m\')). Create conditional columns in one line with np.where(df[\'amount\'] > 1000, \'Large\', \'Small\').',
        analogy: 'np.where(cond, \'Large\', \'Small\') is the vectorized equivalent of SQL CASE WHEN amount > 1000 THEN \'Large\' ELSE \'Small\' END.'
      }
    ],
    definitions: [
      { term: 'isnull().sum()', desc: 'Counts missing (NaN) values in every column.' },
      { term: 'drop_duplicates()', desc: 'Removes duplicate rows while keeping the first occurrence.' },
      { term: '.str accessor', desc: 'Runs string cleaning methods across a whole Series column.' },
      { term: 'np.where(cond, a, b)', desc: 'Vectorized if/else creating column values from a condition.' }
    ],
    syntax: "df = raw.drop_duplicates()\ndf['city'] = df['city'].fillna('Unknown')\ndf = df.dropna(subset=['amount'])\ndf['customer'] = df['customer'].str.strip().str.title()\ndf['city'] = df['city'].str.strip().str.title()\ndf['order_date'] = pd.to_datetime(df['order_date'], format='%d-%m-%Y')\ndf['amount'] = df['amount'].astype(int)\ndf = df.reset_index(drop=True)\ndf['order_month'] = df['order_date'].dt.strftime('%Y-%m')\ndf['size'] = np.where(df['amount'] > 1000, 'Large', 'Small')",
    syntaxExplanation: 'Order matters: clean duplicates & NaNs before converting types with .astype(int), and fix text/dates before creating derived columns or grouping.',
    syntaxBreakdown: [
      { part: "df.dropna(subset=['amount'])", meaning: 'Drops test rows missing amount while keeping rows missing only city.' },
      { part: "pd.to_datetime(..., format='%d-%m-%Y')", meaning: 'Converts DD-MM-YYYY text into sortable datetime64.' },
      { part: "np.where(cond, 'Large', 'Small')", meaning: 'Evaluates every row at once without a loop.' }
    ],
    examples: [
      {
        title: 'Example 1: Full Raw Sales Cleaning Pipeline (Slide 58)',
        code: "import numpy as np\nimport pandas as pd\nraw = pd.read_csv('raw_sales.csv')\ndf = raw.drop_duplicates().copy()\ndf['city'] = df['city'].fillna('Unknown')\ndf = df.dropna(subset=['amount']).copy()\ndf['customer'] = df['customer'].str.strip().str.title()\ndf['city'] = df['city'].str.strip().str.title()\ndf['order_date'] = pd.to_datetime(df['order_date'], format='%d-%m-%Y')\ndf['amount'] = df['amount'].astype(int)\ndf = df.reset_index(drop=True)\ndf['order_month'] = df['order_date'].dt.strftime('%Y-%m')\ndf['size'] = np.where(df['amount'] > 1000, 'Large', 'Small')\nprint(df[['order_id', 'customer', 'city', 'order_month', 'size']])",
        sampleInputNote: 'raw_sales.csv (7 messy rows -> 5 clean rows)',
        stepByStep: 'Removes duplicate 1003, fills missing city on 1005 with Unknown, drops 1007 missing amount, normalizes names/cities, converts dates & int, adds order_month and size.',
        note: 'Reduces 7 messy rows cleanly down to 5 reliable rows.'
      }
    ],
    executionExample: "import pandas as pd\nraw = pd.read_csv('raw_sales.csv')\nprint('Missing:\\n' + str(raw.isnull().sum()))\nprint('Duplicates:', raw.duplicated().sum())",
    expectedOutputText: "Missing:\norder_id      0\ncustomer      0\ncity          1\namount        1\norder_date    0\ndtype: int64\nDuplicates: 1",
    mistakesComparison: [
      {
        mistake: 'Calling .astype(int) before dropping missing NaN rows',
        wrongCode: "df['amount'] = raw['amount'].astype(int)",
        fixedCode: "df = raw.dropna(subset=['amount']).copy()\ndf['amount'] = df['amount'].astype(int)",
        why: 'NaN cannot be converted to an integer in NumPy/pandas and raises ValueError/IntCastingNaNError.'
      },
      {
        mistake: 'Calling df[\'col\'].strip() without .str',
        wrongCode: "df['city'].strip()",
        fixedCode: "df['city'].str.strip()",
        why: 'A pandas Series has no direct .strip() method—always access string methods through .str.'
      }
    ],
    commonMistakes: [
      'Calling .astype(int) while NaNs still exist in the column.',
      'Forgetting .str before strip()/title()/lower()/upper().',
      'Using the wrong format string in pd.to_datetime (e.g. %m-%d-%Y on DD-MM-YYYY).'
    ],
    takeaways: [
      'Check isnull().sum() and duplicated().sum() on every messy table first.',
      'Decide fillna vs dropna(subset=...) thoughtfully per column—never fill blindly.',
      'Clean strings (.str) and missing values BEFORE .astype() or merging.'
    ],
    confusedConcepts: [
      { pair: 'fillna vs dropna', difference: 'fillna replaces NaNs (for non-essential text like city -> Unknown); dropna removes rows missing critical values like amount.' }
    ],
    realWorld: 'Standardizing messy CRM/ERP exports so downstream revenue sums and monthly cohorts are accurate.',
    interviewQuestions: [
      {
        q: 'Why must you clean NaN values before calling df[\'amount\'].astype(int)?',
        a: 'Standard int64 cannot store NaN, so calling .astype(int) while NaNs remain raises a ValueError. Use dropna(subset=[\'amount\']) or fillna() first.'
      }
    ],
    relatedQuestionIds: ['py83', 'py84', 'py85', 'py86']
  },

  {
    id: 'py-d8-m2',
    module: 'Day 8: Data Analysis & Cleaning (groupby, merge & Charts)',
    sourceType: 'PPTX Course Material',
    sourceFile: 'Data_Analysis_Day8.pptx',
    slides: 'Slides 34–76',
    title: 'Grouping (groupby), Merging Tables (merge), Matplotlib Charts & Saving',
    level: 3,
    levelName: 'Advanced',
    topicTag: 'groupby, merge & Matplotlib Charts',
    intro: 'Summarize clean data by group using groupby/agg (the pandas SQL GROUP BY), combine two DataFrames cleanly with merge (the pandas SQL JOIN), plot clear line and bar charts with Matplotlib, and export final outputs with to_csv().',
    objectives: [
      'Aggregate columns with df.groupby(col)[target].sum() and named multi-metrics .agg(name=(col, fn)).',
      'Combine DataFrames with merge(..., on=..., how=\'left\'|\'inner\'|\'right\'|\'outer\') and replicate SQL LEFT JOIN ... IS NULL.',
      'Draw labeled line charts (change over time) and bar charts (comparing categories) with Matplotlib and save before plt.show().',
      'Execute the complete 7-step Day 8 data-cleaning-to-insight pipeline.'
    ],
    definition: {
      formal: 'groupby() splits a DataFrame into groups and computes aggregate statistics per group. merge() joins two DataFrames on a shared key column (inner, left, right, outer). Matplotlib (plt.plot / plt.bar) visualizes trends and category comparisons.',
      simple: 'groupby is Python\'s version of SQL GROUP BY; merge is Python\'s SQL JOIN; and Matplotlib turns those grouped numbers into crisp line and bar charts with a title and axis labels.',
      whyItMatters: 'Numbers in tables are easier to compare and present when summarized per month or customer and turned into clearly labeled charts.',
      whenUsed: 'Final analysis, reporting, and visualization stages of every data project.'
    },
    detailedSections: [
      {
        heading: '1. groupby() & .agg() — The pandas GROUP BY',
        explanation: 'Single aggregation: df.groupby(\'city\')[\'amount\'].sum(). Multiple aggregations: df.groupby(\'customer\')[\'amount\'].agg([\'count\', \'sum\']). Named aggregations create clean output column names: df.groupby(\'order_month\').agg(total_orders=(\'order_id\', \'count\'), revenue=(\'amount\', \'sum\')).',
        analogy: 'Split rows into buckets (by city or month), apply sum/count to each bucket, and combine the totals into one summary table.'
      },
      {
        heading: '2. Merging Tables (pd.merge) — The pandas JOIN',
        explanation: 'Use left_df.merge(right_df, on=\'customer\', how=\'left\') where how can be \'inner\' (INNER JOIN), \'left\' (LEFT JOIN), \'right\' (RIGHT JOIN), or \'outer\' (FULL JOIN). To find customers with zero orders (SQL Day 4 LEFT JOIN ... WHERE order_id IS NULL), merge from customers onto df with how=\'left\' and check all_customers[\'order_id\'].isnull()! Always clean keys before merging.',
        keyTerms: [
          { term: 'how=\'left\' / \'inner\'', desc: 'left keeps every row of the left table; inner keeps only matching keys.' },
          { term: 'Clean keys first', desc: 'Trailing spaces or lowercase mismatches cause rows to miss matches (NaN).' }
        ]
      },
      {
        heading: '3. Line vs Bar Charts with Matplotlib & Saving Results',
        explanation: 'Choose line charts (plt.plot(x, y, marker=\'o\')) to show change over time (e.g., monthly revenue from 2024-05 to 2024-06) and bar charts (plt.bar(x, y)) to compare categories (revenue by customer). Every chart MUST have plt.title(), plt.xlabel(), and plt.ylabel(), plus plt.tight_layout(). Important: always call plt.savefig(\'chart.png\') BEFORE plt.show() (calling savefig after show produces a blank image!). Finish by saving clean results with to_csv(\'clean_sales.csv\', index=False).',
        keyTerms: [
          { term: 'plt.savefig before plt.show', desc: 'show() clears the active figure buffer, so savefig() must run first.' },
          { term: 'Monthly index in to_csv', desc: 'For grouped tables where the month is the meaningful index, monthly.to_csv(\'monthly_revenue.csv\') keeps it.' }
        ]
      }
    ],
    definitions: [
      { term: 'groupby()', desc: 'Splits rows into groups and summarizes each group (pandas GROUP BY).' },
      { term: 'merge()', desc: 'Joins two DataFrames on a shared key column (pandas JOIN).' },
      { term: 'plt.plot / plt.bar', desc: 'Matplotlib functions for line charts (time trends) and bar charts (category comparison).' }
    ],
    syntax: "import matplotlib.pyplot as plt\n\n# 1. Named groupby\nmonthly = df.groupby('order_month').agg(\n    total_orders=('order_id', 'count'),\n    revenue=('amount', 'sum')\n)\n\n# 2. Left merge\nmerged = df.merge(customers, on='customer', how='left')\n\n# 3. Chart + save before show\nplt.figure(figsize=(6, 4))\nplt.plot(monthly.index, monthly['revenue'], marker='o')\nplt.title('Monthly Revenue')\nplt.xlabel('Month')\nplt.ylabel('Revenue')\nplt.tight_layout()\nplt.savefig('monthly_revenue.png')\nplt.show()",
    syntaxExplanation: 'Clean keys before merge; give every chart a title and both axis labels; call savefig() before show().',
    syntaxBreakdown: [
      { part: ".agg(revenue=('amount', 'sum'))", meaning: 'Creates a cleanly named revenue column from amount sums.' },
      { part: "merge(customers, on='customer', how='left')", meaning: 'Keeps all orders and attaches matching customer email.' },
      { part: 'plt.savefig(...) before plt.show()', meaning: 'Saves the chart image before show() clears it.' }
    ],
    examples: [
      {
        title: 'Example 1: Monthly Revenue Report & Line Chart (Slides 39 & 48)',
        code: "import pandas as pd\nimport matplotlib.pyplot as plt\ndf = pd.read_csv('sales.csv')\ndf['order_month'] = df['order_date'].str.slice(0, 7)\nmonthly = df.groupby('order_month').agg(total_orders=('order_id', 'count'), revenue=('amount', 'sum'))\nprint(monthly)\nplt.figure(figsize=(6, 3.5))\nplt.plot(monthly.index, monthly['revenue'], marker='o')\nplt.title('Monthly Revenue')\nplt.xlabel('Month')\nplt.ylabel('Revenue')\nplt.tight_layout()\nplt.show()",
        sampleInputNote: 'sales.csv grouped by month',
        stepByStep: '1. Extracts YYYY-MM month. 2. Computes 2024-05 (3 orders, 59900) and 2024-06 (2 orders, 55900). 3. Plots a line chart showing the monthly drop.',
        note: 'Executes live inside the sandbox and displays the rendered Matplotlib PNG chart right below!'
      },
      {
        title: 'Example 2: Customers with No Orders via LEFT Merge (Slide 44)',
        code: "import pandas as pd\ndf = pd.read_csv('sales.csv')\ncustomers = pd.read_csv('customers.csv')\nall_customers = customers.merge(df, on='customer', how='left')\nno_orders = all_customers[all_customers['order_id'].isnull()]['customer']\nprint(list(no_orders))",
        sampleInputNote: 'customers.csv + sales.csv',
        stepByStep: 'LEFT merges from customers onto orders; Priya Nair has no orders so order_id is NaN -> prints [\'Priya Nair\'].',
        note: 'Exact pandas twin of Day 4 SQL LEFT JOIN ... WHERE order_id IS NULL!'
      }
    ],
    executionExample: "import pandas as pd\ndf = pd.read_csv('sales.csv')\nprint(df.groupby('city')['amount'].sum())",
    expectedOutputText: "city\nKanpur     59900\nLucknow    55900\nName: amount, dtype: int64",
    mistakesComparison: [
      {
        mistake: 'Calling plt.savefig() after plt.show() or merging uncleaned keys',
        wrongCode: "plt.show()\nplt.savefig('chart.png')  # saves blank!",
        fixedCode: "plt.savefig('chart.png')\nplt.show()",
        why: 'plt.show() resets/closes the figure, so calling savefig() afterward writes a blank white PNG.'
      }
    ],
    commonMistakes: [
      'Calling plt.savefig() after plt.show().',
      'Publishing a chart missing plt.title(), plt.xlabel(), or plt.ylabel().',
      'Merging on messy keys that have trailing spaces or mixed casing.'
    ],
    takeaways: [
      'groupby() is SQL GROUP BY; merge() is SQL JOIN.',
      'Use a line chart for change over time and a bar chart to compare categories.',
      'Always follow the 7-step cleaning order: duplicates -> missing -> text -> types/dates -> new columns -> groupby/merge -> chart & save.'
    ],
    confusedConcepts: [
      { pair: 'Line Chart vs Bar Chart', difference: 'Use plt.plot (line) for time trends like monthly revenue; use plt.bar (bar) to compare distinct categories like revenue per customer.' }
    ],
    realWorld: 'Delivering executive monthly revenue charts and customer attribution reports from cleaned data.',
    interviewQuestions: [
      {
        q: 'Which chart type fits monthly revenue over time vs revenue by customer, and why must savefig() precede show()?',
        a: 'A line chart shows change over time (monthly revenue) while a bar chart compares categories (revenue by customer). Call plt.savefig() before plt.show() because show() clears the active figure.'
      }
    ],
    relatedQuestionIds: ['py92', 'py93', 'py94', 'py100']
  }
];

// ==================== PYTHON HANDS-ON CHALLENGES (DAY 6–8 CAPSTONES) ====================
const PYTHON_CHALLENGES = [
  {
    id: 'py-ch-d6',
    title: 'Day 6 Capstone: Sales Summary Function',
    domain: 'Python Basics (Day 6)',
    difficulty: 'Beginner',
    background: 'Day 6 Slide 55–59: Build the summarize(values) function that computes total revenue, average order value, and count of orders above 1000 for sales = [57500, 600, 1800, 600, 55300].',
    tasks: [
      {
        id: 't1',
        title: 'Write & Unpack summarize(sales)',
        prompt: 'Define summarize(values) returning (total, average, large_orders) and print Total, Average, and Orders above 1000.',
        solutionCode: "sales = [57500, 600, 1800, 600, 55300]\n\ndef summarize(values):\n    total = sum(values)\n    average = total / len(values)\n    large_orders = 0\n    for amount in values:\n        if amount > 1000:\n            large_orders = large_orders + 1\n    return total, average, large_orders\n\ntotal, average, large_orders = summarize(sales)\nprint('Total:', total)\nprint('Average:', average)\nprint('Orders above 1000:', large_orders)",
        testCode: "check('summarize callable', callable(locals().get('summarize')), 'Define summarize(values)')\nt, a, l = summarize([10, 20, 30])\ncheck('small test [10,20,30]', t == 60 and abs(a - 20.0) < 1e-6 and l == 0, f'Got {(t,a,l)}')\nt2, a2, l2 = summarize([57500, 600, 1800, 600, 55300])\ncheck('sales test', t2 == 115800 and abs(a2 - 23160.0) < 1e-6 and l2 == 3, f'Got {(t2,a2,l2)}')"
      }
    ]
  },
  {
    id: 'py-ch-d7',
    title: 'Day 7 Capstone: MySQL Export (sales.csv) Analysis',
    domain: 'NumPy & pandas Basics (Day 7)',
    difficulty: 'Intermediate',
    background: 'Day 7 Slide 62–66: Load sales.csv with pandas and answer the key shop_db sales questions.',
    tasks: [
      {
        id: 't1',
        title: 'Load sales.csv & Answer 4 Sales Questions',
        prompt: 'Load sales.csv into sales_df and compute total_rev = sales_df[\'amount\'].sum(), avg_rev = sales_df[\'amount\'].mean(), kanpur_cnt = len(sales_df[sales_df[\'city\'] == \'Kanpur\']), and top_id = sales_df.sort_values(\'amount\', ascending=False).iloc[0][\'order_id\']. Print all four.',
        solutionCode: "import pandas as pd\nsales_df = pd.read_csv('sales.csv')\ntotal_rev = sales_df['amount'].sum()\navg_rev = sales_df['amount'].mean()\nkanpur_cnt = len(sales_df[sales_df['city'] == 'Kanpur'])\ntop_id = int(sales_df.sort_values('amount', ascending=False).iloc[0]['order_id'])\nprint(total_rev, avg_rev, kanpur_cnt, top_id)",
        testCode: "check('total_rev == 115800', int(locals().get('total_rev', 0)) == 115800, 'Expected 115800')\ncheck('avg_rev == 23160.0', abs(float(locals().get('avg_rev', 0)) - 23160.0) < 1e-6, 'Expected 23160.0')\ncheck('kanpur_cnt == 3', int(locals().get('kanpur_cnt', 0)) == 3, 'Expected 3 Kanpur orders')\ncheck('top_id == 1001', int(locals().get('top_id', 0)) == 1001, 'Largest order is 1001')"
      }
    ]
  },
  {
    id: 'py-ch-d8',
    title: 'Day 8 Capstone: Clean Raw Sales, Group & Chart',
    domain: 'Data Cleaning & Matplotlib (Day 8)',
    difficulty: 'Advanced',
    background: 'Day 8 Slide 56–60: Run the 7-step cleaning pipeline on raw_sales.csv, summarize monthly revenue, merge customer emails, plot Monthly Revenue, and save clean_sales.csv.',
    tasks: [
      {
        id: 't1',
        title: 'Clean raw_sales.csv, Summarize Monthly Revenue & Chart',
        prompt: 'Clean raw_sales.csv into df (drop duplicates, fill missing city with Unknown, drop missing amount, strip+title customer & city, parse order_date with %d-%m-%Y, cast amount to int, reset_index(drop=True), add order_month), build monthly revenue, save clean_sales.csv with index=False, and draw a labeled Matplotlib line chart.',
        solutionCode: "import pandas as pd\nimport matplotlib.pyplot as plt\n\nraw = pd.read_csv('raw_sales.csv')\ndf = raw.drop_duplicates().copy()\ndf['city'] = df['city'].fillna('Unknown')\ndf = df.dropna(subset=['amount']).copy()\ndf['customer'] = df['customer'].str.strip().str.title()\ndf['city'] = df['city'].str.strip().str.title()\ndf['order_date'] = pd.to_datetime(df['order_date'], format='%d-%m-%Y')\ndf['amount'] = df['amount'].astype(int)\ndf = df.reset_index(drop=True)\ndf['order_month'] = df['order_date'].dt.strftime('%Y-%m')\nmonthly = df.groupby('order_month').agg(total_orders=('order_id', 'count'), revenue=('amount', 'sum'))\nprint(monthly)\ndf.to_csv('clean_sales.csv', index=False)\nplt.figure(figsize=(6, 3.5))\nplt.plot(monthly.index, monthly['revenue'], marker='o')\nplt.title('Monthly Revenue')\nplt.xlabel('Month')\nplt.ylabel('Revenue')\nplt.tight_layout()\nplt.show()",
        testCode: "import os\ncheck('df has 5 clean rows', len(locals().get('df', [])) == 5, 'Should have 5 clean rows')\ncheck('monthly 2024-05 == 59900', int(monthly.loc['2024-05', 'revenue']) == 59900, 'May revenue = 59900')\ncheck('monthly 2024-06 == 55900', int(monthly.loc['2024-06', 'revenue']) == 55900, 'June revenue = 55900')\ncheck('clean_sales.csv saved', os.path.exists('clean_sales.csv'), 'Save clean_sales.csv with index=False')"
      }
    ]
  }
];

// ==================== PYTHON INTERVIEW & QUICK CHECK FAQ (FROM DAY 6–8 PPTs) ====================
const PYTHON_INTERVIEW_FAQ = [
  {
    level: 'Beginner',
    q: 'What is the difference between a Python list [ ] and a tuple ( )?',
    a: 'A list uses square brackets [] and can be changed after creation (.append(), .remove(), item assignment). A tuple uses round brackets () and cannot be changed once created — trying tuple[0] = ... raises TypeError.',
    code: "prices = [55000, 2500]\nprices.append(60)\ncoords = (26.45, 80.33)\nprint(prices, coords[0])"
  },
  {
    level: 'Beginner',
    q: 'What is a dictionary used for in Python?',
    a: 'Storing key-value pairs inside curly brackets {}, so each value can be looked up, updated, or added by its key name instead of numeric position.',
    code: "product = {'id': 101, 'name': 'Laptop', 'price': 55000}\nproduct['price'] = 52000\nprint(product['name'], product['price'])"
  },
  {
    level: 'Beginner',
    q: 'Why does indentation matter in Python, and what does return do?',
    a: 'Python uses 4-space indentation to mark which lines belong inside an if, loop, or def block (missing indentation gives IndentationError). return sends a computed result back to the caller; without it, a function returns None.',
    code: "def add_gst(price, rate=0.18):\n    return price + price * rate\nprint(add_gst(2500))"
  },
  {
    level: 'Intermediate',
    q: 'Why is a NumPy array better than a Python list for calculations?',
    a: 'A NumPy array stores numbers of the same type and applies arithmetic or filters across every value at once (vectorized operation) without writing a loop — whereas list * 1.18 raises TypeError.',
    code: "import numpy as np\nsales = np.array([57500, 600, 1800, 600, 55300])\nprint(sales[sales > 1000], (sales > 1000).sum())"
  },
  {
    level: 'Intermediate',
    q: 'What is the difference between a pandas Series and a DataFrame, and between loc and iloc?',
    a: 'A Series is a single column with an index; a DataFrame is a full table of columns. For selection, loc uses label names and INCLUDES the slice end (df.loc[0:2] -> 3 rows), whereas iloc uses integer positions and EXCLUDES the slice end (df.iloc[0:2] -> 2 rows).',
    code: "import pandas as pd\ndf = pd.read_csv('sales.csv')\nprint(df.loc[0:1, ['customer', 'amount']])"
  },
  {
    level: 'Intermediate',
    q: 'Why must DataFrame filters use & and brackets instead of Python\'s and keyword?',
    a: 'Python\'s and only tests a single True/False boolean and fails with ValueError on multi-row Series columns. Use bitwise & / | with parentheses around each condition: df[(cond1) & (cond2)].',
    code: "import pandas as pd\ndf = pd.read_csv('sales.csv')\nprint(df[(df['city'] == 'Kanpur') & (df['amount'] > 1000)])"
  },
  {
    level: 'Advanced',
    q: 'When should you use dropna(subset=...) vs fillna(), and what is the pandas twin of SQL NULL?',
    a: 'NaN (or None) is the pandas version of SQL NULL (checked with isnull().sum()). Use dropna(subset=[\'amount\']) when a row is useless without that essential number, and use fillna(\'Unknown\') when the field is non-essential like city.',
    code: "import pandas as pd\nraw = pd.read_csv('raw_sales.csv')\nprint(raw.isnull().sum())"
  },
  {
    level: 'Advanced',
    q: 'Why do we convert text dates with pd.to_datetime() and how do groupby and merge match SQL?',
    a: 'Dates stored as text (object) cannot sort chronologically or extract .dt.month/.dt.strftime(\'%Y-%m\'). In pandas, groupby() is SQL GROUP BY, and merge(how=\'left\') is SQL LEFT JOIN.',
    code: "import pandas as pd\ndf = pd.read_csv('sales.csv')\nprint(df.groupby('city')['amount'].sum())"
  },
  {
    level: 'Advanced',
    q: 'Which chart type fits monthly revenue vs revenue by customer, and why call plt.savefig() before plt.show()?',
    a: 'Use a line chart (plt.plot) for change over time (monthly revenue) and a bar chart (plt.bar) to compare categories (revenue by customer). Always call plt.savefig() before plt.show() because show() clears the active figure.',
    code: "import matplotlib.pyplot as plt\nplt.bar(['Asha', 'Rahul'], [59300, 55900])\nplt.title('Revenue by Customer')\nplt.xlabel('Customer')\nplt.ylabel('Revenue')\nplt.show()"
  }
];
