# Engineers Salary Prediction

Flask web app that predicts an engineering graduate's salary from academic scores, aptitude test results and personality traits.

## Model

- Data: `Engineering_graduate_salary.csv`
- Preprocessing: drops identifier columns, removes duplicates, groups rare specializations into `other`, label-encodes categoricals, standard-scales features
- Model: XGBoost regressor (80/20 split, `random_state=0`), saved to `model.pkl` by `model.py`

## Inputs

Gender, 12th percentage, college tier, degree, specialization, college GPA, English / Logical / Quant / Domain / Programming scores, engineering-branch scores, and Big Five personality traits.

## Run

```bash
pip install -r requirements.txt
python app.py
```

Retrain the model with `python model.py`.
