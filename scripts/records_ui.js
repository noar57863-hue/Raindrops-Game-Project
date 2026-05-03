/**
 * ניהול תצוגת טבלת השיאים.
 * אחראי על שליפת נתוני המשחק מהאחסון המקומי והצגתם בטבלה מעוצבת למשתמש.
 * @author נועה רווח
 */
import { getTopScores } from './storage.js'; // ייבוא הפונקציה ששולפת את השיאים מה-LocalStorage

/**
 * מאזין לאירוע טעינת מבנה ה-DOM.
 * מבטיח שהקוד ירוץ רק לאחר שאלמנט הטבלה קיים בדף.
 */
window.addEventListener('DOMContentLoaded', () => {
    // מציאת גוף הטבלה ב-HTML שבו נשתול את השורות
    const tableBody = document.querySelector('#recordsTable tbody');
    
    // בדיקת תקינות: אם גוף הטבלה לא נמצא בדף, נפסיק את הביצוע כדי למנוע שגיאות
    if (!tableBody) return;

    /**
     * שליפת הנתונים הגולמיים מה-Storage.
     * הנתונים מתקבלים כמערך של אובייקטים המכילים שם וניקוד.
     */
    // קריאה לפונקציה מהקובץ החיצוני שנותנת לנו את המידע השמור
    const records = getTopScores();

    // מחיקת כל הטקסט או השורות הישנות שיש בטבלה כדי להתחיל מחדש
    tableBody.textContent = '';

    /**
     * טיפול במקרה של טבלה ריקה.
     * במידה ואין עדיין נתונים באחסון, תוצג שורה המזמינה את המשתמש לשחק.
     */
    // בדיקה אם המערך שחזר מה-Storage ריק
    if (records.length === 0) {
        // יצירת שורה חדשה בזיכרון
        const row = document.createElement('tr');
        // הכנסת טקסט לשורה שמתפרס על פני שתי העמודות
        row.innerHTML = `<td colspan="2">עדיין אין שיאים. הגיע הזמן לשחק!</td>`;
        // הוספת השורה הפיזית לתוך הטבלה בדף
        tableBody.appendChild(row);
        return;
    }

    /**
     * דרישת חובה: מיון מותאם אישית (Sort).
     * המערך ממוין מהגבוה לנמוך לפי ערך ה-score של כל אובייקט.
     */
    // שימוש במטודת sort כדי לסדר את השחקנים לפי הניקוד שלהם (מהגבוה לנמוך)
    const sortedRecords = records.sort((a, b) => b.score - a.score);

    /**
     * דרישת חובה: שימוש ב-Higher Order Function (forEach).
     * מעבר על 10 התוצאות הגבוהות ביותר ויצירת אלמנטים דינאמיים ב-DOM עבור כל שורה.
     */
    // לקיחת 10 האיברים הראשונים בלבד ומעבר על כל אחד מהם עם לולאת forEach
    sortedRecords.slice(0, 10).forEach(record => {
        // יצירת אלמנט של שורת טבלה (tr)
        const row = document.createElement('tr');

        // יצירת תא (td) עבור שם השחקן
        const nameCell = document.createElement('td');
        // הכנסת השם מתוך האובייקט הנוכחי לתוך התא
        nameCell.textContent = record.name;

        // יצירת תא (td) עבור הניקוד
        const scoreCell = document.createElement('td');
        // הכנסת הניקוד מתוך האובייקט הנוכחי לתוך התא
        scoreCell.textContent = record.score;

        // חיבור התאים לתוך השורה שיצרנו
        row.appendChild(nameCell);
        row.appendChild(scoreCell);

        /**
         * דרישת חובה: גישה לאלמנטים לפי הקשר (בנים/אחים).
         * כאן אנו ניגשים לבן הראשון של השורה (שם השחקן) ומוסיפים לו הדגשה.
         */
        // פנייה לילד הראשון של השורה (התא של השם) כדי להדגיש אותו ב-CSS
        const firstCell = row.children[0]; 
        if (firstCell) {
            // הפיכת הטקסט למודגש (Bold) דרך ה-Style
            firstCell.style.fontWeight = 'bold';
        }

        // הוספת השורה המוכנה עם כל הנתונים שלה לתוך גוף הטבלה ב-HTML
        tableBody.appendChild(row);
    });
    
});