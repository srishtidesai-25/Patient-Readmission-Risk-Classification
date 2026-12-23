# Patient Readmission Risk Classification Using Machine Learning

A supervised machine learning project that analyses hospital patient encounter data and classifies patient readmission outcomes into three categories: No Readmission, Readmission Within 30 Days, and Readmission After 30 Days.

---

## 1. Project Overview

Hospital readmissions are an important concern in healthcare, as they can indicate complications, recurring health conditions, or challenges in post-discharge care.

This project explores the application of supervised machine learning techniques to historical hospital encounter data to classify patient readmission outcomes.

The project uses the **Diabetes 130-US Hospitals dataset (1999–2008)** and compares three machine learning models to study their classification performance.

The project also includes a browser-based interface to demonstrate patient input and prediction functionality.

## 2. Project Objectives

- Understand and preprocess real-world healthcare data.
- Identify relevant numerical and categorical features.
- Handle missing values and prepare data for machine learning.
- Implement and compare multiple classification algorithms.
- Evaluate model performance using appropriate classification metrics.
- Develop a browser-based interface for demonstrating predictions.
- Analyse the limitations of machine learning in an imbalanced healthcare dataset.

## 3. Dataset

**Dataset:** Diabetes 130-US Hospitals for Years 1999–2008

**Source:** UCI Machine Learning Repository

**Dataset link:** https://archive.ics.uci.edu/dataset/296/diabetes+130-us+hospitals+for+years+1999-2008

The dataset contains historical hospital encounter records of diabetic patients collected from multiple US hospitals.

The target variable, `readmitted`, represents three possible outcomes:

| Class | Description |
|---|---|
| NO | Patient was not readmitted |
| >30 | Patient was readmitted after 30 days |
| <30 | Patient was readmitted within 30 days |

The dataset undergoes preprocessing, including data cleaning and removal of selected records, before being used for model development.

## 4. Technologies and Tools

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Development Environment | Google Colab, Jupyter Notebook |
| Data Processing | Pandas, NumPy |
| Data Visualization | Matplotlib, Seaborn |
| Machine Learning | Scikit-learn |
| Frontend Development | HTML, CSS, JavaScript |

## 5. Machine Learning Models

Three classification approaches are implemented and compared.

**1. Dummy Classifier**

Used as a baseline model to establish a reference performance level. It provides predictions using a simple strategy without learning meaningful relationships between patient features and outcomes.

**2. Logistic Regression**

A supervised classification algorithm used to estimate the probability of a patient encounter belonging to one of the three readmission categories.

**3. Random Forest Classifier**

An ensemble learning algorithm that combines predictions from multiple decision trees to perform classification.

## 6. Project Workflow

1. Load and explore the hospital encounter dataset.
2. Perform data cleaning and remove selected records.
3. Prepare the target variable and select relevant features.
4. Separate numerical and categorical features.
5. Handle missing values through imputation.
6. Apply feature scaling and categorical encoding.
7. Divide the dataset into training and testing sets using an 80:20 split.
8. Train the Dummy Classifier, Logistic Regression and Random Forest models.
9. Evaluate the trained models using classification metrics.
10. Analyse model performance through visualizations and class-wise evaluation.
11. Export the model-related information into a JSON bundle.
12. Develop a browser-based interface to demonstrate the prediction workflow.

## 7. Model Evaluation and Results

The models were evaluated on a test set containing **13,998 records**.

The following metrics were considered:

- Accuracy
- Macro F1-score
- ROC-AUC (One-vs-Rest)
- Class-wise precision, recall and F1-score
- Confusion matrix

### Performance Comparison

| Model | Accuracy | Macro F1-score | ROC-AUC (OvR) |
|---|---:|---:|---:|
| Dummy Classifier | 0.5927 | 0.2481 | 0.5000 |
| Logistic Regression | 0.6043 | 0.3228 | 0.6332 |
| Random Forest | 0.6045 | 0.3105 | 0.6442 |

### Observations

- Random Forest achieved the highest accuracy and ROC-AUC among the three models.
- Logistic Regression achieved the highest Macro F1-score.
- Random Forest did not correctly identify any test records belonging to the `<30` class in this evaluation.
- The results demonstrate the importance of evaluating individual class performance rather than relying exclusively on accuracy.

The performance differences also highlight the challenges associated with imbalanced classification problems.

## 8. Browser-Based Interface

A frontend interface was developed using HTML, CSS and JavaScript.

The interface provides:
- A structured form for entering patient-related information.
- A browser-based prediction demonstration.
- Presentation of the predicted readmission category.

The project includes a JSON model bundle containing exported model-related information used by the interface.

The frontend is designed to demonstrate the project's classification workflow in an accessible format.

## 9. Project Structure

```text
Patient-Readmission-Risk-Classification/
│
├── README.md
│
└── patient-readmission-risk-classification-repo/
    │
    ├── patient_risk_classification_colab.ipynb
    │
    ├── index.html
    ├── styles.css
    │
    └── Supporting JSON model bundle(s)
```

## 10. How to Run the Project

### Machine Learning Notebook

1. Navigate to the project folder.
2. Open `patient_risk_classification_colab.ipynb`.
3. Upload or connect the required dataset.
4. Open the notebook using Google Colab or Jupyter Notebook.
5. Install the required dependencies if necessary.
6. Execute the notebook cells sequentially to perform preprocessing, model training and evaluation.

### Browser-Based Interface

1. Navigate to the folder containing the website files.
2. Ensure that `index.html`, `styles.css`, JavaScript files (if applicable) and the required JSON model bundle are available together.
3. Open `index.html` in a web browser.
4. Enter the required patient information.
5. Explore the prediction demonstration.

## 11. Limitations

- The dataset contains historical records collected between 1999 and 2008.
- The dataset may not represent current healthcare practices or patient populations.
- Class imbalance affects the model's ability to identify less-represented outcomes.
- The models demonstrate different performance levels across the three readmission categories.
- The project has not undergone clinical validation or real-world healthcare deployment.

## 12. Intended Use

This project is developed strictly for academic learning, experimentation and demonstration of supervised machine learning techniques.

It is **not a clinically validated prediction system** and must not be used for medical diagnosis, treatment decisions, discharge planning or patient-care decisions.

---

**Project Domain:** Machine Learning | Healthcare Data Analytics | Supervised Classification

**Repository:** Patient Readmission Risk Classification Using Machine Learning
