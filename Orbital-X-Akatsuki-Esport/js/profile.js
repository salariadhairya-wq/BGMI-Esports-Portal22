let userData = localStorage.getItem("orbitalUser");


if(userData == null){

    alert("No account found!");

    window.location.href="signup.html";

}



else{


    let user = JSON.parse(userData);


    document.getElementById("profileName").innerHTML =
    user.username;


    document.getElementById("profilePhone").innerHTML =
    user.phone;


}




function logout(){


    localStorage.removeItem("orbitalLogin");


    alert("Logged out successfully");


    window.location.href="login.html";


}
