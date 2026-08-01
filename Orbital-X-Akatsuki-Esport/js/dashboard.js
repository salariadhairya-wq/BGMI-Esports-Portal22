let loginStatus = localStorage.getItem("orbitalLogin");


if(loginStatus !== "true"){

    alert("Please login first!");

    window.location.href="login.html";

}
