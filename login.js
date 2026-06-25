function login(){

    let username =
    document.getElementById("username").value;

    let password =
    document.getElementById("password").value;

    if(!username || !password)
        return alert("Isi username dan password dulu");

    localStorage.setItem("login","true");
    localStorage.setItem("username",username);
    localStorage.setItem("email",`${username}@claire.com`);

    alert("Login berhasil");
    location.href="home.html";
}