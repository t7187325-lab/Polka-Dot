// מפענח שגיאה ומחזיר הודעה מתאימה בעברית
export const getErrorMessage = (error) => {
    // שגיאת רשת – השרת לא זמין כלל
    if (error instanceof TypeError && error.message === "Failed to fetch") {
        return "לא ניתן להתחבר לשרת. בדוק את החיבור לאינטרנט.";
    }

    const msg = error?.message || "";

    // שגיאות לפי קוד HTTP (מגיעות מ-fetchWithAuth)
    if (msg.includes("401") || msg.toLowerCase().includes("unauthorized") || msg.toLowerCase().includes("invalid token") || msg.toLowerCase().includes("no token")) {
        return "פג תוקף ההתחברות. אנא התחבר מחדש.";
    }
    if (msg.includes("403") || msg.toLowerCase().includes("access denied") || msg.toLowerCase().includes("forbidden")) {
        return "אין לך הרשאה לבצע פעולה זו.";
    }
    if (msg.includes("404") || msg.toLowerCase().includes("not found")) {
        return "הפריט המבוקש לא נמצא.";
    }
    if (msg.includes("409") || msg.toLowerCase().includes("already exists")) {
        return "כתובת האימייל כבר קיימת במערכת.";
    }
    if (msg.includes("500") || msg.toLowerCase().includes("server error")) {
        return "שגיאה פנימית בשרת. נסה שוב מאוחר יותר.";
    }

    // שגיאות ולידציה מהשרת
    if (msg.toLowerCase().includes("missing required fields")) {
        return "יש למלא את כל השדות הנדרשים.";
    }
    if (msg.toLowerCase().includes("password must be at least")) {
        return "הסיסמה חייבת להכיל לפחות 6 תווים.";
    }
    if (msg.toLowerCase().includes("email must contain")) {
        return "כתובת האימייל אינה תקינה.";
    }
    if (msg.toLowerCase().includes("invalid email or password")) {
        return "אימייל או סיסמה שגויים.";
    }

    // שגיאות עגלה / הזמנה
    if (msg.toLowerCase().includes("out of stock") || msg.toLowerCase().includes("stock")) {
        return "אחד מהפריטים אינו במלאי בכמות המבוקשת.";
    }

    // אם הגיע הודעה ספציפית מהשרת – מציגים אותה
    if (msg && msg.length > 0 && msg.length < 120) {
        return msg;
    }

    // ברירת מחדל
    return "אירעה שגיאה בלתי צפויה. אנא נסה שוב.";
};


// עוטף fetch ומטפל בתשובות לא תקינות
// מחזיר את ה-data אם הכל תקין, זורק שגיאה עם הודעה מתאימה אחרת
export const safeFetch = async (url, options = {}) => {
    const response = await fetch(url, options);
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
        const err = new Error(data.message || `${response.status}`);
        err.status = response.status;
        throw err;
    }
    return data;
};
