import re
import os
from pypdf import PdfReader
import easyocr
from pdf2image import convert_from_path
import numpy as np

# אתחול מנוע ה-AI לזיהוי תתוים וכתב יד (נטען לזיכרון פעם אחת בלבד בריצה הראשונה)
# מוגדר עבור עברית ('he') ואנגלית ('en')
reader_ai = easyocr.Reader(['he', 'en'], gpu=False)  # שנה ל-True אם יש כרטיס מסך תומך CUDA


def extract_text_from_any_pdf(pdf_path):
    """
    שער כניסה חכם: מזהה אוטומטית אם ה-PDF דיגיטלי (מוקלד) או סרוק (כתב יד/תמונה),
    ומחלץ את הטקסט הגולמי בהתאם, תוך הפעלת מודל AI במידת הצורך.
    """
    reader = PdfReader(pdf_path)
    full_text = ""
    
    # ניסיון ראשון: שליפת טקסט דיגיטלי מוקלד ישירות מגרעין ה-PDF
    for page in reader.pages:
        text = page.extract_text()
        if text and len(text.strip()) > 10:  # תנאי סף המעיד על נוכחות טקסט דיגיטלי
            full_text += text + "\n"
            
    # אם לא חולץ טקסט משמעותי, סימן שה-PDF מוגדר כ"תמונה" (סרוק או כתב יד)
    if not full_text.strip():
        print(f"[מידע AI] מזהה PDF סרוק/כתב יד עבור: {os.path.basename(pdf_path)}. מפעיל מודל זיהוי תווים...")
        try:
            # המרת עמודי ה-PDF לתמונות בזיכרון ברזולוציה גבוהה (300 DPI) לזיהוי מקסימלי
            images = convert_from_path(pdf_path, dpi=300)
            
            for img in images:
                img_np = np.array(img)  # המרת התמונה למערך NumPy עבור מודל ה-AI
                ocr_results = reader_ai.readtext(img_np, detail=0)  # detail=0 מחזיר רק טקסט ללא מיקומים
                full_text += "\n".join(ocr_results) + "\n"
        except Exception as e:
            print(f"[שגיאה] מודל ה-AI (EasyOCR) נכשל בעיבוד הקובץ: {e}")
            
    return full_text


def extract_answers_using_questionnaire(pdf_path, questionnaire_pdf_path):
    """
    הפונקציה המרכזית: מטהרת את מסמך המבחן (סטודנט/מרצה) אל מול השאלון הריק.
    מספר השאלות המקסימלי נקבע באופן דינמי לחלוטין מתוך קובץ השאלון הריק!
    """
    questionnaire_lines = []
    max_detected_questions = 1  # גבול עליון דינמי, יתעדכן אוטומטית לפי השאלון האמיתי

    # ===== שלב 1: בניית רשימת שורות השאלון הריק ומציאת טווח השאלות הדינמי =====
    try:
        q_text = extract_text_from_any_pdf(questionnaire_pdf_path)
        for line in q_text.split("\n"):
            clean_q_line = line.strip()
            if not clean_q_line:
                continue
            
            # איתור מספר השאלה בשאלון כדי לעדכן את החסם העליון של המבחן הנוכחי
            q_match = re.match(r'^(\d+)[\.\s\)-]*', clean_q_line)
            if q_match:
                q_num = int(q_match.group(1))
                if q_num > max_detected_questions:
                    max_detected_questions = q_num

            # הסרת מספר השאלה בתחילת השורה בשאלון כדי לאפשר השוואה נקייה על בסיס תוכן
            content_only = re.sub(r'^\d+[\.\s\)-]*', '', clean_q_line).strip()
            if len(content_only) > 3: 
                questionnaire_lines.append(content_only)
    except Exception as e:
        print(f"[אזהרה] לא ניתן היה לטעון את השאלון הריק: {e}")

    # אתחול משתני העזר לניהול המצב (State) של תהליך הטיהור המקבילי
    answers_dict = {}
    current_question_id = None
    q_index = 0
    num_q_lines = len(questionnaire_lines)

    # ===== שלב 2: חילוץ טקסט המבחן ומעבר שורה-מול-שורה =====
    student_text = extract_text_from_any_pdf(pdf_path)
    lines = student_text.split("\n")
    
    for line in lines:
        cleaned_line = line.strip()
        if not cleaned_line:
            continue

        # --- שלב א': הגנה וחילוץ מספר השאלה (תמיד קודם לכל תנאי ניקוי) ---
        match = re.match(r'^(\d+)[\.\s\)-]*(.*)', cleaned_line)
        if match:
            possible_id = int(match.group(1))
            # הגנה דינמית: מעדכנים את מספר השאלה רק אם הוא בטווח השאלות האמיתי של המבחן הנוכחי
            if 1 <= possible_id <= max_detected_questions:
                current_question_id = possible_id
            text_to_check = match.group(2).strip()
        else:
            text_to_check = cleaned_line

        # --- שלב ב': מנגנון ההשוואה והניקוי הלינארי (3 החוקים) ---
        is_pure_question = False

        if q_index < num_q_lines:
            current_target_q = questionnaire_lines[q_index]

            # חוק 1: השורות זהות לחלוטין = ניקוי מלא (רעש של השאלון)
            if text_to_check == current_target_q:
                is_pure_question = True
                q_index += 1  # קידום המצביע בשאלון הריק
                
            # חוק 2: השורה משולבת = חיתוך וניקוי חלקי (התשובה מתחילה באותה שורה של השאלה)
            elif text_to_check.startswith(current_target_q):
                text_to_check = text_to_check[len(current_target_q):].strip()
                q_index += 1  # קידום המצביע בשאלון הריק

        if is_pure_question:
            continue

        # --- שלב ג': שמירת התשובה הטהורה (חוק 3) ---
        if current_question_id is not None and text_to_check:
            # ניקוי סימני פיסוק עודפים שנשארו בריתוך בקצוות
            text_to_check = re.sub(r'^[:\s\?\-\)]+', '', text_to_check).strip()
            
            if text_to_check:
                if current_question_id in answers_dict:
                    answers_dict[current_question_id] += " " + text_to_check
                else:
                    answers_dict[current_question_id] = text_to_check
                    
    return sorted(list(answers_dict.items()))