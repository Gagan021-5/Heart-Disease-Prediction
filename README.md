### Heart Disease Prediction 🫀
A machine learning project that predicts the likelihood of heart disease in patients based on medical attributes. This project implements a complete data pipeline including Exploratory Data Analysis (EDA), outlier detection, preprocessing, dimensionality reduction (PCA), and classification using a Random Forest model.

### 📊 Project Overview
Goal: Classify whether a patient has heart disease (1) or not (0).

Dataset: Heart Failure Prediction Dataset

Key Techniques: Winsorization (Capping), One-Hot Encoding, PCA, Random Forest Classification.

Accuracy: ~88% (based on standard benchmarks for this dataset).

### 🛠️ Tech Stack
Python (3.x)

Libraries: pandas, numpy, matplotlib, seaborn, scikit-learn, scipy

Tools: Jupyter Notebook / Google Colab

### ⚙️ Workflow
The project follows a structured machine learning pipeline:

Data Loading & EDA:

Loaded the dataset and visualized distributions using histograms and boxplots.

Analyzed correlations between features like Age, Cholesterol, and HeartDisease.

Outlier Detection & Handling:

Detected outliers using Boxplots and Z-scores.

Method Used: Capping (Winsorization) based on the Interquartile Range (IQR) to preserve data while reducing noise.

Preprocessing:

Label Encoding: Converted binary categorical features (Sex, ExerciseAngina).

One-Hot Encoding: Converted multi-class features (ChestPainType, RestingECG, ST_Slope).

Scaling: Applied StandardScaler to normalize numerical features.

Dimensionality Reduction:

Applied Principal Component Analysis (PCA) to reduce feature space while retaining 95% of the variance.

Model Training:

Split data into 80% training and 20% testing sets.

Trained a Random Forest Classifier.

### 🚀 How to Run
Clone the repository:

Bash
git clone https://github.com/Gagan021-5/Heart-Disease-Prediction.git
cd heart-disease-prediction
Install dependencies:

Bash
pip install pandas numpy matplotlib seaborn scikit-learn scipy
Run the Notebook:
Open heartdiseasee.ipynb in Jupyter Notebook or VS Code and run all cells.

### 📈 Results
Model: Random Forest Classifier

Outlier Handling: Capping (IQR Method)

PCA Components: Reduced features to explain 95% variance.

(You can add a screenshot of your confusion matrix or classification report here)

### 🤝 Contributing
Contributions, issues, and feature requests are welcome!

### 📜 License
This project is licensed under the MIT License.
