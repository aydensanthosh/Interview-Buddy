
const resume = `1. RESUME OF A DATA ANALYST

ALEXANDER MATHEW
Data Analyst | Business Intelligence | Data Visualization

Mumbai, India
Email: alexander.mathew@email.com
Phone: +91 98765 43210
LinkedIn: linkedin.com/in/alexandermathew
GitHub: github.com/alexandermathew

PROFESSIONAL SUMMARY:
Detail-oriented Data Analyst with 2 years of experience in collecting, cleaning, analyzing, and interpreting complex datasets to support business decision-making. Proficient in Python, SQL, Microsoft Excel, Power BI, and Tableau. Experienced in developing interactive dashboards, identifying business trends, and translating raw data into actionable insights. Strong analytical and problem-solving abilities with a focus on improving operational efficiency and business performance.

TECHNICAL SKILLS:
- Programming: Python (Pandas, NumPy, Matplotlib, Seaborn)
- Database: SQL, MySQL, PostgreSQL
- Visualization: Power BI, Tableau, Excel
- Data Analysis: Data Cleaning, EDA, Statistical Analysis, Data Modeling
- Other: Git, Jupyter Notebook, Advanced Excel

PROFESSIONAL EXPERIENCE:
Junior Data Analyst | ABC Technologies Pvt. Ltd.
January 2025 - Present

- Analyzed business datasets to identify trends and performance indicators.
- Developed Power BI dashboards to monitor sales and customer engagement.
- Automated repetitive data-cleaning tasks using Python, reducing manual effort.
- Collaborated with business teams to generate data-driven recommendations.
- Used SQL queries to extract and manipulate data from relational databases.

PROJECTS:

Sales Performance Analysis:
- Analyzed 50,000+ sales records using Python and SQL.
- Created interactive Power BI dashboards to visualize revenue, profit, and regional performance.
- Identified underperforming product categories and seasonal sales trends.

Customer Segmentation Analysis:
- Used Python and statistical techniques to identify customer behavior patterns.
- Presented findings through visual reports to support marketing strategies.

EDUCATION:
Bachelor of Science in Information Technology
XYZ University | 2024

CERTIFICATIONS:
- Google Data Analytics Professional Certificate
- Microsoft Power BI Data Analyst Associate

`
const selfDescription =`
2. SELF DESCRIPTION

I am a detail-oriented and analytical professional who enjoys working with data to solve problems and uncover meaningful insights. I have a strong interest in understanding patterns, identifying trends, and transforming complex datasets into information that supports better business decisions.

My technical expertise includes Python, SQL, Excel, Power BI, and Tableau. I enjoy working through the complete data analysis process, from collecting and cleaning raw data to performing exploratory analysis and presenting findings through interactive dashboards and reports.

I consider myself a logical thinker with strong problem-solving skills, attention to detail, and a willingness to continuously learn new technologies. I am comfortable working independently as well as collaborating with cross-functional teams.

My goal is to use data analytics to help organizations make informed decisions, improve efficiency, understand customer behavior, and achieve measurable business outcomes.

`
const JobDescription = `
JOB TITLE: Data Analyst

We are looking for a detail-oriented Data Analyst responsible for collecting, cleaning, analyzing, and interpreting datasets to support data-driven business decisions.

Key Responsibilities:
- Collect, process, and clean data from multiple sources.
- Perform Exploratory Data Analysis (EDA) to identify trends, patterns, and anomalies.
- Use Python libraries such as Pandas, NumPy, Matplotlib, and Seaborn for data analysis.
- Write SQL queries to retrieve, manipulate, and analyze database records.
- Develop interactive dashboards and reports using Power BI or Tableau.
- Apply statistical techniques to interpret data and identify meaningful relationships.
- Monitor business KPIs and provide actionable recommendations.
- Collaborate with different departments to improve business performance.

Required Skills:
- Proficiency in Python, SQL, and Microsoft Excel.
- Knowledge of statistics and data visualization.
- Understanding of data cleaning, preprocessing, and reporting.
- Strong analytical thinking, problem-solving, and communication skills.

Qualifications:
Bachelor's degree in Computer Science, IT, Mathematics, Statistics, or a related field. Freshers or candidates with 0-2 years of experience are welcome.
`;

module.exports = {
    resume,
    selfDescription,
    JobDescription
}

// JOBS THIS PERSON SHOULD NOT APPLY FOR YET:

// A. MACHINE LEARNING ENGINEER
// Reason: Requires ML algorithms, model deployment, and software engineering expertise.

// B. DATA SCIENTIST
// Reason: Requires deeper statistics, predictive modeling, and machine learning knowledge.

// C. DATA ENGINEER
// Reason: Requires ETL pipelines, distributed systems, and data infrastructure expertise.

// D. AI RESEARCH SCIENTIST
// Reason: Usually requires advanced mathematics, research experience, and often postgraduate education.

// E. SENIOR DATA ANALYST
// Reason: Typically requires substantial experience, ownership of analytical projects, and mentoring abilities.


// RECOMMENDED JOB DESCRIPTION:

// Job Title: Junior Data Analyst

// Responsibilities:
// - Collect, clean, and process structured datasets.
// - Perform exploratory data analysis using Python.
// - Write SQL queries to retrieve and manipulate data.
// - Develop dashboards using Power BI or Tableau.
// - Identify trends and patterns in business data.
// - Prepare analytical reports for management.
// - Collaborate with different departments to solve business problems.

// Required Qualifications:
// - Bachelor's degree in Computer Science, IT, Statistics, Mathematics, or a related field.
// - Knowledge of Python and SQL.
// - Proficiency in Excel.
// - Familiarity with Power BI or Tableau.
// - Understanding of basic statistics.
// - Strong analytical and communication skills.

// Experience: 0-2 years.
// Location: Mumbai / Hybrid / Remote.

// OVERALL ASSESSMENT:
// This candidate is best suited for Junior Data Analyst, BI Analyst, and entry-level Product Analyst positions. The next step towards more advanced roles would be strengthening statistics, machine learning, data engineering fundamentals, and real-world project experience

const response = {
  "matchScore": 92,
  "technicalQuestions": [
    {
      "question": "How do you handle missing or duplicate data in a dataset using Python Pandas during Exploratory Data Analysis (EDA)?",
      "intention": "Assess the candidate's practical knowledge of data cleaning techniques and usage of Pandas methods.",
      "answer": "Explain using dropna() for deleting null values when appropriate, or fillna() with mean, median, mode, or forward/backward fill based on data distribution. Mention using drop_duplicates() to remove duplicate rows, and emphasize checking data distribution before imputation to avoid introducing bias."
    },
    {
      "question": "Can you explain the difference between WHERE and HAVING clauses in SQL, and provide a scenario where you would use each?",
      "intention": "Evaluate SQL proficiency and understanding of data aggregation filtering.",
      "answer": "State that WHERE filters individual records before any grouping or aggregation takes place, whereas HAVING filters aggregated data produced by GROUP BY. For example, use WHERE status = 'Active' to filter rows, and HAVING SUM(sales) > 10000 to filter aggregated regional totals."
    },
    {
      "question": "How do you optimize a Power BI dashboard performance when working with large datasets?",
      "intention": "Test real-world experience in dashboard optimization, data modeling, and performance tuning.",
      "answer": "Mention using Star Schema data modeling instead of flat tables, removing unused columns and rows in Power Query, creating DAX measures instead of calculated columns, aggregating data at the SQL database layer, and avoiding excessive visual objects on a single report page."
    }
  ],
  "behavioralQuestions": [
    {
      "question": "Describe a situation where your data analysis directly influenced a business recommendation or decision.",
      "intention": "Evaluate the ability to bridge analytical insights with business impact and communicate findings effectively.",
      "answer": "Use the STAR method (Situation, Task, Action, Result). Describe analyzing sales records at ABC Technologies, discovering underperforming product categories or regional trends, delivering recommendations to business teams, and quantitative improvements in efficiency or revenue as a outcome."
    },
    {
      "question": "How do you prioritize data requests when multiple stakeholders ask for custom reports simultaneously with tight deadlines?",
      "intention": "Assess priority management, stakeholder communication skills, and work under pressure.",
      "answer": "Explain evaluating business impact and urgency for each request, communicating transparently with stakeholders to align expectations, delivering minimum viable reports or automated dashboards first, and iteratively refining reports based on feedback."
    }
  ],
  "skillGaps": [
    {
      "skill": "Advanced Statistical Analysis (e.g., Hypothesis Testing, A/B Testing, Regression Analysis)",
      "severity": "medium"
    },
    {
      "skill": "Cloud Data Warehousing (e.g., Snowflake, BigQuery, AWS Redshift)",
      "severity": "low"
    },
    {
      "skill": "Complex SQL Optimization and Window Functions (e.g., LEAD, LAG, NTILE)",
      "severity": "low"
    }
  ],
  "preparationPlan": [
    {
      "day": 1,
      "focusArea": "SQL Queries and Advanced Database Concepts",
      "tasks": [
        "Practice complex SQL queries involving INNER/LEFT JOINs, GROUP BY, and CTEs.",
        "Solve window function problems (ROW_NUMBER, RANK, DENSE_RANK, LEAD, LAG).",
        "Review database indexing and query execution plan basics."
      ]
    },
    {
      "day": 2,
      "focusArea": "Python Data Manipulation and EDA Techniques",
      "tasks": [
        "Practice Pandas operations for data cleaning, merging, reshaping (pivot_table, melt), and handling datetime objects.",
        "Implement outlier detection techniques using IQR and Z-score in Python.",
        "Review data visualization libraries Seaborn and Matplotlib for insightful chart generation."
      ]
    },
    {
      "day": 3,
      "focusArea": "Business Intelligence & Data Modeling in Power BI/Tableau",
      "tasks": [
        "Review Star Schema vs Snowflake Schema data modeling best practices.",
        "Write dynamic DAX measures using CALCULATE, SUMX, and Time Intelligence functions.",
        "Prepare explanations of dashboard design choices made in past projects."
      ]
    },
    {
      "day": 4,
      "focusArea": "Applied Statistics & Key Business Metrics",
      "tasks": [
        "Revise fundamentals of inferential statistics, p-values, hypothesis testing, and correlation metrics.",
        "Review standard business metrics like conversion rate, churn rate, customer acquisition cost (CAC), and customer lifetime value (LTV)."
      ]
    },
    {
      "day": 5,
      "focusArea": "Mock Interviews & Storytelling with Data",
      "tasks": [
        "Practice explaining resume projects concisely using the STAR method.",
        "Conduct a timed mock technical coding interview for SQL and Python.",
        "Prepare strong questions to ask the interviewer regarding company data infrastructure."
      ]
    }
  ]
}
