from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import pandas as pd

HEBREW_STOP_WORDS = ["את", "של", "על", "הם", "בהם", "כי", "זה", "לא", "יש", "אל", "כל", "עם", "אבל", "גם", "היה", "הוא", "היא", "הם", "הן", "כן", "כך", "כאן", "שם", "אם", "כמו", "אחד", "אחת"]

def compute_tfidf_similarity(students_answers, student_ids, teacher_answer):
    vectorizer = TfidfVectorizer(
        stop_words=HEBREW_STOP_WORDS,
        analyzer='word',
        ngram_range=(1, 2),
        max_features=10000
    )

    all_texts= students_answers + [teacher_answer]
    tfidf_matrix = vectorizer.fit_transform(all_texts)
    
    similarity_matrix = cosine_similarity(tfidf_matrix)
    labels = student_ids + ["Teacher"]

    similarity_df = pd.DataFrame(
        similarity_matrix * 100,
        index=labels,
        columns=labels
    )

    return similarity_df.round(2)

def compute_scores(similarity_df, points):
    teacher_col = similarity_df["Teacher"].drop("Teacher")  # רק הסטודנטים, בלי המרצה עצמו
    
    rows = []
    for student_id, similarity in teacher_col.items():
        if similarity >= 95:
            score = points
        elif similarity >= 60:
            score = (similarity / 95) * points
        else:
            score = 0
        
        rows.append({
            "StudentID": student_id,
            "Similarity": similarity,
            "EstimatedScore": round(score, 2)
        })
    
    return pd.DataFrame(rows)

def get_red_flags(similarity_df):
    red_flags = []
    students = [label for label in similarity_df.index if label != "Teacher"]
    
    for i in range(len(students)):
        for j in range(i + 1, len(students)):  # i+1 כדי לא לחזור על אותו זוג
            similarity = similarity_df.loc[students[i], students[j]]
            if similarity >= 60:
                red_flags.append({
                    "Student1": students[i],
                    "Student2": students[j],
                    "Similarity": similarity
                })
    
    return pd.DataFrame(red_flags)

def run_tfidf_analysis(students_answers, student_ids, teacher_answer, points):
    similarity_df = compute_tfidf_similarity(students_answers, student_ids, teacher_answer)
    scores_df = compute_scores(similarity_df, points)
    red_flags = get_red_flags(similarity_df)
    
    return similarity_df, scores_df, red_flags




if __name__ == "__main__":
    import pandas as pd

    students_df = pd.read_csv("../data/student_answers.csv")
    teacher_df = pd.read_csv("../data/solutions.csv")

    all_scores = []
    all_red_flags = []
    all_similarity_dfs = {}

    for question_id in teacher_df["QuestionID"].unique():
        q_students = students_df[students_df["QuestionID"] == question_id]
        students_answers = q_students["Answer"].tolist()
        student_ids = q_students["StudentID"].astype(str).tolist()
        teacher_answer = teacher_df[teacher_df["QuestionID"] == question_id]["CorrectAnswer"].values[0]
        points = teacher_df[teacher_df["QuestionID"] == question_id]["Points"].values[0]

        similarity_df, scores_df, red_flags = run_tfidf_analysis(
            students_answers, student_ids, teacher_answer, points
        )

        scores_df["QuestionID"] = question_id
        red_flags["QuestionID"] = question_id

        all_scores.append(scores_df)
        all_red_flags.append(red_flags)
        all_similarity_dfs[f"שאלה {question_id}"] = similarity_df

    final_scores = pd.concat(all_scores, ignore_index=True)
    final_red_flags = pd.concat(all_red_flags, ignore_index=True)

    with pd.ExcelWriter("../reports/results.xlsx") as writer:
        final_scores.to_excel(writer, sheet_name="ציונים", index=False)
        final_red_flags.to_excel(writer, sheet_name="דגלים אדומים", index=False)
        for question_name, sim_df in all_similarity_dfs.items():
            sim_df.to_excel(writer, sheet_name=question_name)

    print("הקובץ נשמר בתיקיית reports/results.xlsx")
