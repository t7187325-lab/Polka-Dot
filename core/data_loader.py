import os
import pandas as pd
from core.pdf_cleaner import extract_answers_using_questionnaire

def convert_students_to_csv(students_dir, questionnaire_file, output_csv_path):
    """
    עוברת על תיקיית הסטודנטים, מנקה אותם (מוקלד/כתב יד) מול השאלון ומייצאת CSV.
    """
    table_rows = []

    if not os.path.exists(students_dir):
        print(f"[אזהרה] תיקיית הסטודנטים לא קיימת: {students_dir}")
        return

    for filename in os.listdir(students_dir):
        if filename.lower().endswith('.pdf') and not filename.startswith('~$'):
            file_path = os.path.join(students_dir, filename)

            # חילוץ Class ו-StudentID משם הקובץ (פורמט: ClassName_StudentID.pdf)
            filename_without_ext = os.path.splitext(filename)[0]
            if "_" in filename_without_ext:
                class_name, student_id = filename_without_ext.split("_", 1)
            else:
                class_name = "Unknown"
                student_id = filename_without_ext

            cleaned_data = extract_answers_using_questionnaire(file_path, questionnaire_file)

            for question_id, answer_text in cleaned_data:
                table_rows.append({
                    "Class": class_name,
                    "StudentID": student_id,
                    "QuestionID": question_id,
                    "Answer": answer_text
                })

    if table_rows:
        df = pd.DataFrame(table_rows)
        output_dir = os.path.dirname(output_csv_path)
        if output_dir and not os.path.exists(output_dir):
            os.makedirs(output_dir)
        df.to_csv(output_csv_path, index=False, encoding='utf-8-sig')
        print(f"[הצלחה] קובץ ה-CSV של הסטודנטים נוצר בנתיב: {output_csv_path}")


def convert_teacher_to_csv(teacher_file_path, questionnaire_file, output_csv_path, points_mapping=None):
    """
    מנקה את פתרון המרצה מול השאלון הריק (תומך גם בפתרון שנכתב ידנית על הטופס) ומייצאת ל-CSV.
    """
    if not os.path.exists(teacher_file_path):
        print(f"[שגיאה] קובץ פתרון המרצה לא נמצא בנתיב: {teacher_file_path}")
        return

    if points_mapping is None:
        points_mapping = {1: 10, 2: 10, 3: 15, 4: 15, 5: 20}  # ברירת מחדל, תשתנה בהתאם למבחן

    table_rows = []
    teacher_cleaned_data = extract_answers_using_questionnaire(teacher_file_path, questionnaire_file)

    for question_id, correct_answer in teacher_cleaned_data:
        points = points_mapping.get(question_id, 0)
        table_rows.append({
            "QuestionID": question_id,
            "CorrectAnswer": correct_answer,
            "Points": points
        })

    if table_rows:
        df = pd.DataFrame(table_rows)
        output_dir = os.path.dirname(output_csv_path)
        if output_dir and not os.path.exists(output_dir):
            os.makedirs(output_dir)
        df.to_csv(output_csv_path, index=False, encoding='utf-8-sig')
        print(f"[הצלחה] קובץ ה-CSV של המרצה נוצר בנתיב: {output_csv_path}")

#כדי להריץ נצטרך לעשות משהו בגנון הזה:
# if __name__ == "__main__":
#     # הגדרת נתיבים מקומיים להרצה עצמאית
#     STUDENTS_DIR = "data/students"
#     QUESTIONNAIRE_FILE = "data/exams/questionnaire.pdf" 
#     TEACHER_FILE = "data/exams/solution.pdf"            

#     STUDENTS_CSV_OUT = "data/output/students_exams.csv"
#     TEACHER_CSV_OUT = "data/output/teacher_solution.csv"

#     print("--- תחילת ריצה: מערכת היברידית דינמית ---")
#     convert_students_to_csv(STUDENTS_DIR, QUESTIONNAIRE_FILE, STUDENTS_CSV_OUT)
#     convert_teacher_to_csv(TEACHER_FILE, QUESTIONNAIRE_FILE, TEACHER_CSV_OUT)
#     print("\n--- סיום ריצה: קובצי הפלט מוכנים! ---")