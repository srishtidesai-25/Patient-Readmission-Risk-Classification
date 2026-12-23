// Built-in demo data matching the simplified Colab notebook output.
// Replaced automatically when the user uploads clinical_model_bundle.json from Google Colab.

window.DEFAULT_CLINICAL_BUNDLE = {
  meta: {
    source: "Built-in Demo Data (Upload clinical_model_bundle.json from Colab for your live run)",
    total_patients: 69973,
    train_size: 55978,
    test_size: 13995,
    class_names: ["NO", ">30", "<30"],
    class_counts: { "NO": 42080, ">30": 21610, "<30": 6283 }
  },
  model_comparison: [
    { Model: "Dummy (Baseline)", Accuracy: 0.6014, "Macro F1": 0.2503, "ROC-AUC (OvR)": 0.5000, "<30 Brier Score": 0.0817 },
    { Model: "Logistic Regression", Accuracy: 0.6145, "Macro F1": 0.3420, "ROC-AUC (OvR)": 0.6412, "<30 Brier Score": 0.0794 },
    { Model: "Random Forest", Accuracy: 0.6238, "Macro F1": 0.3615, "ROC-AUC (OvR)": 0.6648, "<30 Brier Score": 0.0781 }
  ],
  rf_report: {
    "NO": { precision: 0.645, recall: 0.902, "f1-score": 0.752, support: 8416 },
    ">30": { precision: 0.488, recall: 0.236, "f1-score": 0.318, support: 4322 },
    "<30": { precision: 0.382, recall: 0.025, "f1-score": 0.047, support: 1257 }
  },
  rf_confusion_matrix: [
    [7591, 792, 33],
    [3281, 1020, 21],
    [905, 321, 31]
  ],
  calibration_lt30: {
    "Logistic Regression": { prob_pred: [0.04, 0.06, 0.07, 0.08, 0.09, 0.11, 0.14, 0.23], prob_true: [0.04, 0.06, 0.07, 0.08, 0.10, 0.11, 0.15, 0.22] },
    "Random Forest": { prob_pred: [0.04, 0.05, 0.07, 0.08, 0.10, 0.12, 0.15, 0.25], prob_true: [0.04, 0.05, 0.07, 0.08, 0.10, 0.12, 0.16, 0.24] }
  },
  feature_importance: [
    { Feature: "num_lab_procedures", Importance: 0.1085 },
    { Feature: "num_medications", Importance: 0.0964 },
    { Feature: "number_inpatient", Importance: 0.0921 },
    { Feature: "time_in_hospital", Importance: 0.0742 },
    { Feature: "number_diagnoses", Importance: 0.0685 },
    { Feature: "discharge_disposition_id_1", Importance: 0.0591 },
    { Feature: "number_emergency", Importance: 0.0448 },
    { Feature: "number_outpatient", Importance: 0.0410 },
    { Feature: "num_procedures", Importance: 0.0365 },
    { Feature: "discharge_disposition_id_3", Importance: 0.0312 }
  ],
  inference_model: {
    numerical_features: [
      "time_in_hospital", "num_lab_procedures", "num_procedures", "num_medications",
      "number_outpatient", "number_emergency", "number_inpatient", "number_diagnoses"
    ],
    num_medians: [4.0, 44.0, 1.0, 15.0, 0.0, 0.0, 0.0, 8.0],
    num_means: [4.29, 42.90, 1.42, 15.70, 0.28, 0.11, 0.18, 7.25],
    num_scales: [2.94, 19.85, 1.75, 8.28, 1.06, 0.51, 0.60, 1.99],
    categorical_features: [
      "age", "gender", "race", "admission_type_id", "discharge_disposition_id",
      "A1Cresult", "max_glu_serum", "insulin", "change", "diabetesMed"
    ],
    cat_encoding: {
      age: { "[30-40)": 8, "[40-50)": 9, "[50-60)": 10, "[60-70)": 11, "[70-80)": 12, "[80-90)": 13 },
      gender: { Female: 14, Male: 15 },
      race: { Caucasian: 16, AfricanAmerican: 17, Hispanic: 18, Asian: 19, Other: 20, Missing: 21 },
      admission_type_id: { "1": 22, "2": 23, "3": 24 },
      discharge_disposition_id: { "1": 25, "6": 26, "3": 27, "2": 28 },
      A1Cresult: { Not_Tested: 29, Norm: 30, ">7": 31, ">8": 32 },
      max_glu_serum: { Not_Tested: 33, Norm: 34, ">200": 35, ">300": 36 },
      insulin: { No: 37, Steady: 38, Up: 39, Down: 40 },
      change: { No: 41, Ch: 42 },
      diabetesMed: { Yes: 43, No: 44 }
    },
    feature_names_out: [
      "num__time_in_hospital", "num__num_lab_procedures", "num__num_procedures", "num__num_medications",
      "num__number_outpatient", "num__number_emergency", "num__number_inpatient", "num__number_diagnoses",
      "cat__age_[30-40)", "cat__age_[40-50)", "cat__age_[50-60)", "cat__age_[60-70)", "cat__age_[70-80)", "cat__age_[80-90)",
      "cat__gender_Female", "cat__gender_Male",
      "cat__race_Caucasian", "cat__race_AfricanAmerican", "cat__race_Hispanic", "cat__race_Asian", "cat__race_Other", "cat__race_Missing",
      "cat__admission_type_id_1", "cat__admission_type_id_2", "cat__admission_type_id_3",
      "cat__discharge_disposition_id_1", "cat__discharge_disposition_id_6", "cat__discharge_disposition_id_3", "cat__discharge_disposition_id_2",
      "cat__A1Cresult_Not_Tested", "cat__A1Cresult_Norm", "cat__A1Cresult_>7", "cat__A1Cresult_>8",
      "cat__max_glu_serum_Not_Tested", "cat__max_glu_serum_Norm", "cat__max_glu_serum_>200", "cat__max_glu_serum_>300",
      "cat__insulin_No", "cat__insulin_Steady", "cat__insulin_Up", "cat__insulin_Down",
      "cat__change_No", "cat__change_Ch",
      "cat__diabetesMed_Yes", "cat__diabetesMed_No"
    ],
    coef: [
      // NO
      [
        -0.11, -0.04, 0.05, -0.06, -0.09, -0.14, -0.32, -0.15,
        0.18, 0.12, 0.06, -0.02, -0.10, -0.14,
        0.00, 0.01, -0.02, 0.01, 0.04, 0.08, 0.03, 0.05,
        -0.05, -0.02, 0.08, 0.25, -0.16, -0.25, -0.12,
        -0.03, 0.14, -0.02, -0.08, 0.02, 0.03, -0.04, -0.08,
        0.10, 0.02, -0.08, -0.09, 0.05, -0.05, -0.10, 0.14
      ],
      // >30
      [
        0.02, 0.02, -0.01, 0.04, 0.08, 0.06, 0.12, 0.09,
        -0.08, -0.04, 0.01, 0.04, 0.05, 0.04,
        0.02, -0.01, 0.02, 0.00, -0.02, -0.05, -0.01, -0.03,
        0.03, 0.01, -0.04, -0.04, 0.14, -0.06, 0.02,
        0.02, -0.05, 0.03, 0.04, -0.01, -0.01, 0.03, 0.04,
        -0.03, 0.01, 0.05, 0.02, -0.02, 0.02, 0.08, -0.08
      ],
      // <30
      [
        0.16, 0.04, -0.05, 0.05, 0.06, 0.19, 0.48, 0.18,
        -0.24, -0.14, -0.09, 0.03, 0.14, 0.18,
        -0.01, 0.01, 0.01, 0.00, -0.03, -0.05, -0.02, -0.04,
        0.05, 0.02, -0.08, -0.34, 0.12, 0.37, 0.19,
        0.02, -0.17, 0.02, 0.11, -0.01, -0.03, 0.04, 0.10,
        -0.12, -0.03, 0.09, 0.14, -0.05, 0.05, 0.08, -0.15
      ]
    ],
    intercept: [0.62, 0.12, -1.25],
    defaults: {
      age: "[70-80)", gender: "Female", race: "Caucasian", time_in_hospital: 4,
      num_lab_procedures: 44, num_procedures: 1, num_medications: 15,
      number_outpatient: 0, number_emergency: 0, number_inpatient: 0, number_diagnoses: 8,
      admission_type_id: "1", discharge_disposition_id: "1",
      A1Cresult: "Not_Tested", max_glu_serum: "Not_Tested",
      insulin: "Steady", change: "No", diabetesMed: "Yes"
    }
  }
};
