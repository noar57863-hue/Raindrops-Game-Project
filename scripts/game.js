/**
 * פרויקט סיום JS - משחק איסוף טיפות
 * @author נועה רווח
 */

// ייבוא הפונקציה ששומרת את התוצאה לקובץ חיצוני
import { saveGameResult } from './storage.js'; 

/**
 * אובייקט הגדרות המשחק המרכזי (State)
 */
const gameConfig = {
    // משתנה שיכיל את שם השחקן
    playerName: "",  
    // משתנה שסופר את הניקוד
    score: 0,  
    // משתנה שסופר כמה טיפות נפלו לרצפה      
    misses: 0, 
    // הגדרה של כמות הפסילות המקסימלית שמותרת         
    maxMisses: 20,      
    // מערך ריק שיאחסן את כל הטיפות שכרגע על המסך
    drops: [],          
    // המהירות שבה הטיפות יורדות למטה
    speed: 5,           
    // משתנה בוליאני (אמת/שקר) שבודק אם המשחק נגמר
    isGameOver: false,  
    // הגדרת הרוחב של הסל בפיקסלים
    basketWidth: 100,   
    // משתנה שעוקב באיזה שלב השחקן נמצא
    currentLevel: 1     
};

/**
 * מאזין לאירוע טעינת הדף - מתחיל כשפותחים את הדפדפן
 */
window.addEventListener('load', () => {
    // יצירת אובייקט שקורא את הפרמטרים שנשלחו בכתובת ה-URL
    const params = new URLSearchParams(window.location.search);
    // שליפת השם מהכתובת, אם אין שם נשתמש בברירת מחדל "שחקן"
    gameConfig.playerName = params.get('name') || "שחקן";
    // הצגת שם השחקן בתוך האלמנט המתאים ב-HTML
    document.getElementById('displayName').textContent = gameConfig.playerName;
    
    // הוספת מאזין למקלדת: כשלוחצים על מקש, תופעל הפונקציה handleMovement
    document.addEventListener('keydown', handleMovement);
    
    // מנגנון שמאפשר להשמיע צלילים לאחר לחיצה ראשונה על העכבר (דרישת דפדפן)
    document.addEventListener('mousedown', () => {
        // הדפסת הודעה לקונסולה על איתחול הסאונד
        console.log("Audio context initialized");
    }, { once: true }); // האירוע יקרה רק פעם אחת

    // קריאה לפונקציה שמתחילה את המשחק
    startGame();
});

/**
 * פונקציה המפעילה את המשחק
 */
const startGame = () => {
    // יצירת לולאת זמן שיוצרת פריט חדש בכל 1000 מילישניות (שנייה אחת)
    const dropInterval = setInterval(() => {
        // אם המשחק נגמר, תפסיק את הלולאה
        if (gameConfig.isGameOver) {
            // עצירת הלולאה
            clearInterval(dropInterval);
            // יציאה מהפונקציה
            return;
        }
        // קריאה לפונקציה שיוצרת טיפה חדשה
        createItem();
    }, 1000); 
    // התחלת לולאת הרינדור (התנועה החלקה של המשחק)
    requestAnimationFrame(updateFrame);
};

/**
 * יצירת אלמנט חדש והוספתו למסך
 */
const createItem = () => {
    // יצירת אלמנט div חדש בזיכרון
    const item = document.createElement('div');
    // הגרלת מספר רנדומלי בין 0 ל-1
    const rand = Math.random();

    // לוגיקה לבחירת סוג הפריט לפי ההסתברות שיצאה בהגרלה
    if (rand > 0.88) { 
        // הוספת עיצוב של זהב
        item.classList.add('gold-drop'); 
        // שמירת מידע על סוג הפריט בתוך האלמנט
        item.dataset.type = 'gold'; 
    } else if (rand > 0.75) { 
        // הוספת עיצוב של פצצה
        item.classList.add('bomb'); 
        // שמירת מידע על סוג הפריט בתוך האלמנט
        item.dataset.type = 'bomb'; 
    } else {
        // הוספת עיצוב של טיפה רגילה
        item.classList.add('drop'); 
        // שמירת מידע על סוג הפריט בתוך האלמנט
        item.dataset.type = 'drop'; 
    }
    
    // הגרלת מיקום אופקי רנדומלי בתוך רוחב החלון
    const randomX = Math.floor(Math.random() * (window.innerWidth - 40));
    // הצבת הפריט במיקום האופקי שהוגרל
    item.style.left = `${randomX}px`;
    // הצבת הפריט בראש המסך
    item.style.top = "0px";
    
    // הוספת האלמנט שיצרנו לתוך המכולה של המשחק ב-HTML
    document.getElementById('gameContainer').appendChild(item);
    // הוספת האלמנט למערך הטיפות כדי שנוכל להזיז אותו בהמשך
    gameConfig.drops.push(item);
};

/**
 * לולאת הרינדור הראשית - אחראית על התנועה
 */
const updateFrame = () => {
    // אם המשחק נגמר, צא מהפונקציה ואל תעדכן יותר
    if (gameConfig.isGameOver) return;

    // מעבר על מערך הטיפות ועדכון המיקום שלהן
    gameConfig.drops = gameConfig.drops.filter(item => {
        // קריאת המיקום הנוכחי של הטיפה מלמעלה
        let top = parseInt(item.style.top);
        // הוספת המהירות למיקום הנוכחי
        top += gameConfig.speed; 
        // עדכון המיקום החדש ב-CSS של האלמנט
        item.style.top = `${top}px`;

        // בדיקה האם הטיפה פגעה בסל
        if (checkCollision(item)) {
            // הפעלת פונקציית התפיסה
            handleCatch(item);
            // החזרת false כדי שהטיפה תוסר מהמערך
            return false; 
        }

        // בדיקה האם הטיפה עברה את גובה המסך
        if (top > window.innerHeight - 50) {
            // אם זו טיפה רגילה, נרשום פסילה
            if (item.dataset.type === 'drop') handleMiss(); 
            // הסרת האלמנט מהמסך
            item.remove();
            // הסרת הטיפה מהמערך
            return false;
        }
        // אם הטיפה עדיין באוויר, השאר אותה במערך
        return true;
    });

    // קריאה חוזרת לפונקציה כדי ליצור אנימציה מתמשכת וחלקה
    requestAnimationFrame(updateFrame);
};

/**
 * טיפול בתפיסה של פריט
 */
const handleCatch = (item) => {
    // בדיקה מה סוג הפריט שנתפס
    const type = item.dataset.type;
    // משתנה לנתיב קובץ האודיו
    let audioFile = '';

    // עדכון הניקוד ובחירת הצליל המתאים לפי סוג הפריט
    if (type === 'gold') {
        // תוספת ניקוד גדולה לזהב
        gameConfig.score += 50; 
        // הגדרת קובץ צליל לזהב
        audioFile = '../assets/gold.mp3'; 
    } else if (type === 'bomb') {
        // הורדת ניקוד
        gameConfig.score = Math.max(0, gameConfig.score - 50); 
        // הגדרת קובץ צליל לפצצה
        audioFile = '../assets/explosio.mp3';
    } else {
        // ניקוד רגיל
        gameConfig.score += 10; 
        // הגדרת קובץ צליל לטיפה
        audioFile = '../assets/drop.mp3'; 
    }

    // השמעת הצליל שנבחר
    if (audioFile) {
        // יצירת אובייקט אודיו חדש
        const sound = new Audio(audioFile);
        // איתחול זמן הצליל
        sound.currentTime = 0; 
        // הפעלת הצליל
        sound.play().catch(() => {}); 
        
        // עצירת הצליל אחרי 3 שניות
        sound.addEventListener('timeupdate', function() {
            if (this.currentTime >= 3) {
                // הפסקת הצליל
                this.pause();
            }
        });
    }

    // עדכון תצוגת הניקוד על המסך
    document.getElementById('score').textContent = gameConfig.score;
    // בדיקה האם השחקן הגיע לניקוד שמעלה אותו שלב
    checkLevelUp(); 
    // הסרת הפריט מהמסך
    item.remove();
};

/**
 * בדיקת מעבר לשלב 2
 */
const checkLevelUp = () => {
    // בדיקת תנאי לעליית שלב
    if (gameConfig.score >= 200 && gameConfig.currentLevel === 1) {
        // עדכון השלב
        gameConfig.currentLevel = 2; 
        // הגברת המהירות
        gameConfig.speed += 2.5; 
        
        // מציאת הסל
        const basket = document.getElementById('basket');
        // הוספת קלאס CSS שמקטין את הסל
        basket.classList.add('basket-small');
        // עדכון המשתנה של רוחב הסל
        gameConfig.basketWidth = 70; 
        
        // הוספת קלאס CSS שמשנה את רקע הדף
        document.body.classList.add('level-2-bg');
        
        // הצגת הודעת מעבר שלב
        showLevelMessage("שלב 2: הסערה מתחילה!");
    }
};

/**
 * הצגת הודעה זמנית על המסך
 */
const showLevelMessage = (text) => {
    // מציאת אלמנט ההודעה
    const msg = document.getElementById('levelMessage');
    if (msg) {
        // קביעת הטקסט
        msg.textContent = text; 
        // הצגת האלמנט
        msg.style.display = 'block'; 
        // העלמת ההודעה אחרי 3 שניות
        setTimeout(() => { msg.style.display = 'none'; }, 3000);
    }
};

/**
 * ניהול החמצות
 */
const handleMiss = () => {
    // הוספת 1 למונה הפסילות
    gameConfig.misses++;
    // מציאת אלמנט תצוגת הפסילות
    const missesDisplay = document.getElementById('missesCount');
    // עדכון תצוגת הפסילות על המסך
    if (missesDisplay) missesDisplay.textContent = gameConfig.misses;

    // בדיקה אם נגמרו הפסילות
    if (gameConfig.misses >= gameConfig.maxMisses) {
        // סיום המשחק
        endGame();
    }
};

/**
 * טיפול בתנועת הסל
 */
const handleMovement = (e) => {
    // מניעת תנועה אם המשחק נגמר
    if (gameConfig.isGameOver) return;
    // מציאת הסל
    const basket = document.getElementById('basket');
    // קריאת המיקום הנוכחי של הסל
    let left = basket.offsetLeft;
    // הגדרת קפיצת התנועה
    const step = 45; 

    // טיפול בתנועה שמאלה
    if (e.key === "ArrowLeft" && left > 0) {
        // הזזה שמאלה
        basket.style.left = `${left - step}px`;
    } 
    // טיפול בתנועה ימינה
    else if (e.key === "ArrowRight" && left < window.innerWidth - gameConfig.basketWidth) {
        // הזזה ימינה
        basket.style.left = `${left + step}px`;
    }
};

/**
 * בדיקת התנגשות בין טיפה לסל
 */
const checkCollision = (item) => {
    // קבלת מלבן המיקום של הסל
    const b = document.getElementById('basket').getBoundingClientRect();
    // קבלת מלבן המיקום של הטיפה
    const d = item.getBoundingClientRect();
    // לוגיקה לבדיקת חפיפה
    return !(d.bottom < b.top || d.top > b.bottom || d.right < b.left || d.left > b.right);
};

/**
 * פונקציית סיום המשחק
 */
const endGame = () => {
    // עדכון מצב המשחק
    gameConfig.isGameOver = true;
    // שמירת התוצאה
    saveGameResult(gameConfig.playerName, gameConfig.score); 
    // הצגת השם ב-Modal
    document.getElementById('finalPlayerName').textContent = gameConfig.playerName;
    // הצגת הניקוד ב-Modal
    document.getElementById('finalScore').textContent = gameConfig.score;
    // הצגת חלון הסיום
    const modal = document.getElementById('gameOverModal');
    if (modal) modal.style.display = 'flex';
};