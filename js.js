
const tzolelot = []; // מערך שמכיל את כל הצוללות במשחק
const Foundedarr = []; // מערך שמציין אילו צוללות כבר התגלו
let points = 50; // טעינת הנקודות אם קיימות
let misses = 0; // משתנה לספירת החטאות
let gameOver = false; // משתנה למניעת המשך המשחק לאחר הפסד
let user=JSON.parse(localStorage.getItem("user"))

// פונקציה שבודקת אילו צוללות נחשפו במלואן
function updatePoint(){
    const users = JSON.parse(localStorage.getItem("users"));
        
   users.map(u=>
        {
          if(u.password==user.password && u.name==user.name)  
            u.points+=points
        })
        localStorage.setItem("users", JSON.stringify(users)); 
}



function check() {
    let arrTzolelot = [];
    tzolelot.forEach((item, index) => {
        let inFound = true;
        item.cells.forEach(pos => {
            if (pos.bool) { // אם עדיין יש חלק בצוללת שלא נמצא
                inFound = false;
            }
        });
        if (inFound) {
            arrTzolelot.push({ len: item.cells.length, ind: index });
        }
    });
    if (arrTzolelot.length === 0) return;
    if (arrTzolelot.length === tzolelot.length) {
       
        updatePoint();
        alert("ניצחת!");
        return;
    }
    let str = "";
    arrTzolelot.forEach(item => {
        if (!Foundedarr[item.ind]) {
            Foundedarr[item.ind] = true;
            str += ` מצאת צוללת בגודל ${item.len}!\n`;
        }
    });
    if (str !== "") alert(str);
}

// פונקציה שבודקת אם צוללת חופפת עם צוללת אחרת
function isOverlap(cells) {
    return tzolelot.some(submarine =>
        submarine.cells.some(pos =>
            cells.some(newPos => pos.i === newPos.i && pos.j === newPos.j)
        )
    );
}


function restartGame(){
  
    window.location.href="./main.html"
}
// פונקציה שממקמת את הצוללות בלוח המשחק באופן אקראי
function randZolelot(sizeZolelet) {
    const sizeZolelot = [5, 4, 3, 2]; // גדלי הצוללות
    sizeZolelot.forEach(size => {
        let placed = false;
        while (!placed) {
            let dir = Math.random() < 0.5 ? 'col' : 'row'; // קביעה אקראית של כיוון הצוללת
            let i = Math.floor(Math.random() * (dir === 'col' ? sizeZolelet - size + 1 : sizeZolelet));
            let j = Math.floor(Math.random() * (dir === 'row' ? sizeZolelet - size + 1 : sizeZolelet));
            let cells = [];
            for (let index = 0; index < size; index++) {
                cells.push({ i: dir === 'col' ? i + index : i, j: dir === 'row' ? j + index : j, bool: true });
            }
            if (!isOverlap(cells)) {
                tzolelot.push({ dir, cells });
                placed = true;
            }
        }
    });
    Foundedarr.length = tzolelot.length;
    Foundedarr.fill(false);
}

// פונקציה שמפעילה את הודעת ה-Game Over
function showGameOver() {

    const modal = document.createElement("div");
    modal.id = "gameOverModal";
    modal.innerHTML = `
        <div class='modal-content'>
            <h2>Game Over</h2>
            <p>סיימת את המשחק! נסה שוב.</p>
            <button onclick='restartGame()'>התחל מחדש</button>
        </div>
    `;
    document.body.appendChild(modal);
}



// פונקציה שמופעלת עם טעינת הדף ומכינה את הלוח
window.onload = () => {
    
    const lenLevel = [5, 7, 10]; // גדלי לוחות לפי רמות
    const level = JSON.parse(localStorage.getItem("level")) || 1;
    randZolelot(lenLevel[level - 1]);
    const board = document.getElementById("board");
    const scoreDisplay = document.createElement("h2");
    scoreDisplay.id = "score";
    scoreDisplay.textContent = `נקודות: ${points}`;
    document.body.prepend(scoreDisplay);

    for (let i = 0; i < lenLevel[level - 1]; i++) {
        const row = document.createElement('div');
        row.className = "row";
        for (let j = 0; j < lenLevel[level - 1]; j++) {
            const cell = document.createElement('div');
            cell.className = "cell";
            cell.id = `${i},${j}`;
            cell.addEventListener('click', () => {
                if (gameOver) return; // מניעה מהשחקן ללחוץ לאחר Game Over
                if (points <= 0) return;
                const [ci, cj] = cell.id.split(',').map(Number);
                let isFound = false;
                tzolelot.forEach(item => {
                    item.cells.forEach(pos => {
                        if (pos.i === ci && pos.j === cj) {
                            pos.bool = false;
                            isFound = true;
                            cell.style.backgroundColor = 'gray'; // שינוי צבע לפגיעה
                            points += 5; // תוספת נקודות על פגיעה
                        }
                    });
                });
                if (!isFound) {
                    cell.style.backgroundColor = 'blue'; // שינוי צבע להחטאה
                    points -= 5; // הורדת נקודות על החטאה
                    misses++;
                }
                document.getElementById("score").textContent = `נקודות: ${points}`;
                localStorage.setItem("points", points); // שמירת הניקוד
                if (misses >= 30 || points <= 0) {
                    gameOver = true;
                    showGameOver();
                } else {
                    check(); // בדיקה אם כל צוללת נחשפה
                }
            });
            row.appendChild(cell);
        }
        board.appendChild(row);
    }
};


