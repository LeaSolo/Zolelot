
function register() {
    const name = document.getElementById("regName").value;
    const id = document.getElementById("regID").value;
    const password = document.getElementById("regPassword").value;
    
    if (name && id && password) {
        const user = { name, id, password, points: 0 };

        localStorage.setItem("user", JSON.stringify(user));
        const users=localStorage.getItem("users")?JSON.parse(localStorage.getItem("users")):[]
        users.push(user)
        localStorage.setItem("users", JSON.stringify(users));
        alert("ההרשמה הצליחה! כעת ניתן להתחבר.");
        window.location.href='./page_main.html'
    } else {
        alert("נא למלא את כל השדות.");
    }
}

function login() {
    const name = document.getElementById("loginName").value;
    const password = document.getElementById("loginPassword").value;
    
    const users = JSON.parse(localStorage.getItem("users"));
    let user=users.find(u=>u.password==password && u.name==name)
    if (user) {   localStorage.setItem("user", JSON.stringify(user));
        //alert(`ברוך הבא, ${user.name}! יש לך ${user.points} נקודות.`);
 window.location.href='./page_main.html'
        // כאן ניתן להפנות את המשתמש לדף המשחק
    } else {
        alert("שם משתמש או סיסמה אינם נכונים.");
    }
}
