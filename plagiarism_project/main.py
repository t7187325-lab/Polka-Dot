from core.preprocess import preprocess_answers
import pandas as pd

def main():
    # students_texts, solution_text = load_files()

    # students_clean = [clean_text(t) for t in students_texts]
    # solution_clean = clean_text(solution_text)

    # results = compute_similarity(students_clean, solution_clean)

    # print(results)

    df = preprocess_answers("./data/student_answers.csv")
    print(df.head())
    print("Hello, World!")

if __name__ == "__main__":
    main()

    