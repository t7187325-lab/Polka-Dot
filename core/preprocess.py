import re
import pandas as pd

def clean_text(text):
    text = str(text)
    text = re.sub(r"[^\u0590-\u05FF0-9\s]", "", text)  # רק עברית + מספרים
    text = re.sub(r"\s+", " ", text).strip()
    return text

def preprocess_answers(file_path):
    df = pd.read_csv(file_path)
    df['cleaned_answer'] = df['Answer'].apply(clean_text)
    return df