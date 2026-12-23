# Patient Readmission Risk Classification Using Machine Learning

**Student ML project | 5th Semester, Section B | Academic Year 2026–2027**

**Students**
- Srishti Desai — 1DT24EC104
- Supriya Pandey — 1DT24EC107

**Project Guide:** Dr. Vignesh T

## Overview

This project demonstrates a supervised machine-learning workflow that classifies a hospital encounter into one of three readmission categories using the UCI Diabetes 130-US Hospitals dataset (1999–2008):

- `NO` — not readmitted
- `>30` — readmitted after 30 days
- `<30` — readmitted within 30 days

The student notebook compares a Dummy Classifier baseline, Logistic Regression and Random Forest. It includes data cleaning, feature selection, preprocessing, an 80:20 stratified train/test split, model evaluation, feature importance, calibration analysis and export of a JSON model bundle.

The repository also contains a browser-based patient prediction demonstration.

> **Educational-use disclaimer:** This is an academic prototype, not a clinically validated medical device. Do not use it to diagnose, triage, discharge or make treatment decisions. Its dataset is historical, and the supplied Random Forest run did not correctly identify any `<30` test cases. Predictions must not be interpreted as medical advice.

## Repository structure

```text
patient-readmission-risk-classification/
├── README.md
├── requirements.txt
├── IDS_mapping.csv
├── notebooks/
│   └── patient_risk_classification_colab_studentversion.ipynb
├── index.html
├── styles.css
├── app.js
├── default_bundle.js
├── results/
│   └── student_model_results.json
└── screenshots/
    └── (add screenshots here)
```

## Run the web application

1. Download or clone this repository.
2. Open `index.html` in Chrome, Edge or Firefox.
3. The page opens in demonstration mode with built-in sample data.
4. To load the student Colab run, click **Upload Colab JSON** and select `results/student_model_results.json`.
5. Enter patient details or use the sample patient buttons to view the predicted category and class probabilities.

No Python or Node.js installation is required for the static web demonstration.

## Publish the website with GitHub Pages (optional)

The website files (`index.html`, `styles.css`, `app.js` and `default_bundle.js`) are in the repository root. Open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save. GitHub will display the public website URL after deployment.

## Run the machine-learning notebook

1. Open `notebooks/patient_risk_classification_colab_studentversion.ipynb` in [Google Colab](https://colab.research.google.com/).
2. Select **Runtime → Run all**.
3. The notebook downloads the public dataset directly from UCI; the raw CSV is not committed to this repository.
4. Wait for training and evaluation to finish.
5. The final notebook cell exports `clinical_model_bundle.json` and, in Google Colab, downloads it to your computer.
6. Upload that JSON file in the website using **Upload Colab JSON**.

Install the notebook dependencies locally, if needed:

```bash
pip install -r requirements.txt
```

## Dataset and methodology

**Dataset:** Diabetes 130-US Hospitals for Years 1999–2008, UCI Machine Learning Repository.

The notebook replaces `?` values with missing values, removes expired/hospice discharge records, and keeps one encounter per patient. It uses eight numerical and ten categorical input features. Numerical values are median-imputed and standardised; categorical values are imputed and one-hot encoded. The data is split with stratification using `test_size=0.20` and `random_state=42`.

## Student-run results

The supplied student-run result bundle reports 69,990 unique patients: 41,479 `NO`, 22,226 `>30` and 6,285 `<30`. The test set contains 13,998 records.

| Model | Accuracy | Macro F1 | ROC-AUC (OvR) | `<30` Brier score |
|---|---:|---:|---:|---:|
| Dummy (Baseline) | 0.5927 | 0.2481 | 0.5000 | 0.0898 |
| Logistic Regression | 0.6043 | **0.3228** | 0.6332 | 0.0796 |
| Random Forest | **0.6045** | 0.3105 | **0.6442** | **0.0795** |

The Random Forest classification report in the supplied run gives `<30` precision, recall and F1-score of 0.0000. It did not predict any `<30` test records. This limitation is important: accuracy alone must not be used to claim reliable early-readmission detection.

## Screenshots

Add screenshots to the `screenshots/` folder and embed them here, for example:

```markdown
![Patient prediction screen](screenshots/patient-prediction.png)
```

Suggested screenshots: patient input and prediction; a sample prediction result; notebook model comparison; confusion matrix and calibration plot; feature importance chart.

## Demo

**GitHub repository:** Add the public repository URL here after creating it.

**Optional video:** Add a video URL here if recorded later.

## References

- UCI Machine Learning Repository — Diabetes 130-US Hospitals for Years 1999–2008.
- scikit-learn documentation — preprocessing, pipelines, Logistic Regression, Random Forest and model evaluation.
