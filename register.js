function register() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username == "" || password == "") {
        alert("Username dan password harus diisi!");
        return;
    }

    let akun = {
        username: username,
        password: password
    };

    localStorage.setItem("akun", JSON.stringify(akun));
    alert("Register berhasil!");
    window.location.href = "login.html";
}