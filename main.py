from core.data_loader import load_files
from core.preprocess import clean_text
from core.similarity import compute_similarity

def main():
    students_texts, solution_text = load_files()

    students_clean = [clean_text(t) for t in students_texts]
    solution_clean = clean_text(solution_text)

    results = compute_similarity(students_clean, solution_clean)

    print(results)

if __name__ == "__main__":
    main()

    