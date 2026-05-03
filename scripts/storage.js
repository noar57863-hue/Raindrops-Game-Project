/**
 * ניהול שמירה ושליפה של נתוני המשחק מה-LocalStorage.
 * קובץ זה אחראי על התקשורת עם זיכרון הדפדפן לצורך שמירת שיאים ושליפתם.
 * @author נועה רווח
 */

/**
 * שמירת תוצאת משחק חדשה.
 * הפונקציה שולפת את הנתונים הקיימים, מוסיפה את התוצאה החדשה ושומרת חזרה.
 * @param {string} playerName - שם השחקן
 * @param {number} playerScore - הניקוד שהושג
 */
export const saveGameResult = (playerName, playerScore) => {
    // פקודה שניגשת לזיכרון הדפדפן (LocalStorage) ומבקשת את המידע תחת המפתח 'gameRecords'
    const rawData = localStorage.getItem('gameRecords');
    
    /**
     * המרת המידע ממחרוזת (String) למערך של אובייקטים (Array).
     * אם אין מידע קודם (rawData ריק), ייווצר מערך ריק [].
     */
    // JSON.parse הופך את הטקסט שחזר מהזיכרון חזרה למערך שאפשר לעבוד איתו ב-JS
    const records = rawData ? JSON.parse(rawData) : [];
    
    // יצירת אובייקט חדש עם נתוני המשחק הנוכחי והוספתו לסוף המערך הקיים
    records.push({ 
        name: playerName, // שמירת שם השחקן
        score: playerScore, // שמירת הניקוד
        date: new Date().toLocaleDateString() // יצירת תאריך נוכחי בפורמט קריא ושמירתו
    });
    
    /**
     * שמירת המערך המעודכן באחסון המקומי.
     * מכיוון ש-LocalStorage תומך רק במחרוזות, אנו ממירים את המערך בעזרת JSON.stringify.
     */
    // JSON.stringify הופך את המערך חזרה לטקסט ארוך, ו-setItem שומרת אותו בזיכרון הדפדפן
    localStorage.setItem('gameRecords', JSON.stringify(records));
};

/**
 * שליפת כל רשומות המשחק השמורות.
 * @returns {Array} מערך של אובייקטי תוצאות, או מערך ריק אם אין נתונים.
 */
export const getTopScores = () => {
    // שליפת המידע הגולמי (הטקסטואלי) מהזיכרון
    const rawData = localStorage.getItem('gameRecords');
    
    /**
     * החזרת הנתונים לאחר המרה מפורמט JSON לאובייקט JS.
     * אם הזיכרון ריק, הפונקציה תחזיר מערך ריק [].
     */
    return rawData ? JSON.parse(rawData) : [];
};