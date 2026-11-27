// Fundamentals of Data Science, Unit V: regression, classification, PCA and clustering.
// Detailed exam notes written from the FDS Unit-5 notes and slides (S. Durga Devi), with the
// Class Test II questions answered where they belong and class-test-style practice questions per topic.
export default {
  'fds.u5.linear': {
    oneLine: 'Regression predicts a continuous target from predictors. Simple linear regression fits ŷ = β₀ + β₁x by least squares; multiple linear regression uses several predictors ŷ = β₀ + β₁x₁ + … + βₚxₚ.',
    blocks: [
      { def: "Supervised learning", text: "Training a model on **input features X paired with known outputs y** (labelled data), so it learns the relationship and predicts outputs for unseen data — like a student learning from questions with answers. Two kinds: **regression** (continuous output) and **classification** (category output)." },
      { img: 'fds-supervised' },
      { table: { head: ['', 'Regression', 'Classification'], rows: [['Target', 'Continuous number', 'Discrete category'], ['Examples', 'House price, temperature, rainfall, salary', 'Spam/not spam, pass/fail, disease'], ['Methods', 'Linear, multiple, polynomial, decision-tree regression', 'Logistic regression, KNN, decision tree, SVM, Naive Bayes'], ['Output', 'Estimated value', 'Class or class probability']] } },
      { def: "Regression analysis", text: "A statistical method that **estimates the relationship between one dependent (target) variable and one or more independent (predictor) variables**, used to predict continuous values. Examples: predict sales from manufacturing and advertising cost; predict Hyderabad rainfall from humidity and temperature." },
      { h: 'Simple linear regression' },
      { formula: 'y = β₀ + β₁x + ε      ŷ = β₀ + β₁x' },
      { ul: ['**β₀ (intercept)**: predicted y when x = 0.', '**β₁ (slope)**: change in predicted y for a one-unit increase in x.', '**ε (error)**: unexplained variation; residual e = y − ŷ.', '**Ordinary least squares (OLS)** chooses β₀, β₁ to **minimise Σ(y − ŷ)²**; squaring stops positive and negative errors cancelling and penalises big errors.'] },
      { img: 'fds-linreg' },
      { formula: 'β₁ = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)²      β₀ = ȳ − β₁x̄' },
      { example: [
        'Study hours x = 2, 4, 6, 8; marks y = 45, 58, 72, 88. Predict marks for 7 hours.',
        { ul: ['x̄ = 5, ȳ = 65.75.', 'Σ(x − x̄)(y − ȳ) = 143; Σ(x − x̄)² = 20 → β₁ = 143/20 = **7.15**.', 'β₀ = 65.75 − 7.15 × 5 = **30**.', 'ŷ = 30 + 7.15x → at x = 7: ŷ = 30 + 50.05 = **80.05 marks**.'] },
      ] },
      { h: 'Assumptions of linear regression' },
      { ol: ['**Linearity**: the relationship between x and y is linear.', '**Independence** of errors.', '**Homoscedasticity**: errors have constant variance.', '**Normality** of errors (for inference on small samples).', '**No multicollinearity** among predictors (multiple regression).'] },
      { h: 'Multiple linear regression' },
      { formula: 'ŷ = β₀ + β₁x₁ + β₂x₂ + … + βₚxₚ' },
      'Uses **two or more predictors**; each βⱼ is the effect of xⱼ **holding the other predictors fixed**. Example: house price from area, bedrooms, age and distance from the city.',
      { example: [
        { table: { head: ['Area', 'Bedrooms', 'Distance', 'Price'], rows: [['1000', '2', '10', '50'], ['1200', '2', '5', '60'], ['1500', '3', '5', '75'], ['1800', '3', '2', '90']] } },
        'With assumed β₀ = 10, β₁ = 0.03, β₂ = 2, β₃ = −1: first prediction = 10 + 0.03(1000) + 2(2) − 1(10) = **34**; residual = 50 − 34 = 16. Training (OLS) finds better coefficients that make the residuals small.',
      ] },
      { exam: 'Define supervised learning and regression (table vs classification), give the simple regression equation with meaning of β₀, β₁, ε and OLS, solve a small numerical, list assumptions, then multiple regression with its equation and example.' },
      { h: 'Class-test-style practice' },
      { example: '**Q. Identify regression or classification: (i) predict tomorrow’s temperature, (ii) predict whether a loan will default, (iii) predict a flat’s rent. (2M)** (i) Regression, (ii) classification (yes/no), (iii) regression.' },
    ],
    terms: [['Intercept', 'Predicted y at x = 0.'], ['Slope', 'Change in y per unit x.'], ['OLS', 'Minimise the sum of squared residuals.'], ['Residual', 'Actual − predicted.']],
    exam: 'Explain simple and multiple linear regression with equations, OLS, assumptions and a worked example.',
    revise: ['ŷ = β₀ + β₁x', 'β₁ = Σdxdy/Σdx²; β₀ = ȳ − β₁x̄', 'Multiple: β₀ + Σβⱼxⱼ'],
  },

  'fds.u5.multicollinearity': {
    oneLine: 'Multicollinearity is strong correlation between independent variables; it makes coefficients unstable and hard to interpret. Detect it with a correlation matrix/heatmap, VIF or eigenvalues, and remove it by dropping or combining features or using PCA.',
    blocks: [
      { def: "Multicollinearity", text: "A situation in multiple regression where **two or more independent variables are strongly linearly related**, so they carry overlapping information. Perfect collinearity makes unique coefficients impossible; near-collinearity makes them unstable." },
      { h: 'Effects' },
      { ul: ['Large standard errors of coefficients.', 'Unreliable signs and magnitudes (a coefficient may turn negative).', 'Hard to interpret which predictor matters.', 'Prediction accuracy may still be fine, but explanation suffers.'] },
      { h: 'Causes' },
      { ul: ['Keeping **all dummy columns** together with an intercept (dummy-variable trap).', '**Duplicate features** (area in feet and in metres).', '**Derived totals** (income = salary + bonus).', 'Naturally correlated attributes (age and years of experience).'] },
      { h: 'Detecting and removing multicollinearity' },
      { steps: [
        '**Correlation matrix**: compute pairwise Pearson correlations between predictors with corr(); values near ±1 indicate strong dependence. A **heatmap** highlights them.',
        '**Variance Inflation Factor (VIF)**: regress each feature on the others; VIF = 1/(1 − R²). VIF = 1 → none; VIF > 5 or 10 → serious multicollinearity.',
        '**Eigenvalues** of the correlation matrix: values near 0 indicate a nearly dependent combination of features.',
        '**Remove**: drop one of the redundant variables, combine related features, or use **PCA**; drop one dummy (drop_first=True).',
      ] },
      { formula: 'VIF_j = 1 / (1 − R_j²)' },
      { img: 'fds-corr-heatmap' },
      { code: `import pandas as pd, seaborn as sns, matplotlib.pyplot as plt
bp = pd.read_csv("bloodpress.txt", sep=r"\\s+")       # BP, Age, Weight, BSA, Dur, Pulse, Stress
corr = bp.drop(columns="BP").corr()                    # predictors only
sns.heatmap(corr, annot=True, cmap="YlGnBu"); plt.show()

from statsmodels.stats.outliers_influence import variance_inflation_factor
X = bp.drop(columns="BP")
vif = [variance_inflation_factor(X.values, i) for i in range(X.shape[1])]` },
      'In the blood-pressure data, **Weight and BSA (body surface area) are highly correlated (0.88)** — keep one of them.',
      { exam: 'Define multicollinearity, give its causes and effects, then the detection methods (correlation matrix/heatmap, VIF formula, eigenvalues) and remedies, with the blood-pressure heatmap example.' },
      { h: 'Class-test-style practice' },
      { example: '**Q. A model predicts salary from age, years of experience and number of projects. The correlation between age and experience is 0.95. What problem exists and how do you fix it? (2M)** Multicollinearity — age and experience carry the same information, so their coefficients are unstable. Drop one (keep experience), or combine them, and check VIF again.' },
    ],
    terms: [['Multicollinearity', 'Strong correlation between predictors.'], ['VIF', '1/(1 − R²); > 5–10 is high.']],
    exam: 'Define multicollinearity, causes, effects, detection (correlation, VIF, eigenvalues) and removal.',
    revise: ['Predictors correlated', 'Heatmap, VIF = 1/(1 − R²), eigenvalues', 'Drop/combine/PCA; drop one dummy'],
  },

  'fds.u5.dummy': {
    oneLine: 'Dummy variables turn a categorical feature into 0/1 columns so regression can use it; keep k − 1 columns for k categories (drop_first=True) to avoid the dummy-variable trap.',
    blocks: [
      { def: "Dummy variable", text: "A **binary (0/1) variable** created from a categorical feature so that a regression model can use non-numeric information. Example: salary depends on experience (numeric) and gender (categorical)." },
      { table: { head: ['Gender', 'Gender_F', 'Gender_M', 'Kept (drop_first)'], rows: [['F', '1', '0', 'M = 0'], ['M', '0', '1', 'M = 1'], ['M', '0', '1', 'M = 1'], ['F', '1', '0', 'M = 0'], ['M', '0', '1', 'M = 1']] } },
      { h: 'Dummy-variable trap' },
      'For **k categories keep k − 1 dummy columns** when the model has an intercept. If all k are kept they always add up to 1, which is **perfect multicollinearity** with the intercept. The dropped category is the **reference**; each kept coefficient is the difference from it.',
      { code: `import pandas as pd
data = pd.DataFrame({"Gender": ["F", "M", "M", "F", "M"]})
all_d = pd.get_dummies(data, columns=["Gender"], dtype=int)                 # Gender_F, Gender_M
enc = pd.get_dummies(data, columns=["Gender"], drop_first=True, dtype=int)  # Gender_M only
print(enc)` },
      { example: 'City with 3 values (Hyderabad, Chennai, Pune) → keep City_Chennai and City_Pune; Hyderabad is the reference (both 0). Coefficient of City_Pune = how much Pune differs from Hyderabad, other features fixed.' },
      { compare: [
        { title: 'Dummy variables (regression)', items: ['0/1 columns from categories', 'k − 1 columns with an intercept', 'Coefficients = difference from reference'] },
        { title: 'One-hot encoding (general ML)', items: ['Same idea, usually all k columns', 'Fine for trees, KNN', 'For linear models drop one column'] },
      ] },
      { exam: 'Define dummy variables, show the gender table, explain the dummy-variable trap and why k − 1 columns are kept, and give the get_dummies(drop_first=True) code.' },
    ],
    terms: [['Dummy variable', '0/1 indicator for a category.'], ['Dummy-variable trap', 'Perfect multicollinearity from keeping all k dummies.'], ['Reference category', 'The dropped category.']],
    exam: 'Explain dummy variables and the dummy-variable trap with an example and code.',
    revise: ['0/1 per category', 'k − 1 columns', 'drop_first=True'],
  },

  'fds.u5.model-dev': {
    oneLine: 'Developing a regression model: load data, choose X and y, split train/test (e.g. 75/25), fit LinearRegression on training data, predict on test data, read intercept_ and coef_, and evaluate with R², MAE, MSE, RMSE.',
    blocks: [
      { def: "Developing a regression model", text: "The end-to-end process of **preparing data, training a regression model on part of it, and testing it on unseen data**. Case study: predict **Sales** from TV, Radio and Newspaper advertising budgets (Advertising.csv)." },
      { img: 'fds-train-test' },
      { steps: [
        '**Load and inspect** the data (head(), info()); handle missing values, encode categories, check multicollinearity.',
        '**Separate** features X (TV, Radio, Newspaper) and target y (Sales).',
        '**Split** into training (75 %) and testing (25 %) sets with train_test_split; random_state fixes the split.',
        '**Fit** LinearRegression on the training set — it learns the intercept and coefficients.',
        '**Predict** on the test set and **evaluate** with R², MAE, MSE, RMSE. Never train on the test set.',
      ] },
      { code: `import numpy as np, pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import r2_score, mean_squared_error, mean_absolute_error

df = pd.read_csv("Advertising.csv")
X = df[["TV", "Radio", "Newspaper"]]
y = df["Sales"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)

lin_reg = LinearRegression()
lin_reg.fit(X_train, y_train)
pred = lin_reg.predict(X_test)
print(lin_reg.intercept_, lin_reg.coef_)
print("MAE:", mean_absolute_error(y_test, pred))
print("MSE:", mean_squared_error(y_test, pred))
print("RMSE:", np.sqrt(mean_squared_error(y_test, pred)))
print("R2:", r2_score(y_test, pred))          # about 0.85 on the slide` },
      { h: 'Worked example (Class Test II, question 7a): study hours vs marks' },
      'Question: Develop a linear regression model and evaluate its performance with MAE, MSE and RMSE for the data: S1 (1 h, 35), S2 (2, 40), S3 (3, 50), S4 (4, 55), S5 (5, 65). (3M)',
      { steps: [
        'Means: x̄ = (1 + 2 + 3 + 4 + 5)/5 = **3**; ȳ = (35 + 40 + 50 + 55 + 65)/5 = 245/5 = **49**.',
        'Deviations: dx = −2, −1, 0, 1, 2; dy = −14, −9, 1, 6, 16.',
        'Σdx·dy = 28 + 9 + 0 + 6 + 32 = **75**; Σdx² = 4 + 1 + 0 + 1 + 4 = **10**.',
        'Slope β₁ = 75/10 = **7.5**; intercept β₀ = 49 − 7.5 × 3 = **26.5**.',
        'Model: **ŷ = 26.5 + 7.5x** (each extra study hour adds 7.5 marks).',
      ] },
      { table: { head: ['Student', 'x', 'y', 'ŷ = 26.5 + 7.5x', 'e = y − ŷ', '|e|', 'e²'], rows: [['S1', '1', '35', '34.0', '1.0', '1.0', '1.00'], ['S2', '2', '40', '41.5', '−1.5', '1.5', '2.25'], ['S3', '3', '50', '49.0', '1.0', '1.0', '1.00'], ['S4', '4', '55', '56.5', '−1.5', '1.5', '2.25'], ['S5', '5', '65', '64.0', '1.0', '1.0', '1.00'], ['**Total**', '', '', '', '0', '**6.0**', '**7.50**']] } },
      { ul: ['**MAE** = Σ|e|/n = 6/5 = **1.2 marks**.', '**MSE** = Σe²/n = 7.5/5 = **1.5 marks²**.', '**RMSE** = √1.5 = **1.22 marks**.', '(R² = 1 − SSE/SST = 1 − 7.5/570 = **0.987**: the line explains 98.7 % of the variation.)', '**Interpretation**: predictions are off by only about 1.2 marks on average — a very good fit.'] },
      { img: 'fds-regression-ct' },
      { code: `import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, mean_squared_error
x = np.array([1, 2, 3, 4, 5]).reshape(-1, 1); y = np.array([35, 40, 50, 55, 65])
m = LinearRegression().fit(x, y)
print(m.intercept_, m.coef_)          # 26.5 [7.5]
p = m.predict(x)
mse = mean_squared_error(y, p)
print(mean_absolute_error(y, p), mse, np.sqrt(mse))   # 1.2 1.5 1.2247` },
      { exam: 'Write the steps (load, X/y, split, fit, predict, evaluate) with sklearn code; for a numerical, show the means, deviation table, slope and intercept, prediction table with residuals, then MAE, MSE, RMSE (and R²) with a one-line interpretation.' },
    ],
    terms: [['train_test_split', 'Divide data into training and testing sets.'], ['coef_ / intercept_', 'Learned slope(s) and intercept.']],
    exam: 'Steps and code to develop and evaluate a regression model; solve the study-hours numerical.',
    revise: ['Load → X, y → split → fit → predict → evaluate', 'ŷ = 26.5 + 7.5x', 'MAE 1.2, MSE 1.5, RMSE 1.22'],
  },

  'fds.u5.metrics': {
    oneLine: 'Regression models are evaluated on test data with R² (share of variation explained, higher is better) and the error measures MAE, MSE and RMSE (lower is better; MAE and RMSE are in the target’s units).',
    blocks: [
      { def: "Evaluating regression performance", text: "Measuring **how close the predicted values ŷ are to the actual values y** on unseen (test) data. Several metrics are used because each emphasises a different aspect of error." },
      { h: '1. R-squared (coefficient of determination)' },
      { formula: 'R² = 1 − SSE/SST = 1 − Σ(y − ŷ)² / Σ(y − ȳ)²' },
      'Proportion of the variation in y explained by the model, compared with always predicting the mean. **R² = 1** perfect; **0** no better than the mean; can be negative on test data. R² = 0.90 → 90 % of variation explained (not "90 % accuracy").',
      { h: '2. Mean Squared Error (MSE)' },
      { formula: 'MSE = (1/n) Σ(y − ŷ)²' },
      'Average **squared** error; penalises large errors heavily; in squared units. Lower is better.',
      { h: '3. Mean Absolute Error (MAE)' },
      { formula: 'MAE = (1/n) Σ|y − ŷ|' },
      'Average **absolute** error in the **same units** as y; less affected by a few large errors.',
      { h: '4. Root Mean Squared Error (RMSE)' },
      { formula: 'RMSE = √MSE' },
      'Error in the **original units**, but still penalises large errors more than MAE.',
      { h: 'Worked example' },
      { table: { head: ['Actual y', 'Predicted ŷ', 'e', '|e|', 'e²'], rows: [['50', '48', '2', '2', '4'], ['60', '63', '−3', '3', '9'], ['75', '72', '3', '3', '9'], ['**Total**', '', '', '**8**', '**22**']] } },
      { ul: ['MAE = 8/3 = **2.67**; MSE = 22/3 = **7.33**; RMSE = √7.33 = **2.71**.', 'ȳ = 185/3 = 61.67; SST = 136.1 + 2.8 + 177.8 = 316.67; R² = 1 − 22/316.67 = **0.93**.'] },
      { table: { head: ['Metric', 'Ideal', 'Units', 'Key point'], rows: [['R²', '1', 'None', 'Variation explained vs mean'], ['MSE', '0', 'Squared', 'Strong penalty for big errors'], ['MAE', '0', 'Same as y', 'Typical absolute error'], ['RMSE', '0', 'Same as y', 'Sensitive to large errors']] } },
      { sim: 'fds-metrics' },
      { exam: 'Define each metric with its formula, meaning, units and ideal value; solve a small table for all four and interpret.' },
      { h: 'Class-test-style practice' },
      { example: '**Q. Actual marks 50, 60, 70; predicted 52, 57, 68. Compute MAE, MSE and RMSE. (3M)** Errors −2, 3, 2 → MAE = 7/3 = **2.33**; MSE = (4 + 9 + 4)/3 = **5.67**; RMSE = √5.67 = **2.38**.' },
    ],
    terms: [['R²', 'Share of variance explained.'], ['MAE', 'Mean absolute error.'], ['MSE', 'Mean squared error.'], ['RMSE', 'Square root of MSE.']],
    exam: 'Formulas and interpretation of R², MSE, MAE, RMSE with a worked example.',
    revise: ['R² = 1 − SSE/SST (high good)', 'MAE = mean|e|; MSE = mean e²; RMSE = √MSE (low good)'],
  },

  'fds.u5.polynomial': {
    oneLine: 'Polynomial regression fits a curve by adding powers of x (x², x³, …) as features and then fitting a linear model; higher degree fits curvature but can overfit.',
    blocks: [
      { def: "Polynomial regression", text: "A regression method that models a **non-linear relationship between x and y** by creating **powers of the input** (x, x², …, x^d) and fitting a linear model on them. It is still **linear in the coefficients**, so least squares works." },
      { formula: 'ŷ = β₀ + β₁x + β₂x² + … + β_d x^d' },
      { ul: ['**Degree d** controls complexity: d = 1 is a straight line; higher d fits curvature.', 'Too high a degree **overfits** (fits noise, poor on new data, extrapolates badly); choose d by validation.', 'Example: x = 2 with degree 6 gives features 2, 4, 8, 16, 32, 64.'] },
      { h: 'Steps' },
      { steps: ['Create the feature matrix (x, x², …, x^d) with **PolynomialFeatures**.', 'Fit **LinearRegression** on the transformed training features.', 'Transform new inputs with the same transformer and predict.', 'Plot points and the fitted curve; check test error.'] },
      { code: `import pandas as pd, matplotlib.pyplot as plt
from sklearn.preprocessing import PolynomialFeatures
from sklearn.linear_model import LinearRegression
data = pd.DataFrame({"X": range(1, 11), "y": [9, 10, 12, 16, 22, 28, 40, 58, 102, 200]})
X, y = data[["X"]], data["y"]
poly = PolynomialFeatures(degree=6, include_bias=False)
Xp = poly.fit_transform(X)
model = LinearRegression().fit(Xp, y)
plt.scatter(X["X"], y, color="red")
plt.plot(X["X"], model.predict(Xp), color="blue")
plt.title("Polynomial Regression"); plt.show()` },
      { img: 'fds-poly' },
      { compare: [
        { title: 'Linear regression', items: ['Straight line', 'Underfits curved data', 'Simple, easy to interpret'] },
        { title: 'Polynomial regression', items: ['Curve via x², x³, …', 'Fits curvature', 'Risk of overfitting at high degree'] },
      ] },
      { exam: 'Define polynomial regression with its equation, explain degree and overfitting, give the steps and the PolynomialFeatures code with the plot.' },
      { h: 'Class-test-style practice' },
      { example: '**Q. A scatter of engine speed vs fuel consumption is U-shaped. Which regression would you use and why? (2M)** Polynomial regression (degree 2): a straight line cannot follow a U-shape; adding x² lets the model fit the curve while still using least squares.' },
    ],
    terms: [['Degree', 'Highest power of x used.'], ['Overfitting', 'Fitting noise; poor generalisation.']],
    exam: 'Explain polynomial regression, degree and overfitting, with code.',
    revise: ['Add x², x³ … then linear regression', 'PolynomialFeatures(degree=d)', 'High degree → overfit'],
  },

  'fds.u5.logistic': {
    oneLine: 'Logistic regression is a supervised classification model that passes a linear score through the sigmoid to get a probability (0–1) and applies a threshold (0.5). Types: binary, multinomial (unordered classes) and ordinal (ordered classes).',
    blocks: [
      { h: 'Regression models for classification' },
      'Classification predicts a **categorical label**. **Binary**: two classes (pass/fail, spam/not spam). **Multiclass**: more than two (politics/sports/business; banana/apple/orange). Other classifiers: KNN, decision tree, random forest, SVM, Naive Bayes.',
      { def: "Logistic regression", text: "A **supervised, probabilistic classification algorithm** that estimates the **probability that an observation belongs to a class**. It models the **log-odds** of the positive class as a linear function of the predictors and converts it to a probability with the **sigmoid function**." },
      { formula: 'z = β₀ + β₁x₁ + … + βₚxₚ      p = σ(z) = 1 / (1 + e^(−z))      log(p / (1 − p)) = z' },
      { img: 'fds-logcurve' },
      { ul: ['**Odds** = p/(1 − p); **logit** = log of the odds, which is linear in the predictors.', 'The **sigmoid** maps any real z into (0, 1), S-shaped, p = 0.5 at z = 0.', '**Decision rule**: predict class 1 if p ≥ threshold (usually 0.5), else class 0.', 'Example: z = 2 → p = 1/(1 + e^(−2)) = **0.88** → class 1; z = −2 → p = 0.12 → class 0.'] },
      { img: 'fds-sigmoid' },
      { h: 'Characteristics' },
      { ul: ['**Target**: binary in ordinary logistic regression; extensions handle more classes.', '**Predictors**: numeric or encoded categorical; avoid multicollinearity.', '**Estimation**: **maximum likelihood** (minimise log loss), not OLS.', '**Threshold** converts probability to class; 0.5 is common but can be changed.', '**Evaluation**: accuracy, concordance, KS statistic (banking, insurance).'] },
      { h: 'Types of logistic regression' },
      { img: 'fds-logistic-types' },
      { table: { head: ['Type', 'Target', 'Example'], rows: [['**Binary**', 'Exactly two classes', 'Pass/fail, spam/not spam, diabetic/non-diabetic'], ['**Multinomial**', 'Three or more **unordered** classes (softmax)', 'News: politics, sports, entertainment; transport mode: bus, car, train'], ['**Ordinal**', 'Three or more **ordered** classes', 'Satisfaction low/medium/high; rating poor/average/good/excellent']] } },
      { h: 'Choosing the type of logistic regression (Class Test II, question 6b)' },
      'Question: Select the appropriate type of logistic regression for the following and justify with examples: (i) predicting whether an email is spam or not spam, (ii) classifying a news article into sports, politics or entertainment, (iii) predicting customer satisfaction as low, medium or high. (4M)',
      { table: { head: ['Scenario', 'Type', 'Justification'], rows: [
        ['(i) Spam or not spam', '**Binary logistic regression**', 'Only **two** possible outcomes (1 = spam, 0 = not spam). One sigmoid gives P(spam); if ≥ 0.5 → spam. Features: number of links, words like "free", "winner", sender reputation.'],
        ['(ii) Sports / politics / entertainment', '**Multinomial logistic regression**', '**Three classes with no natural order** — sports is not "greater" than politics. The model gives a probability for each class (softmax) and picks the highest, e.g. P(sports) = 0.7, P(politics) = 0.2, P(entertainment) = 0.1 → sports.'],
        ['(iii) Low / medium / high satisfaction', '**Ordinal logistic regression**', '**Three classes with a natural order** (low < medium < high). Ordinal regression uses this order through cumulative probabilities P(≤ low), P(≤ medium), so it respects that "medium" lies between "low" and "high".'],
      ] } },
      { h: 'Advantages and disadvantages' },
      { compare: [
        { title: 'Advantages', items: ['Easy to implement and interpret (odds)', 'Gives a probability for every observation', 'Fast; works well for linearly separable classes'] },
        { title: 'Disadvantages', items: ['Assumes a linear log-odds boundary', 'Unstable with correlated predictors', 'Can overfit with many irrelevant features'] },
      ] },
      { table: { head: ['', 'Linear regression', 'Logistic regression'], rows: [['Target', 'Continuous', 'Class label'], ['Output', 'Any number', 'Probability 0–1, then class'], ['Function', 'Straight line', 'Sigmoid of a linear score'], ['Fitting', 'Least squares', 'Maximum likelihood'], ['Metrics', 'R², MSE, MAE, RMSE', 'Accuracy, precision, recall']] } },
      { h: 'Implementing logistic regression with scikit-learn' },
      { code: `import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score
diabetes = pd.read_csv("diabetes.csv")
X = diabetes[["pregnant", "insulin", "bmi", "age", "glucose", "bp", "pedigree"]]
y = diabetes["label"]                         # 1 = diabetic, 0 = not
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=1)
logreg = LogisticRegression(solver="lbfgs", max_iter=1000)
logreg.fit(X_train, y_train)
pred = logreg.predict(X_test)
print("Accuracy:", accuracy_score(y_test, pred))
print(logreg.predict_proba(X_test)[:, 1])    # probability of being diabetic` },
      { exam: 'Define logistic regression, write the sigmoid and logit, draw the S-curve with the 0.5 threshold, list characteristics, the three types with examples, advantages/disadvantages, linear vs logistic, and the sklearn code.' },
    ],
    terms: [['Sigmoid', '1/(1 + e^(−z)), maps to (0, 1).'], ['Log-odds (logit)', 'log(p/(1 − p)).'], ['Threshold', 'Cut-off for class 1, usually 0.5.']],
    exam: 'Explain logistic regression, sigmoid, types (binary, multinomial, ordinal) with justification, and code.',
    revise: ['p = 1/(1 + e^(−z))', 'Binary 2 classes; multinomial unordered; ordinal ordered', 'Spam → binary; news → multinomial; satisfaction → ordinal'],
  },

  'fds.u5.pca': {
    oneLine: 'Unsupervised learning finds structure without labels; dimensionality reduction keeps fewer features. PCA turns correlated features into uncorrelated principal components ordered by variance: centre → covariance → eigenvalues/eigenvectors → keep top k → project.',
    blocks: [
      { def: "Unsupervised learning", text: "Learning **patterns, structures or groups in data without target labels**. Example: customers C1 (22, ₹25,000, spending 80), C3 (45, ₹80,000, 20)… can be grouped into young high-spenders and older low-spenders without being told the groups." },
      { img: 'fds-unsupervised' },
      { ul: ['**Dimensionality reduction**: represent data with fewer features.', '**Clustering**: group similar observations.', '**Association rules**: items bought together.'] },
      { def: "Dimensionality reduction", text: "Reducing the **number of features** while keeping as much useful information as possible. High-dimensional data is sparse and expensive (**curse of dimensionality**)." },
      { ul: ['Easier visualisation (2-D/3-D plots).', 'Less storage, computation and noise; reduces overfitting.', '**Feature selection** keeps a subset of original features; **feature extraction** creates new ones (PCA).', 'Techniques: **PCA**, NMF (non-negative matrix factorisation), LLE (locally linear embedding), Isomap.'] },
      { def: "Principal Component Analysis (PCA)", text: "An **unsupervised linear feature-extraction** method that transforms correlated variables into a smaller set of **uncorrelated principal components (PCs)**, ordered so that **PC1 captures the maximum variance**, PC2 the maximum remaining variance orthogonal to PC1, and so on." },
      { formula: 'PCᵢ = w₁x₁ + w₂x₂ + … + wₚxₚ   (weights = eigenvector of the covariance matrix)' },
      { img: 'fds-pca' },
      { h: 'Steps to perform PCA' },
      { steps: [
        '**Standardise / centre** the data: subtract each feature’s mean (and divide by SD if scales differ).',
        'Compute the **covariance matrix** of the features.',
        'Find the **eigenvalues and eigenvectors** of the covariance matrix (Sv = λv). Eigenvalue = variance captured; eigenvector = direction.',
        '**Sort** eigenvalues in decreasing order and choose the **top k** eigenvectors (by cumulative explained variance).',
        '**Project** the centred data onto them: Z = X_c · W → the new k-dimensional data.',
      ] },
      { h: 'Worked example (10 rows, 3 features)' },
      { table: { head: ['', 'X1', 'X2', 'X3'], rows: [['X1', '2.32', '1.61', '−0.43'], ['X2', '1.61', '2.50', '−1.28'], ['X3', '−0.43', '−1.28', '7.88']] } },
      'Eigenvalues: **8.27, 3.68, 0.75**. The first two capture (8.27 + 3.68)/12.70 = **94.1 %** of the variance, so 3 features are reduced to 2 PCs (10 × 3 → 10 × 2).',
      { code: `import numpy as np
from sklearn.decomposition import PCA
X = np.array([[7,4,3],[4,1,8],[6,3,5],[8,6,1],[8,5,7],[7,2,9],[5,3,3],[9,5,8],[7,4,5],[8,2,2]], float)
Xc = X - X.mean(axis=0)                     # 1. centre
S = np.cov(Xc, rowvar=False)                # 2. covariance
vals, vecs = np.linalg.eigh(S)              # 3. eigen-decomposition
order = np.argsort(vals)[::-1]              # 4. sort, keep top 2
W = vecs[:, order[:2]]
Z = Xc @ W                                  # 5. project
pca = PCA(n_components=2); Z2 = pca.fit_transform(X)
print(pca.explained_variance_ratio_)        # [0.651 0.290]` },
      { h: 'How PCA reduces dimensionality (Class Test II, question 3)' },
      'Question: How does PCA help in reducing the dimensionality of a dataset? (2M)',
      { ul: ['PCA finds new axes (**principal components**) along the directions of **maximum variance**; they are combinations of the original, often correlated, features and are uncorrelated with each other.', 'The components are ranked by eigenvalue (variance captured); most information sits in the **first few PCs**.', 'We **keep only the top k components** (e.g. those explaining 90–95 % of variance) and drop the rest, so **p features become k < p features** with little information lost — e.g. 3 features → 2 PCs keeping 94 % of the variance.'] },
      { exam: 'Define unsupervised learning and dimensionality reduction (benefits, techniques), define PCA, list the five steps, solve or describe the example with eigenvalues and explained variance, and give the sklearn code.' },
    ],
    terms: [['Principal component', 'New uncorrelated axis of maximum variance.'], ['Eigenvalue', 'Variance captured by a component.'], ['Explained variance ratio', 'Eigenvalue ÷ sum of eigenvalues.']],
    exam: 'Explain dimensionality reduction and PCA with steps and an example; explain how PCA reduces dimensions.',
    revise: ['Centre → covariance → eigen → sort → project', 'PC1 max variance; PCs uncorrelated', 'Keep top k (94 % with 2 of 3)'],
  },

  'fds.u5.num-clusters': {
    oneLine: 'Clustering groups similar points using distance (Euclidean, Manhattan, Minkowski). The number of clusters k is chosen by the elbow method (bend in the WCSS curve) or the silhouette method (highest average silhouette score).',
    blocks: [
      { def: "Clustering", text: "**Unsupervised grouping of data points** so that points in the same cluster are more similar to each other than to points in other clusters. Applications: Netflix/Amazon recommendations, image segmentation, patient grouping, social-network communities, anomaly detection, customer segmentation." },
      { h: 'Distance (similarity) measures' },
      { formula: 'Euclidean d = √Σ(xᵢ − yᵢ)²     Manhattan d = Σ|xᵢ − yᵢ|     Minkowski d = (Σ|xᵢ − yᵢ|^p)^(1/p)' },
      { example: 'x = (2, 5), y = (5, 9): Euclidean = √(3² + 4²) = **5**; Manhattan = 3 + 4 = **7**. Minkowski with p = 1 → Manhattan, p = 2 → Euclidean.' },
      { def: "Finding the number of clusters", text: "Choosing **k** (k-means needs it in advance). The two methods are the **elbow method** and the **silhouette method**." },
      { h: '1. Elbow method' },
      { formula: 'WCSS = Σ over clusters Σ over points ‖x − μⱼ‖²   (within-cluster sum of squares / inertia)' },
      { img: 'fds-wcss' },
      { steps: ['Run k-means for k = 1, 2, …, 10.', 'Record the WCSS for each k.', 'Plot k (x-axis) against WCSS (y-axis).', 'Choose k at the **elbow**, where the curve stops falling sharply (slide: k = 5).'] },
      { img: 'elbow' },
      'WCSS always decreases as k increases, so we pick the point of **diminishing returns**, not the minimum.',
      { h: '2. Silhouette method' },
      { formula: 's(i) = (b(i) − a(i)) / max(a(i), b(i))' },
      { img: 'fds-silhouette' },
      { ul: ['**a(i)**: average distance from point i to the other points in its **own** cluster (cohesion).', '**b(i)**: lowest average distance from i to the points of **another** cluster (nearest neighbour cluster).', 'Range **−1 to +1**: near +1 well clustered; near 0 on a boundary; negative probably in the wrong cluster.', 'Compute the average silhouette for each k ≥ 2 and choose the **highest** (slide peak at k = 3).', 'Example: a = 2, b = 5 → s = 3/5 = **0.6**; a = 5, b = 2 → s = **−0.6**.'] },
      { img: 'fds-silhouette-plot' },
      { code: `from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score
for k in range(2, 11):
    km = KMeans(n_clusters=k, random_state=0, n_init=10)
    labels = km.fit_predict(X)
    print(k, km.inertia_, silhouette_score(X, labels))   # inertia_ = WCSS` },
      { compare: [
        { title: 'Elbow', items: ['Uses WCSS (squared distance to centroid)', 'Look for the bend', 'Lower WCSS = tighter clusters', 'Elbow can be unclear'] },
        { title: 'Silhouette', items: ['Uses own vs nearest cluster distances', 'Pick the maximum score', 'Higher = better separated', 'More computation'] },
      ] },
      { exam: 'Define clustering and distance measures (with a small calculation), then the elbow method (WCSS formula, steps, graph) and the silhouette method (formula, a(i), b(i), range, graph), and compare them.' },
    ],
    terms: [['WCSS / inertia', 'Sum of squared distances to cluster centroids.'], ['Silhouette', '(b − a)/max(a, b), from −1 to +1.']],
    exam: 'Distance measures; elbow and silhouette methods with formulas and graphs.',
    revise: ['Euclidean, Manhattan, Minkowski', 'Elbow: bend in k vs WCSS', 'Silhouette: max of (b − a)/max(a, b)'],
  },

  'fds.u5.kmeans': {
    oneLine: 'K-means partitions data into k clusters: choose k initial centroids, assign each point to the nearest centroid, recompute centroids as means, repeat until assignments stop changing.',
    blocks: [
      { def: "K-means clustering", text: "A **partitioning (centroid-based) clustering algorithm** that divides unlabelled data into **k distinct clusters**, each represented by its **centroid (mean)**. It minimises the total squared Euclidean distance (WCSS) of points to their cluster centroids." },
      { img: 'fds-clustering' },
      { img: 'fds-ctypes' },
      { table: { head: ['Type of clustering', 'Example algorithm', 'Principle'], rows: [['Partitioning', 'K-means', 'Assign points to centroids'], ['Hierarchical', 'Agglomerative / divisive', 'Merge or split groups'], ['Density-based', 'DBSCAN', 'Dense regions and noise'], ['Spectral', 'Spectral clustering', 'Graph similarity and eigenvectors']] } },
      { h: 'Algorithm' },
      { steps: ['Choose the number of clusters **k** and **k initial centroids** (random points or k-means++).', 'Compute the distance of every point to each centroid and **assign it to the nearest** centroid.', '**Recompute each centroid** as the mean of the points assigned to it.', '**Repeat** steps 2–3 until assignments (centroids) no longer change or a maximum number of iterations is reached.'] },
      { img: 'fds-kmeans' },
      { img: 'fds-kmeans-converged' },
      { h: 'Worked example (Class Test II, question 7b): K = 3' },
      'Question: Implement partitioning of the data using k-means clustering, assuming K = 3: P1 (2, 3), P2 (3, 3), P3 (3, 4), P4 (8, 7), P5 (9, 8), P6 (8, 9). (4M)',
      'Choose initial centroids **C1 = P1 (2, 3), C2 = P4 (8, 7), C3 = P5 (9, 8)**. Use Euclidean distance, e.g. d(P2, C2) = √((3 − 8)² + (3 − 7)²) = √41 = 6.40.',
      { h: 'Iteration 1' },
      { table: { head: ['Point', 'd to C1 (2, 3)', 'd to C2 (8, 7)', 'd to C3 (9, 8)', 'Cluster'], rows: [['P1 (2, 3)', '**0**', '7.21', '8.60', 'C1'], ['P2 (3, 3)', '**1.00**', '6.40', '7.81', 'C1'], ['P3 (3, 4)', '**1.41**', '5.83', '7.21', 'C1'], ['P4 (8, 7)', '7.21', '**0**', '1.41', 'C2'], ['P5 (9, 8)', '8.60', '1.41', '**0**', 'C3'], ['P6 (8, 9)', '8.49', '2.00', '**1.41**', 'C3']] } },
      'New centroids: C1 = mean(P1, P2, P3) = ((2 + 3 + 3)/3, (3 + 3 + 4)/3) = **(2.67, 3.33)**; C2 = P4 = **(8, 7)**; C3 = mean(P5, P6) = **(8.5, 8.5)**.',
      { h: 'Iteration 2' },
      { table: { head: ['Point', 'd to C1 (2.67, 3.33)', 'd to C2 (8, 7)', 'd to C3 (8.5, 8.5)', 'Cluster'], rows: [['P1', '**0.75**', '7.21', '8.51', 'C1'], ['P2', '**0.47**', '6.40', '7.78', 'C1'], ['P3', '**0.75**', '5.83', '7.11', 'C1'], ['P4', '6.47', '**0**', '1.58', 'C2'], ['P5', '7.87', '1.41', '**0.71**', 'C3'], ['P6', '7.78', '2.00', '**0.71**', 'C3']] } },
      'No point changes cluster, so the centroids stay the same → **converged**.',
      { table: { head: ['Final cluster', 'Points', 'Centroid'], rows: [['C1', 'P1, P2, P3', '(2.67, 3.33)'], ['C2', 'P4', '(8, 7)'], ['C3', 'P5, P6', '(8.5, 8.5)']] } },
      { img: 'fds-kmeans-ct' },
      { note: 'K-means results depend on the initial centroids; state the ones you chose. Starting from P1, P3 and P6, P4 would join P5 and P6 instead.' },
      { h: 'Python implementation' },
      { code: `import pandas as pd, matplotlib.pyplot as plt
from sklearn.cluster import KMeans
data = pd.DataFrame({"X": [2, 3, 3, 8, 9, 8], "Y": [3, 3, 4, 7, 8, 9]})
km = KMeans(n_clusters=3, init=[[2, 3], [8, 7], [9, 8]], n_init=1)
labels = km.fit_predict(data)
print(labels, km.cluster_centers_)
plt.scatter(data.X, data.Y, c=labels, marker="*"); plt.show()` },
      { sim: 'fds-kmeans' },
      { compare: [
        { title: 'Advantages', items: ['Simple, fast, scales to large data', 'Works well for compact, spherical clusters', 'Easy to interpret centroids'] },
        { title: 'Disadvantages', items: ['k must be chosen in advance', 'Sensitive to initial centroids and outliers', 'Needs scaled features; fails on non-convex shapes'] },
      ] },
      { exam: 'Define k-means, write the four steps, then for a numerical: state initial centroids, give a distance table per iteration, recompute centroids each time, stop when nothing changes, and present the final clusters; end with advantages and disadvantages.' },
    ],
    terms: [['Centroid', 'Mean point of a cluster.'], ['Convergence', 'Assignments stop changing.'], ['k-means++', 'Smarter initial centroid selection.']],
    exam: 'K-means algorithm, a full worked numerical with distance tables, code, pros and cons.',
    revise: ['Initialise → assign → update → repeat', 'CT: {P1, P2, P3}, {P4}, {P5, P6}', 'Centroids (2.67, 3.33), (8, 7), (8.5, 8.5)'],
  },

  'fds.u5.hierarchical': {
    oneLine: 'Hierarchical clustering builds a tree of nested clusters (dendrogram): agglomerative merges the closest clusters bottom-up; divisive splits top-down. Cut the dendrogram to get k clusters.',
    blocks: [
      { def: "Hierarchical clustering", text: "A clustering method that **builds a hierarchy of nested clusters** shown as a tree called a **dendrogram**. k need not be known beforehand: **cut the dendrogram** at a chosen height to get the clusters. Used for customer purchase patterns, document organisation and pattern recognition." },
      { img: 'fds-agglo' },
      { h: '1. Agglomerative clustering (bottom-up)' },
      { steps: ['Treat each observation as its own cluster.', 'Compute the distance between every pair of clusters and **merge the closest pair**.', 'Update the distances between the new cluster and the others using a **linkage** criterion.', 'Repeat until one cluster remains (or k clusters); record each merge height in the dendrogram.'] },
      { table: { head: ['Linkage', 'Distance between clusters'], rows: [['Single', 'Minimum distance between members'], ['Complete', 'Maximum distance'], ['Average', 'Mean pairwise distance'], ['Ward', 'Smallest increase in within-cluster variance']] } },
      { h: 'Worked example: 18, 22, 25, 27, 42, 43 (single linkage)' },
      { table: { head: ['', '18', '22', '25', '27', '42', '43'], rows: [['18', '0', '4', '7', '9', '24', '25'], ['22', '4', '0', '3', '5', '20', '21'], ['25', '7', '3', '0', '2', '17', '18'], ['27', '9', '5', '2', '0', '15', '16'], ['42', '24', '20', '17', '15', '0', '1'], ['43', '25', '21', '18', '16', '1', '0']] } },
      { table: { head: ['Step', 'Closest clusters', 'Distance', 'New cluster'], rows: [['1', '42 and 43', '1', '{42, 43}'], ['2', '25 and 27', '2', '{25, 27}'], ['3', '22 and {25, 27}', '3', '{22, 25, 27}'], ['4', '18 and {22, 25, 27}', '4', '{18, 22, 25, 27}'], ['5', '{18, 22, 25, 27} and {42, 43}', '15', 'All six']] } },
      'Cutting the dendrogram between heights 4 and 15 gives **two clusters**: {18, 22, 25, 27} and {42, 43}.',
      { img: 'fds-dendrogram-steps' },
      { code: `import numpy as np, matplotlib.pyplot as plt
from scipy.cluster.hierarchy import linkage, dendrogram
from sklearn.cluster import AgglomerativeClustering
X = np.array([18, 22, 25, 27, 42, 43]).reshape(-1, 1)
Z = linkage(X, method="single")
dendrogram(Z, labels=X.ravel().astype(str)); plt.show()
print(AgglomerativeClustering(n_clusters=2, linkage="single").fit_predict(X))` },
      { img: 'fds-dendrogram-plot' },
      { h: '2. Divisive clustering (top-down)' },
      'Start with **all observations in one cluster** and repeatedly **split** a cluster into smaller ones until each point is alone or a stopping rule is met — the reverse of agglomerative.',
      { table: { head: ['Agglomerative', 'Divisive'], rows: [['Bottom-up: start with single points', 'Top-down: start with one cluster'], ['Repeatedly merge the closest groups', 'Repeatedly split a group'], ['Linkage decides the merges', 'Splitting criterion decides'], ['More common', 'Computationally heavier']] } },
      { compare: [
        { title: 'Advantages', items: ['No need to fix k in advance', 'Dendrogram shows nested structure', 'Easy to interpret'] },
        { title: 'Disadvantages', items: ['Slow for large data (distance matrix)', 'Merges/splits cannot be undone', 'Sensitive to noise and linkage choice'] },
      ] },
      { exam: 'Define hierarchical clustering and the dendrogram, give agglomerative steps and linkage types, solve a 1-D single-linkage example with the distance matrix and merge table, describe divisive clustering and compare the two.' },
    ],
    terms: [['Dendrogram', 'Tree of merges/splits with heights.'], ['Linkage', 'Rule for distance between clusters.']],
    exam: 'Agglomerative and divisive clustering, linkage, dendrogram and a worked example.',
    revise: ['Bottom-up merge vs top-down split', 'Single, complete, average, Ward', '18…43 → {18, 22, 25, 27} and {42, 43}'],
  },

  'fds.u5.dbscan': {
    oneLine: 'DBSCAN groups points in dense regions using ε (neighbourhood radius) and MinPts; points are core, border or noise. It finds clusters of any shape, detects outliers and does not need k.',
    blocks: [
      { def: "DBSCAN", text: "**Density-Based Spatial Clustering of Applications with Noise**: groups points that lie in **dense, connected regions** and marks isolated points as **noise**. It finds **arbitrarily shaped** clusters and does **not need k** in advance." },
      { h: 'Parameters' },
      { ul: ['**ε (eps)**: maximum radius of a point’s neighbourhood.', '**MinPts (min_samples)**: minimum number of points (including itself) within ε for a region to be dense.'] },
      { h: 'Types of points' },
      { table: { head: ['Point', 'Definition'], rows: [['**Core point**', 'Has at least MinPts points within ε'], ['**Border point**', 'Fewer than MinPts neighbours but lies within ε of a core point'], ['**Noise point**', 'Neither core nor border; outlier (label −1)']] } },
      { h: 'Algorithm' },
      { steps: ['Pick an unvisited point and find its ε-neighbours.', 'If it has ≥ MinPts neighbours, it is a core point: start a new cluster and expand it by adding all density-reachable points (neighbours of core points).', 'If not, mark it as noise for now (it may later become a border point).', 'Repeat until every point is visited.'] },
      { code: `from sklearn.datasets import make_moons
from sklearn.cluster import DBSCAN
import matplotlib.pyplot as plt
X, _ = make_moons(n_samples=300, noise=0.08)
labels = DBSCAN(eps=0.2, min_samples=5).fit_predict(X)   # -1 = noise
plt.scatter(X[:, 0], X[:, 1], c=labels, cmap="plasma"); plt.title("DBSCAN Clustering"); plt.show()` },
      { img: 'fds-dbscan' },
      { compare: [
        { title: 'Advantages', items: ['Finds clusters of any shape (moons, rings)', 'Detects noise/outliers explicitly', 'No need to choose k'] },
        { title: 'Disadvantages', items: ['Sensitive to ε and MinPts', 'Struggles when clusters have different densities', 'Distances less meaningful in high dimensions'] },
      ] },
      { table: { head: ['', 'K-means', 'DBSCAN'], rows: [['Needs k?', 'Yes', 'No'], ['Cluster shape', 'Compact, spherical', 'Any shape'], ['Outliers', 'Forced into a cluster', 'Labelled noise'], ['Parameters', 'k', 'ε, MinPts']] } },
      { exam: 'Define DBSCAN, explain ε and MinPts, core/border/noise points, the algorithm steps, code with the two-moons plot, advantages/disadvantages and a comparison with k-means.' },
      { h: 'Class-test-style practice' },
      { example: '**Q. GPS points of delivery stops form curved road-shaped groups with a few stray points. Which clustering algorithm would you use and why? (2M)** DBSCAN: it follows dense, arbitrarily shaped groups, does not need k, and labels the stray points as noise — k-means would force them into round clusters.' },
    ],
    terms: [['ε', 'Neighbourhood radius.'], ['MinPts', 'Minimum points for a dense region.'], ['Noise', 'Points not in any cluster (−1).']],
    exam: 'DBSCAN parameters, point types, algorithm, code and comparison with k-means.',
    revise: ['ε and MinPts', 'Core, border, noise', 'Any shape, no k, finds outliers'],
  },

  'fds.u5.spectral': {
    oneLine: 'Spectral clustering builds a similarity graph of the points, forms the graph Laplacian, uses its eigenvectors as a new representation and clusters that (with k-means) — good for non-convex shapes.',
    blocks: [
      { def: "Spectral clustering", text: "A **graph-based clustering technique** that represents points as nodes of a **similarity graph**, computes the **eigenvectors of the graph Laplacian** to get a low-dimensional embedding, and then clusters that embedding (usually with k-means). It works well for **complex, non-convex** groups where centroid distance fails." },
      { img: 'fds-spectral' },
      { h: 'Steps' },
      { steps: [
        '**Similarity matrix W**: each point is a node; edge weight = similarity, e.g. Gaussian Wᵢⱼ = exp(−‖xᵢ − xⱼ‖² / 2σ²) (near 1 for close points, near 0 for far ones).',
        '**Degree matrix D**: diagonal, Dᵢᵢ = Σⱼ Wᵢⱼ.',
        '**Graph Laplacian L = D − W** — captures the connectivity of the graph.',
        '**Eigenvectors**: take the k eigenvectors of L with the **smallest eigenvalues**; each point becomes a row of this k-column matrix.',
        '**Cluster** the rows with k-means to get the final clusters.',
      ] },
      { formula: 'L = D − W' },
      { code: `from sklearn.datasets import make_moons
from sklearn.cluster import SpectralClustering
import matplotlib.pyplot as plt
X, _ = make_moons(n_samples=300, noise=0.08)
model = SpectralClustering(n_clusters=2, affinity="nearest_neighbors")
labels = model.fit_predict(X)
plt.scatter(X[:, 0], X[:, 1], c=labels, cmap="viridis"); plt.title("Spectral Clustering"); plt.show()` },
      { img: 'fds-spectral-result' },
      { compare: [
        { title: 'Advantages', items: ['Finds complex, non-convex shapes', 'Uses connectivity, not just distance to a centre', 'Works with any similarity measure'] },
        { title: 'Disadvantages', items: ['Building W and eigen-decomposition are expensive', 'Needs k and a good similarity parameter (σ, neighbours)', 'Hard to scale to very large data'] },
      ] },
      { table: { head: ['Algorithm', 'Basis', 'Needs k?', 'Main limitation'], rows: [['K-means', 'Centroids, squared distance', 'Yes', 'Only compact shapes; outliers'], ['Hierarchical', 'Nested merges/splits', 'No (cut tree)', 'Cost; irreversible steps'], ['DBSCAN', 'Density and connectivity', 'No', 'ε/MinPts sensitivity'], ['Spectral', 'Graph Laplacian eigenvectors', 'Usually yes', 'Computation of W and eigenvectors']] } },
      { exam: 'Define spectral clustering, give the five steps with W, D, L = D − W and eigenvectors, show the two-moons code/plot, and compare it with the other clustering methods.' },
    ],
    terms: [['Similarity graph', 'Points as nodes, similarity as edge weights.'], ['Graph Laplacian', 'L = D − W.']],
    exam: 'Explain spectral clustering steps and compare clustering algorithms.',
    revise: ['W → D → L = D − W → smallest eigenvectors → k-means', 'Good for non-convex clusters'],
  },

  'fds.u5.cluster-metrics': {
    oneLine: 'Clustering is evaluated internally without labels (Davies-Bouldin, lower is better; silhouette, higher is better) or externally against true labels using pair counts (Rand, Jaccard, F1, Fowlkes-Mallows).',
    blocks: [
      { def: "Evaluating clustering performance", text: "Measuring the quality of the discovered clusters. **Internal** evaluation uses only the data and cluster labels (cohesion and separation); **external** evaluation compares the clusters with known true labels (ground truth)." },
      { table: { head: ['', 'Internal', 'External'], rows: [['Needs true labels?', 'No', 'Yes'], ['Measures', 'Compactness within clusters and separation between them', 'Agreement with the known groups'], ['Metrics', 'Davies-Bouldin, silhouette', 'Rand, Jaccard, F1, Fowlkes-Mallows']] } },
      { h: 'Internal metrics' },
      { formula: 'DBI = (1/k) Σᵢ maxⱼ≠ᵢ (σᵢ + σⱼ) / d(cᵢ, cⱼ)   — lower is better' },
      '**Davies-Bouldin index**: for each cluster, the worst ratio of (spread of the two clusters) to (distance between their centroids), averaged. Example: spreads 2 and 3, centroid distance 10 → ratio 0.5 → DBI = **0.5**. **Silhouette coefficient**: mean of s(i) = (b − a)/max(a, b); near +1 is best.',
      { h: 'External metrics (pair counting)' },
      'Look at every pair of points: TP = same group and same cluster; TN = different group and different cluster; FP = different group but same cluster; FN = same group but different clusters.',
      { example: [
        'Four students: actual groups [A, A, B, B]; predicted clusters [1, 1, 1, 2]. Six pairs:',
        { table: { head: ['Pair', 'Actual', 'Predicted', 'Result'], rows: [['1, 2', 'Same', 'Same', 'TP'], ['1, 3', 'Different', 'Same', 'FP'], ['1, 4', 'Different', 'Different', 'TN'], ['2, 3', 'Different', 'Same', 'FP'], ['2, 4', 'Different', 'Different', 'TN'], ['3, 4', 'Same', 'Different', 'FN']] } },
        'TP = 1, TN = 2, FP = 2, FN = 1.',
      ] },
      { table: { head: ['Metric', 'Formula', 'Example', 'Uses TN?'], rows: [['**Rand index**', '(TP + TN) / (TP + TN + FP + FN)', '3/6 = **0.50**', 'Yes'], ['**Jaccard**', 'TP / (TP + FP + FN)', '1/4 = **0.25**', 'No'], ['**F1 (F-measure)**', '2PR/(P + R), P = TP/(TP + FP), R = TP/(TP + FN)', 'P = 1/3, R = 1/2 → **0.40**', 'No'], ['**Fowlkes-Mallows**', '√(P × R)', '√(1/6) = **0.41**', 'No']] } },
      { code: `from sklearn.cluster import KMeans
from sklearn.metrics import (davies_bouldin_score, silhouette_score, rand_score,
                             adjusted_rand_score, fowlkes_mallows_score)
km = KMeans(n_clusters=2, random_state=0, n_init=10).fit(X_train)
pred = km.predict(X_test)
print(davies_bouldin_score(X_test, pred), silhouette_score(X_test, pred))   # internal
print(rand_score(y_test, pred), adjusted_rand_score(y_test, pred),
      fowlkes_mallows_score(y_test, pred))                                  # external` },
      { exam: 'Differentiate internal and external evaluation, explain Davies-Bouldin and silhouette, then build the pair table for a small example and compute Rand, Jaccard, F1 and Fowlkes-Mallows.' },
    ],
    terms: [['Davies-Bouldin', 'Spread-to-separation ratio; lower better.'], ['Rand index', 'Fraction of pairs correctly together or apart.'], ['Jaccard', 'TP/(TP + FP + FN).']],
    exam: 'Internal vs external evaluation; compute Rand, Jaccard, F1 and Fowlkes-Mallows from a pair table.',
    revise: ['DBI low, silhouette high', 'Rand 0.5, Jaccard 0.25, F1 0.4, FM 0.41', 'Pairs: TP, TN, FP, FN'],
  },
}
