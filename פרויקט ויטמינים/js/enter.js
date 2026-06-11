function login(push = true) {
    const temp = document.getElementById("loginTemplate")
    const clone = temp.content.cloneNode(true);
    document.getElementById("content").innerHTML = '';
    document.getElementById("content").appendChild(clone);

    if (history.state?.page !== "login")
        history.pushState({ page: "login" }, '', '');

    document.getElementById("BtnSignUp").addEventListener("click", () => { signUp(); });
    document.getElementById("loginBTN").addEventListener("click", () => {
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        if (!email || !password) {
            alert("יש למלא את כל השדות.");
            return;
        }
        const isValidEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
        if (!isValidEmail) {
            alert("מייל לא תקין")
            return;
        }
        const body = JSON.stringify({ email, password });
        FXMLSend("POST", "api/clients/login", body, (responseText) => {
            localStorage.setItem("currentUser", responseText);
            startApp();
        });
    });
}

function signUp(push = true) {
    const temp = document.getElementById("signUpTemplate")
    const clone = temp.content.cloneNode(true);
    document.getElementById("content").innerHTML = '';
    document.getElementById("content").appendChild(clone);

    if (push && history.state?.page !== "signUp")
        history.pushState({ page: "signUp" }, '', '');


    document.getElementById("BtnLogin").addEventListener("click", () => { login(); });
    document.getElementById("signUpBTN").addEventListener("click", () => {
        const name = document.getElementById("newUserName").value;
        const email = document.getElementById("newEmail").value;
        const password = document.getElementById("newPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        if (!email || !password || !name || !confirmPassword) {
            alert("יש למלא את כל השדות.");
            return;
        }
        if (password !== confirmPassword) {
            alert("הסיסמאות אינן תואמות.");
            return;
        }
        const isValidEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
        if (!isValidEmail) {
            alert("מייל לא תקין")
            return;
        }
        const newClient = new Client(name, email, password);
        const body = JSON.stringify(newClient);
        FXMLSend("POST", "api/clients/signup", body, (responseText) => {
            localStorage.setItem("currentUser", responseText);
            startApp();
        });
    });
}
