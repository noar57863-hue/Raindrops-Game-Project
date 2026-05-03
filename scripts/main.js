/**
 * ניהול טופס הכניסה למשחק.
 * מאזין לאירוע השליחה (submit), אוסף את נתוני השחקן ומעביר אותו לדף המשחק.
 * @author נועה רווח
 */

// מציאת הטופס ב-HTML והוספת מאזין לאירוע שליחה (לחיצה על כפתור השליחה או Enter)
document.getElementById('loginForm').addEventListener('submit', (e) => {
    
    /**
     * מניעת התנהגות ברירת המחדל של הדפדפן.
     * כברירת מחדל, שליחת טופס מרעננת את הדף. אנו מונעים זאת כדי לשלוט במעבר הדפים דרך JS.
     */
    // פקודה שעוצרת את הרענון האוטומטי של הדף כדי שנוכל לבצע פעולות לפני המעבר
    e.preventDefault(); 

    // שליפת הטקסט שהמשתמש הקליד בתוך שדה השם (input)
    const name = document.getElementById('username').value; 
    
    // שליפת הערך שנבחר בתוך שדה בחירת רמת הקושי (select)
    const level = document.getElementById('level').value; 
    
    /**
     * ניווט לדף המשחק (מעבר דף).
     * אנו משתמשים ב-Query Parameters כדי להעביר את השם והרמה לדף הבא.
     * הפונקציה encodeURIComponent מבטיחה שתווים מיוחדים (כמו עברית או רווחים) יעברו בצורה תקינה בכתובת ה-URL.
     */
    // פקודה שמעבירה אותנו לדף המשחק ומוסיפה לכתובת ה-URL את השם והרמה כפרמטרים
    // הפונקציה encodeURIComponent דואגת ששמות בעברית לא יישברו בכתובת האתר
    window.location.href = `pages/game.html?name=${encodeURIComponent(name)}&level=${level}`;
});