// Fundamentals of Data Science, Unit IV: data cleaning, correlation, hypothesis testing.
// Detailed exam notes written from the FDS Unit-4 notes and slides (S. Durga Devi), with the
// Class Test II questions answered where they belong and class-test-style practice questions per topic.
export default {
  'fds.u4.cleaning': {
    oneLine: 'Data cleaning identifies and corrects errors, duplicates, inconsistencies and missing values; it starts with exploring the data (head, tail, shape, info, describe) and filtering out noise column-wise and row-wise.',
    blocks: [
      { def: "Data cleaning", text: "The process of **identifying and correcting errors, duplicates, inconsistencies and missing values** in raw data before analysis or machine learning. Also called data cleansing or preprocessing." },
      { h: 'Why data cleaning is needed' },
      { ul: ['Raw data is messy; poor-quality data leads to **incorrect analysis**, **lower ML accuracy** and **misleading business decisions**.', 'Cleaning improves **accuracy, completeness, consistency and reliability**.', 'It involves handling duplicates, missing values, outliers, feature encoding, scaling, transformation and splitting.'] },
      { img: 'fds-iv4' },
      { h: 'Data cleaning process' },
      { steps: ['Obtain raw data and **identify missing values**.', '**Remove duplicate records** so the same observation is not counted twice.', '**Handle outliers** and correct inconsistent formats (dates, spelling of categories).', '**Encode categorical variables**, remove irrelevant features, scale/transform values.', 'Obtain **clean data**; split into training and testing sets for ML.'] },
      { h: '1. Exploring data (EDA)' },
      'Exploratory Data Analysis = examining and summarising a dataset **before** cleaning or modelling: its **structure** (rows, columns, types), **quality** (missing, duplicates, outliers), **distribution** (mean, median, quartiles) and **relationships** between features.',
      { code: `import pandas as pd
data = pd.read_csv("employee.csv")   # 9 rows, 7 columns, some NaN
data.head()        # first 5 rows
data.tail()        # last 5 rows
print(data.shape)  # (9, 7)
data.info()        # columns, non-null counts, dtypes
data.describe()    # count, mean, std, min, quartiles, max of numeric columns` },
      { table: { head: ['Command', 'Tells us'], rows: [['head(n) / tail(n)', 'First / last n rows (default 5)'], ['shape', '(rows, columns) — attribute, not function'], ['info()', 'Non-null counts and dtypes: age, income, gender have 7 of 9 values'], ['describe()', 'count, mean, std, min, 25 %, 50 %, 75 %, max']] } },
      { h: '2. Filtering data to weed out the noise' },
      'Filtering **selects only the relevant part of the data** (rows or columns), removing irrelevant or erroneous records and reducing processing effort.',
      { h: 'A. Column-wise filtration' },
      { code: `data.filter(["name", "income"], axis=1)     # keep only these columns, all rows -> (9, 2)` },
      { h: 'B. Row-wise filtration' },
      { table: { head: ['Method', 'Code', 'Rows kept'], rows: [['Index labels', 'data.filter([0, 1, 2], axis=0)', '0, 1, 2'], ['Slicing', 'data[2:5]', '2, 3, 4'], ['One category', 'data[data.department == "Sales"]', '3, 5, 8'], ['Several categories', 'data[data.department.isin(["Sales", "Finance"])]', '1, 2, 3, 5, 7, 8'], ['Numeric condition', 'data[data.performance_score >= 700]', '0, 4, 7, 8'], ['Two conditions (AND)', 'data[(data.performance_score >= 500) & (data.performance_score < 700)]', '1, 2, 3, 5'], ['query()', 'data.query("performance_score < 500")', '6']] } },
      { tip: 'Use == for comparison (not =), & and | (not and / or), and brackets around each condition.' },
      { exam: 'Define data cleaning and why it is needed, draw the process, explain EDA commands (head, tail, shape, info, describe), and column-wise and row-wise filtering with code.' },
      { h: 'Class-test-style practice' },
      { example: '**Q. From an employee DataFrame, write pandas code to show only Name and Salary, the employees of the HR or IT departments, and those earning between 30,000 and 60,000. (3M)** `df.filter(["Name", "Salary"], axis=1)`; `df[df.Dept.isin(["HR", "IT"])]`; `df[(df.Salary >= 30000) & (df.Salary <= 60000)]`.' },
    ],
    terms: [['EDA', 'Exploring data before cleaning and modelling.'], ['Filtering', 'Selecting relevant rows or columns.']],
    exam: 'Define data cleaning, its process, EDA commands and filtering (column-wise and row-wise) with code.',
    revise: ['Missing → duplicates → outliers → encode → clean data', 'head, tail, shape, info, describe', 'filter(axis=1) columns; conditions for rows'],
  },

  'fds.u4.missing': {
    oneLine: 'Missing values (NaN) are found with isnull().sum(); they are dropped with dropna() when few, or filled with fillna() using the mean (symmetric numeric), median (skewed numeric) or mode (categorical).',
    blocks: [
      { def: "Missing values", text: "Values that were **not recorded**, due to human error, privacy concerns, unanswered survey questions or data-collection problems. They reduce information, can **bias** analysis and can make ML algorithms **fail**. Shown as **NaN** in pandas." },
      { code: `data.isnull().sum()     # age 2, income 2, gender 2 missing` },
      { h: '1. Dropping missing values' },
      { code: `complete = data.dropna()                  # rows 2, 3, 4, 7, 8 remain -> shape (5, 7)
data.dropna(subset=["age"])               # check only the age column
data.dropna(axis=1)                       # drop columns with NaN instead` },
      '**Use when** only a few rows are incomplete. **Limitation**: here 4 of 9 records are lost; dropping a large or systematic subset introduces bias.',
      { h: '2. Filling in missing values (imputation)' },
      { table: { head: ['Method', 'Use for', 'Employee example'], rows: [['**Mean**', 'Numeric, roughly symmetric, no outliers', 'Age: 283/7 = 40.43 fills rows 1 and 5'], ['**Median**', 'Numeric with skew / outliers', 'Income: middle of 7 sorted values = 52,000'], ['**Mode**', 'Categorical or discrete', 'Gender: "F" (5 of 7 known)'], ['Constant', 'When a default makes sense', 'fillna(0) for "number of complaints"']] } },
      { code: `filled = data.copy()
filled["age"]    = filled.age.fillna(filled.age.mean())
filled["income"] = filled.income.fillna(filled.income.median())
filled["gender"] = filled.gender.fillna(filled.gender.mode()[0])   # mode() returns a Series` },
      { compare: [
        { title: 'Dropping', items: ['Removes incomplete rows', 'Simple; no invented values', 'Loses data; may bias results'] },
        { title: 'Filling', items: ['Keeps all rows', 'Mean / median / mode / constant', 'Estimated values can distort the distribution'] },
      ] },
      { warn: 'A filled value is an estimate, not the true value. Mean imputation reduces variance; check the result after filling.' },
      { exam: 'Define missing values and their causes, show detection, then dropping (code, when, limitation) and filling with mean, median and mode (table: which method for which data), with code.' },
      { h: 'Class-test-style practice' },
      { example: '**Q. A dataset has missing values in Salary (has a few very high salaries), City (text) and Age (symmetric). Choose a filling method for each and justify. (3M)** Salary → **median** (robust to the high outliers); City → **mode** (categorical, keeps a valid category); Age → **mean** (symmetric numeric data).' },
    ],
    terms: [['Imputation', 'Filling missing values with estimates.'], ['dropna', 'Remove missing data.'], ['fillna', 'Replace missing data.']],
    exam: 'Detect, drop and fill missing values; choose mean/median/mode with justification.',
    revise: ['isnull().sum()', 'dropna: few missing; loses rows', 'Mean symmetric, median skewed, mode categorical'],
  },

  'fds.u4.outliers': {
    oneLine: 'Outliers are values far from the rest; they are detected with box plots, scatter plots, Z-scores (|z| > 3), IQR fences (Q1 − 1.5·IQR, Q3 + 1.5·IQR) and percentiles, then investigated before removal.',
    blocks: [
      { def: "Outlier", text: "An observation that is **significantly different from the other observations** in a dataset. It may be an **error** or a genuine **rare event**." },
      { ul: ['**Causes**: data-entry errors, measurement errors, experimental errors, natural variation.', '**Effects**: distort the mean and SD, reduce model accuracy, mislead decisions, increase prediction error.', '**Univariate outlier**: unusual value of one variable (a student’s very low marks).', '**Multivariate outlier**: unusual combination of several variables (high study hours + high attendance but very low marks).'] },
      { h: '1. Box plot' },
      { img: 'fds-iv26' },
      'Summarises data with quartiles: box from **Q1 to Q3** (middle 50 %), line at the **median (Q2)**, whiskers to the most extreme values within the **1.5 × IQR fences**; points beyond the whiskers are outliers.',
      { example: 'Data 0, 1, 2, 3, 4, 5, 10: Q1 = 1.5, Q2 = 3, Q3 = 4.5, IQR = 3. Fences: 1.5 − 4.5 = −3 and 4.5 + 4.5 = 9 → **10 is an outlier**.' },
      { h: '2. Scatter plot' },
      'Plots two variables (x and y); points far from the main pattern are outliers (good for multivariate outliers).',
      { code: `import matplotlib.pyplot as plt
plt.scatter([1,2,3,4,5,6,7,8], [35,40,50,55,65,70,80,85])
plt.xlabel("Study Hours"); plt.ylabel("Marks"); plt.show()` },
      { h: '3. Z-score' },
      { formula: 'z = (x − μ) / σ;   outlier if |z| > 3' },
      'Measures how many standard deviations a value lies from the mean. Salaries mostly 10–14 with one value 100 → z for 100 ≈ 4.36 → outlier.',
      { code: `s["z"] = (s.salary - s.salary.mean()) / s.salary.std()
outliers = s[s.z.abs() > 3]
clean = s[s.z.abs() <= 3]` },
      { h: '4. Interquartile range (IQR)' },
      { formula: 'IQR = Q3 − Q1;   lower fence = Q1 − 1.5·IQR;   upper fence = Q3 + 1.5·IQR' },
      { example: 'Employee performance score: Q1 = 556, Q3 = 711, IQR = 155. Lower fence = 556 − 232.5 = **323.5**; upper fence = 711 + 232.5 = **943.5**. Score **53 is an outlier**; 901 is inside.' },
      { code: `q1, q3 = score.quantile([.25, .75]); iqr = q3 - q1
data[score.between(q1 - 1.5*iqr, q3 + 1.5*iqr)]` },
      { h: '5. Percentile method' },
      'Keep values between chosen low and high percentiles (e.g. 1st and 99th) and drop the extreme tails: `data[(score > score.quantile(.01)) & (score < score.quantile(.99))]` removes 53 and 901.',
      { table: { head: ['Method', 'Principle', 'Limitation'], rows: [['Box plot', 'Quartiles, visual', 'Mainly one variable'], ['Scatter plot', 'Distance from the pattern', 'Subjective; 2 variables'], ['Z-score', 'Mean and SD; |z| > 3', 'Affected by the outliers themselves; assumes normal'], ['IQR', 'Q1/Q3 fences', 'May flag genuine long-tail values'], ['Percentile', 'Trim extreme tails', 'Always removes some data']] } },
      { warn: 'Detection is not a reason to delete. Investigate: correct errors, remove invalid values, cap extreme values if justified, keep genuine rare events.' },
      { exam: 'Define outliers (causes, effects, univariate vs multivariate), then the five methods each with formula/figure and a small worked example (IQR fences especially), and the comparison table.' },
      { h: 'Class-test-style practice' },
      { example: '**Q. Daily sales: 12, 14, 15, 15, 16, 18, 19, 60. Use the IQR method to find outliers. (3M)** Q1 = 14.5, Q3 = 18.5 (medians of 12, 14, 15, 15 and 16, 18, 19, 60), IQR = 4. Fences: 14.5 − 6 = 8.5 and 18.5 + 6 = 24.5. **60 is an outlier.**' },
    ],
    terms: [['Outlier', 'Value far from the others.'], ['IQR fences', 'Q1 − 1.5·IQR and Q3 + 1.5·IQR.'], ['Z-score', 'Distance from mean in SDs.']],
    exam: 'Define outliers and detect them with box plot, scatter plot, Z-score, IQR and percentiles, with formulas and examples.',
    revise: ['|z| > 3', 'Q1 − 1.5·IQR, Q3 + 1.5·IQR', 'Score: fences 323.5 and 943.5 → 53 outlier', 'Investigate before deleting'],
  },

  'fds.u4.encoding': {
    oneLine: 'Feature encoding converts categories to numbers: one-hot (one 0/1 column per category, for nominal data), label (an integer per category, alphabetical) and ordinal (integers in the natural order, for ranked data).',
    blocks: [
      { def: "Feature encoding", text: "The process of **converting categorical features into numerical form** so machine-learning models can process them. ML algorithms work with numbers, and the choice of encoding affects dimensionality, relationships between categories and model performance." },
      { h: '1. One-hot encoding' },
      'Creates **one binary column per category**: 1 = the row has that category, 0 = it does not. Used for **nominal** data (no order).',
      { img: 'fds-onehot' },
      { code: `import pandas as pd
encoded = pd.get_dummies(data, columns=["gender"], dtype=int)   # gender_F, gender_M

from sklearn.preprocessing import OneHotEncoder
g = data.gender.fillna(data.gender.mode()[0])
arr = OneHotEncoder().fit_transform(g.to_frame()).toarray()     # F -> [1, 0], M -> [0, 1]` },
      '**Advantages**: no false order between categories. **Limitations**: many categories → many columns (high dimensionality, memory); use k − 1 columns (drop_first=True) in linear models to avoid multicollinearity.',
      { h: '2. Label encoding' },
      'Assigns **a unique integer to each category**, in **alphabetical (sorted) order**. CSE, IT, AIML → AIML = 0, CSE = 1, IT = 2. Employee departments: Finance = 0, Operations = 1, Sales = 2.',
      { code: `from sklearn.preprocessing import LabelEncoder
le = LabelEncoder()
codes = le.fit_transform(data.department)     # [1 0 0 2 1 2 1 0 2]
le.inverse_transform([0, 0, 1, 2])            # ['Finance' 'Finance' 'Operations' 'Sales']` },
      '**Advantages**: compact (one column), simple, reversible. **Limitation**: numbers imply a **false order/distance** (Sales = 2 > Finance = 0), so it is mainly for **target labels**; one-hot is safer for nominal input features.',
      { h: '3. Ordinal encoding' },
      'Assigns integers **in the natural, meaningful order** of the categories, which the user specifies. Used for **ordinal** data. High School = 0, Bachelor’s = 1, Master’s = 2, Doctorate = 3.',
      { code: `from sklearn.preprocessing import OrdinalEncoder
perf = pd.DataFrame({"Performance": ["Poor", "Good", "Excellent", "Average", "Good"]})
enc = OrdinalEncoder(categories=[["Poor", "Average", "Good", "Excellent"]])
perf["Encoded"] = enc.fit_transform(perf[["Performance"]])     # 0, 2, 3, 1, 2

grade_enc = OrdinalEncoder(categories=[["G0", "G1", "G2", "G3", "G4"]])
data["encoded"] = grade_enc.fit_transform(data[["grade"]])     # first rows: 3, 0, 2, 3, 2` },
      { h: 'The three encoders with examples (Class Test II, question 5a)' },
      'Question: Explain the following feature encoding techniques with examples: (i) one-hot encoding, (ii) label encoding, (iii) ordinal encoder. (3M)',
      { table: { head: ['', 'One-hot', 'Label', 'Ordinal'], rows: [
        ['How', 'One 0/1 column per category', 'One integer per category (alphabetical)', 'Integers in a user-given order'],
        ['Example', 'Branch CSE → [1, 0, 0, 0], IT → [0, 1, 0, 0], AIML → [0, 0, 1, 0], IOT → [0, 0, 0, 1]', 'AIML = 0, CSE = 1, IT = 2', 'Poor = 0, Average = 1, Good = 2, Excellent = 3'],
        ['Order', 'None', 'Arbitrary', 'Meaningful'],
        ['Columns', 'k new columns', '1', '1'],
        ['Use', 'Nominal inputs (city, branch, colour)', 'Target labels (spam / not spam)', 'Ranked inputs (size, grade, education)'],
        ['Drawback', 'High dimensionality', 'False order', 'Assumes equal gaps between ranks'],
        ['Code', 'pd.get_dummies / OneHotEncoder', 'LabelEncoder', 'OrdinalEncoder(categories=[…])'],
      ] } },
      { exam: 'Define feature encoding and why it is needed, explain each encoder with a small before/after table and code, then the comparison table (order, columns, use, drawback).' },
    ],
    terms: [['One-hot', 'Binary column per category.'], ['Label encoding', 'Integer per category (sorted).'], ['Ordinal encoding', 'Integers in natural order.']],
    exam: 'Explain one-hot, label and ordinal encoding with examples and code, and compare them.',
    revise: ['Nominal → one-hot', 'Target labels → label encoding', 'Ranked → ordinal encoding', 'get_dummies, LabelEncoder, OrdinalEncoder'],
  },

  'fds.u4.correlation': {
    oneLine: 'Correlation measures the direction and strength of association (Pearson r from −1 to +1). Analysis is univariate (one variable: distribution), bivariate (two: relationship) or multivariate (three or more: joint patterns, pair plots, heatmaps).',
    blocks: [
      { def: "Correlation", text: "A statistical measure of the **direction and strength of the relationship between two variables** — how they vary together (height and weight). **Pearson’s r** measures linear relationship: ρ = Cov(X, Y) / (σX·σY), ranging from **−1 to +1**." },
      { img: 'fds-iv52' },
      { table: { head: ['r', 'Meaning'], rows: [['+1', 'Perfect positive (straight line going up)'], ['≈ +0.8', 'Strong positive'], ['≈ +0.3', 'Weak positive'], ['0', 'No linear relationship'], ['≈ −0.8', 'Strong negative'], ['−1', 'Perfect negative (straight line going down)']] } },
      { example: 'X = 1, 2, 3; Y = 2, 4, 6. Means 2 and 4; Cov = (2 + 0 + 2)/2 = 2; SD(X) = 1, SD(Y) = 2 → r = 2/(1 × 2) = **1** (perfect positive).' },
      { h: 'Types of analysis' },
      { h: '1. Univariate analysis' },
      'Analyses **one variable at a time** to describe its distribution, centre, spread and unusual values. It does **not** study relationships or causes. Example: heights of students.',
      { ul: ['Central tendency: mean, median, mode.', 'Dispersion: variance, standard deviation.', 'Frequency distribution.', 'Charts: histogram, density (distribution) plot, box plot, bar chart.'] },
      { img: 'fds-univariate' },
      { code: `import seaborn as sns, matplotlib.pyplot as plt
print(df.height.mean(), df.height.median(), df.height.mode()[0])   # 53.72, 54.1, 50.8
sns.displot(df, x="price", kde=True)      # distribution of car price
plt.show()` },
      { h: '2. Bivariate analysis' },
      'Analyses **two variables together** to find whether and how they are related. Example: does horsepower affect car price?',
      { ul: ['Two numeric variables → **scatter plot**, Pearson r.', 'Numeric vs categorical → **grouped box plot** (price by engine location).', 'Two categorical → cross-tabulation.'] },
      { img: 'fds-bivariate' },
      { code: `plt.scatter(df.horsepower, df.price); plt.xlabel("Horsepower"); plt.ylabel("Price")
sns.boxplot(x="engine-location", y="price", data=df)   # rear-engine cars cost much more` },
      { h: '3. Multivariate analysis' },
      'Analyses **three or more variables simultaneously** to understand complex relationships, interactions and combined effects that one- or two-variable views miss.',
      { ul: ['**Pair plot (matrix scatter plot)**: every variable against every other; histograms on the diagonal.', '**Correlation matrix** and **heatmap**: correlation of every pair shown in colour.', 'Pearson r with p-value: price vs horsepower r ≈ **0.81** (strong positive).'] },
      { img: 'fds-multivariate' },
      { code: `sns.pairplot(df[["normalized-losses", "price", "horsepower"]].dropna(), kind="reg")
from scipy import stats
r, p = stats.pearsonr(df.price, df.horsepower)      # r = 0.81, p ≈ 6e-48
corr = df.select_dtypes("number").corr(method="pearson")
sns.heatmap(corr, vmin=-1, vmax=1); plt.show()` },
      { img: 'fds-iv64' },
      { h: 'Compare and contrast (Class Test II, question 5b)' },
      'Question: Compare and contrast univariate analysis, bivariate analysis and multivariate analysis. (4M)',
      { table: { head: ['Criterion', 'Univariate', 'Bivariate', 'Multivariate'], rows: [
        ['Number of variables', '1', '2', '3 or more'],
        ['Purpose', 'Describe the distribution of one variable', 'Find the relationship between a pair', 'Find joint patterns and interactions'],
        ['Question answered', '"What does height look like?"', '"Does price rise with horsepower?"', '"How do losses, horsepower and price relate together?"'],
        ['Statistics', 'Mean, median, mode, variance, SD', 'Correlation (r), covariance, simple regression', 'Correlation matrix, multiple regression, PCA'],
        ['Charts', 'Histogram, box plot, bar chart, distplot', 'Scatter plot, grouped box plot', 'Pair plot, heatmap'],
        ['Example', 'Car heights', 'Horsepower vs price', 'Normalized-losses, price, horsepower'],
        ['Limitation', 'No relationships', 'Ignores other variables', 'Complex; harder to interpret'],
      ] } },
      '**Similarity**: all three are parts of exploratory data analysis and use descriptive statistics and visualisation. **Difference**: they move from describing one variable, to relating two, to studying many together.',
      { exam: 'Define correlation with the range table; then explain univariate, bivariate and multivariate analysis, each with techniques, a chart and an automobile example; end with the comparison table.' },
    ],
    terms: [['Univariate', 'One variable.'], ['Bivariate', 'Two variables.'], ['Multivariate', 'Three or more variables.'], ['Pair plot', 'Scatter matrix of all variable pairs.']],
    exam: 'Define correlation; compare univariate, bivariate and multivariate analysis with techniques and examples.',
    revise: ['r from −1 to +1', 'Uni: histogram/box; Bi: scatter/r; Multi: pair plot/heatmap', 'Price vs horsepower r ≈ 0.81'],
  },

  'fds.u4.titanic': {
    oneLine: 'The Titanic dataset (891 passengers, 12 columns) is used for multivariate analysis: survival compared across sex, class, age, fare and port — women survived 74 % vs men 19 %.',
    blocks: [
      { def: "Multivariate analysis", text: "The analysis of **more than two variables simultaneously** to understand how they jointly relate — here, how **sex, passenger class, age, fare and embarkation port** relate to **survival**." },
      { table: { head: ['Variable', 'Meaning'], rows: [['PassengerId, Name, Ticket', 'Identification'], ['Survived', '0 = did not survive, 1 = survived'], ['Pclass', 'Passenger class 1, 2, 3'], ['Sex, Age', 'Sex and age in years'], ['SibSp, Parch', 'Siblings/spouses and parents/children aboard'], ['Fare, Cabin, Embarked', 'Ticket fare, cabin, port (C/Q/S)']] } },
      { h: 'Step 1: load and check missing values' },
      { code: `import pandas as pd, seaborn as sns, matplotlib.pyplot as plt
titanic = pd.read_csv("titanic.csv")
print(titanic.shape)                                   # (891, 12)
print(titanic.isnull().sum().sort_values(ascending=False))
# Cabin 687, Age 177, Embarked 2, others 0` },
      { h: 'Step 2: survival rate by sex' },
      { code: `women = titanic.loc[titanic.Sex == "female", "Survived"]
men   = titanic.loc[titanic.Sex == "male", "Survived"]
print(100 * women.sum() / len(women))   # 74.20 %
print(100 * men.sum() / len(men))       # 18.89 %` },
      { h: 'Step 3: visualise' },
      { img: 'fds-titanic-sex' },
      { code: `fig, ax = plt.subplots(1, 2, figsize=(10, 5))
titanic.Sex.value_counts().plot.bar(ax=ax[0], color="skyblue")
sns.countplot(x="Sex", hue="Survived", data=titanic, ax=ax[1])
plt.tight_layout(); plt.show()

sns.countplot(data=titanic, x="Pclass", hue="Survived")     # by class
sns.histplot(titanic.Age.dropna(), kde=True)                # age distribution
sns.pairplot(titanic[["Survived", "Pclass", "Fare", "Age"]].dropna())
sns.heatmap(titanic.select_dtypes("number").corr(), annot=True, cmap="coolwarm")` },
      { h: 'Insights' },
      { ul: ['Women survived far more than men (**74 % vs 19 %**) — "women and children first".', 'First-class passengers survived more than third class; higher fare correlates with survival.', 'Age, class and fare together explain survival better than any one alone — the point of multivariate analysis.', 'Cabin is mostly missing (687/891) → drop it; Age (177 missing) → fill with median; Embarked (2) → fill with mode.'] },
      { exam: 'State the objective, list the variables, show code for loading, missing values, survival by sex (with the 74 % / 19 % result) and the plots (count plot, histogram, pair plot, heatmap), then write 3–4 insights.' },
      { h: 'Class-test-style practice' },
      { example: '**Q. Write pandas code to find the survival rate for each passenger class in the Titanic data and interpret. (3M)** `titanic.groupby("Pclass")["Survived"].mean() * 100` → class 1 highest, class 3 lowest: survival depended strongly on class (and so on wealth).' },
    ],
    terms: [['Count plot', 'Bar chart of category counts.'], ['Survival rate', 'Mean of the 0/1 Survived column.']],
    exam: 'Multivariate analysis on Titanic: variables, missing values, survival by sex and class with code and insights.',
    revise: ['891 rows, 12 columns', 'Cabin 687, Age 177, Embarked 2 missing', 'Women 74 %, men 19 %'],
  },

  'fds.u4.hypothesis': {
    oneLine: 'Hypothesis testing uses sample evidence to accept or reject a claim about a population: set H₀ and H₁, choose α, compute the test statistic and p-value, reject H₀ if p ≤ α. Tests: Z, t, ANOVA, chi-square; statsmodels runs them in Python.',
    blocks: [
      { def: "Hypothesis testing", text: "A **statistical method that uses sample data to decide whether there is enough evidence to reject a claim (hypothesis) about a population**. It checks whether an observed difference is larger than what random sampling alone could explain." },
      { img: 'fds-hypothesis' },
      { ul: ['**Population**: whole group of interest (all students in a class).', '**Sample**: subset selected from it (30 random students).', '**Parameter**: population value (mean μ, proportion p). **Statistic**: sample value (x̄, p̂).', 'Example: the claimed average FDS mark is 60; a sample of 30 averages 62. Is 2 marks a real difference or just chance?'] },
      { h: 'Hypothesis testing principle' },
      { compare: [
        { title: 'Normalisation (min–max)', items: ['X′ = (X − Xmin)/(Xmax − Xmin)', 'Range 0 to 1', 'A: 80/100 = 0.8; B: 800/1000 = 0.8 — same relative performance'] },
        { title: 'Standard normalisation', items: ['X′ = (X − μ)/σ', 'Mean 0, SD 1', 'X = 80, μ = 70, σ = 10 → z = 1'] },
      ] },
      { h: 'Parameters of hypothesis testing' },
      { table: { head: ['Parameter', 'Meaning', 'Example'], rows: [
        ['**Null hypothesis H₀**', 'Default claim: no effect / no difference / equal to a value', 'The new teaching method does **not** improve marks (μ = 60)'],
        ['**Alternative hypothesis H₁**', 'The claim we seek evidence for; opposite of H₀', 'The new method **improves** marks (μ > 60)'],
        ['**Type I error**', 'Rejecting H₀ when it is true (false positive)', 'Declaring a movie a hit when it actually lost money'],
        ['**Type II error**', 'Not rejecting H₀ when it is false (false negative)', 'Saying a movie failed when it was actually a hit'],
        ['**p-value**', 'Probability of a result at least this extreme if H₀ is true', 'p = 0.02 → such data is rare under H₀'],
        ['**Level of significance α**', 'Threshold for rejecting H₀, usually 0.05 (95 % confidence)', 'Reject if p ≤ 0.05'],
      ] } },
      { table: { head: ['Actual state', 'Reject H₀', 'Fail to reject H₀'], rows: [['H₀ true', 'Type I error (α)', 'Correct'], ['H₀ false', 'Correct (power)', 'Type II error (β)']] } },
      { h: 'Null vs alternative hypothesis (Class Test II, question 2)' },
      'Question: Differentiate between the null hypothesis and the alternative hypothesis. (2M)',
      { table: { head: ['Null hypothesis (H₀)', 'Alternative hypothesis (H₁)'], rows: [['Default assumption: **no effect, no difference, no relationship**', 'The researcher’s claim: **there is an effect / difference**'], ['Always contains equality (=, ≤, ≥)', 'Contains ≠, <, >'], ['Assumed true until evidence rejects it', 'Accepted only when H₀ is rejected (p ≤ α)'], ['Example: average height μ = 175 cm', 'Example: μ > 175 cm (or μ ≠ 175)'], ['Example: a drug has no effect on BP', 'Example: the drug lowers BP']] } },
      { h: 'Steps of hypothesis testing' },
      { steps: ['State **H₀ and H₁**.', 'Choose the **significance level α** (0.05) and the right test (Z, t, ANOVA, chi-square).', 'Collect a representative sample; compute the **test statistic**.', 'Find the **p-value** (one-tailed or two-tailed).', '**Decide**: p ≤ α → reject H₀; p > α → fail to reject H₀. Interpret in context.'] },
      { table: { head: ['Test direction', 'H₁', 'Example'], rows: [['Right-tailed', 'μ > μ₀', 'Is reading speed higher than 212?'], ['Left-tailed', 'μ < μ₀', 'Is reading speed lower than 212?'], ['Two-tailed', 'μ ≠ μ₀', 'Does reading speed differ from 212?']] } },
      { h: 'statsmodels library' },
      'A Python package for statistical analysis, estimation and testing (`import statsmodels.api as sm`): hypothesis tests and p-values, t-tests, ANOVA, linear and logistic regression, correlation analysis, statistical models and confidence intervals.',
      { h: 'Example 1: one-proportion Z-test (social media and teenage stress)' },
      'H₀: p = 0.48 (48 % of parents believe social media is the main cause of stress); H₁: p > 0.48. Survey of n = 4500 parents, 65 % agree; α = 0.05.',
      { code: `import statsmodels.api as sm
z, p = sm.stats.proportions_ztest(0.65 * 4500, 4500, 0.48, alternative="larger")
print(z, p)       # 23.91   1.23e-126` },
      'SE = √(0.65 × 0.35 / 4500) = 0.00711; z = (0.65 − 0.48)/0.00711 = **23.9** — extremely unusual under H₀. p < 0.05 → **reject H₀**: more than 48 % of parents hold this belief.',
      { h: 'Example 2: average reading speed (Z-test for a mean)' },
      'H₀: μ = 212 wpm; H₁: μ > 212; sample of 89 adults.',
      { code: `import numpy as np, statsmodels.api as sm
sdata = [...]                                   # 89 reading speeds
print(np.mean(sdata))                           # 223.52
print(sm.stats.ztest(sdata, value=212, alternative="larger"))   # z = 7.16, p = 3.9e-13` },
      'x̄ = 223.52, s = 15.17, SE = 15.17/√89 = 1.61; z = (223.52 − 212)/1.61 = **7.16**; p < 0.05 → **reject H₀**: mean reading speed is above 212 wpm.',
      { h: 'Types of hypothesis tests' },
      { table: { head: ['Test', 'Use', 'Example'], rows: [['**Z-test**', 'Mean with known σ or large sample; proportions', 'Reading speed vs 212 (n = 89)'], ['**T-test**', 'Mean(s) when σ unknown, small samples', 'Mean student height vs 175 cm'], ['**ANOVA**', 'Means of 3+ groups (F = MS_between / MS_within)', 'Marks under three teaching methods'], ['**Chi-square**', 'Association between categorical variables (Σ(O − E)²/E)', 'Is passenger class related to survival?']] } },
      { exam: 'Define hypothesis testing, list its parameters (H₀, H₁, Type I/II errors, p-value, α) with examples, give the steps and test directions, name statsmodels, and work one example (proportion or reading speed) with the decision.' },
    ],
    terms: [['H₀', 'Null hypothesis: no effect.'], ['H₁', 'Alternative hypothesis: an effect exists.'], ['p-value', 'Probability of the observed result if H₀ is true.'], ['α', 'Significance level, usually 0.05.']],
    exam: 'Explain hypothesis testing, its parameters and steps; differentiate H₀ and H₁; work a Z-test example.',
    revise: ['p ≤ α → reject H₀', 'Type I = false positive; Type II = false negative', 'Z, t, ANOVA, chi-square', 'Proportion z = 23.9; reading z = 7.16'],
  },

  'fds.u4.ttest': {
    oneLine: 'A t-test checks whether a mean differs from a claimed value, or two means differ, when the population SD is unknown: one-sample, independent two-sample and paired t-tests, under assumptions of independence, normality, no extreme outliers and (for pooled) equal variances.',
    blocks: [
      { def: "T-test (Student's t-test)", text: "A **parametric hypothesis test** that determines whether a **population mean differs from a claimed value**, or whether **two population means differ**, when the **population standard deviation is unknown** and is estimated from the sample. It uses the **t-distribution**, which has heavier tails than the normal distribution for small samples." },
      { h: 'Types of t-tests' },
      { table: { head: ['Type', 'When used', 'Statistic', 'Python'], rows: [
        ['**One-sample t-test**', 'One sample mean vs a fixed value', 't = (x̄ − μ₀) / (s/√n), df = n − 1', 'ttest_1samp(x, μ₀)'],
        ['**Independent two-sample t-test**', 'Means of two unrelated groups', 't = (x̄₁ − x̄₂) / √(s₁²/n₁ + s₂²/n₂)', 'ttest_ind(a, b)'],
        ['**Paired t-test**', 'Same subjects measured twice (before/after) or matched pairs', 't = d̄ / (s_d/√n)', 'ttest_rel(before, after)'],
      ] } },
      { example: [
        '**One-sample**: is the mean weight of students different from 68 kg? **Independent**: do boys and girls differ in average marks? **Paired**: does a coaching programme change the marks of the same students (before vs after)?',
      ] },
      { h: 'Assumptions of a t-test' },
      { ol: ['**Independence**: observations are independent of each other (for paired, the pairs are independent).', '**Normality**: the data (or the paired differences) are approximately normally distributed — important for small samples.', '**Continuous (interval/ratio) data**: the outcome is measured on a numeric scale.', '**Random sampling**: the sample is randomly drawn and representative.', '**No significant outliers**: extreme values distort the mean and SD.', '**Equal variances (homogeneity)** for the pooled independent t-test; otherwise use Welch’s test (equal_var=False).'] },
      { h: 'Types of t-tests and assumptions (Class Test II, question 6a)' },
      'Question: Explain the different types of t-tests and discuss any four assumptions that must be satisfied before applying a t-test. (3M)',
      'Answer outline: write the three types with purpose and one example each (table above), then four assumptions with one line each: independence, approximate normality, numeric (interval/ratio) data with random sampling, no extreme outliers / equal variances for two-sample tests.',
      { h: 'Worked example: mean student height vs 175 cm' },
      'H₀: μ = 175 cm; H₁: μ > 175 cm; α = 0.05; n = 55 heights.',
      { code: `import numpy as np
from scipy.stats import ttest_1samp
height = np.array([172,184,174,168,174,183,173,173,184,179,171,173,181,183,172,178,
                   170,182,181,172,175,170,168,178,170,181,180,173,183,180,177,181,
                   171,173,171,182,180,170,172,175,178,174,184,177,181,180,178,179,
                   175,170,182,176,183,179,177])
print(np.mean(height))                          # 176.55
t, p = ttest_1samp(height, 175, alternative="greater")
print(t, p)                                     # 2.41  0.0097
print("Reject H0" if p <= 0.05 else "Fail to reject H0")` },
      { steps: ['x̄ = 176.55 cm, s = 4.76 cm, n = 55, df = 54.', 'SE = s/√n = 4.76/√55 = 0.641.', 't = (176.55 − 175)/0.641 = **2.41**.', 'One-sided p = 0.0097 (two-sided 0.019) < 0.05 → **reject H₀**: the mean height is greater than 175 cm.'] },
      { h: 'Other examples' },
      { code: `from scipy.stats import ttest_1samp, ttest_ind, ttest_rel
ttest_1samp([63,75,84,58,52,96,63,55,76,83], 68)   # t = 0.55, p = 0.60 -> fail to reject (mean weight ≈ 68)
ttest_ind(group1, group2, equal_var=False)          # Welch's two-sample test
ttest_rel(before, after)                            # paired: p < 0.05 -> treatment changed the mean` },
      { compare: [
        { title: 'Z-test', items: ['σ known or large sample', 'Standard normal distribution', 'Reading speed (n = 89)'] },
        { title: 'T-test', items: ['σ unknown, estimated by s', 't-distribution (depends on df)', 'Student heights (n = 55)'] },
      ] },
      { exam: 'Define the t-test, explain the three types with formula and example, list four to six assumptions, and solve one example (height vs 175) with H₀, H₁, t, p and decision; end with Z-test vs t-test.' },
    ],
    terms: [['t-distribution', 'Bell curve with heavier tails, used when σ is unknown.'], ['Degrees of freedom', 'n − 1 for a one-sample test.'], ['Paired test', 'Same subjects measured twice.']],
    exam: 'Types of t-tests, assumptions and a worked one-sample example.',
    revise: ['One-sample, independent, paired', 'Assumptions: independent, normal, numeric, random, no outliers, equal variance', 'Height: t = 2.41, p = 0.0097 → reject'],
  },
}
