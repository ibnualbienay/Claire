let nama =
localStorage.getItem("username") || "Clairé User";


let email =
localStorage.getItem("email") || "user@claire.com";



document.getElementById("username").innerHTML = nama;

document.getElementById("email").innerHTML = email;


document.getElementById("name2").innerHTML = nama;

document.getElementById("email2").innerHTML = email;




function logout(){

    localStorage.removeItem("login");

    localStorage.removeItem("username");

    localStorage.removeItem("email");


    alert("Logout berhasil");

    location.href="landing.html";

}