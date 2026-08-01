document.getElementById("signupForm").addEventListener("submit", function(e){

    e.preventDefault();


    let username = document.getElementById("username").value;

    let phone = document.getElementById("phone").value;

    let password = document.getElementById("password").value;

    let confirmPassword = document.getElementById("confirmPassword").value;



    if(password !== confirmPassword){

        alert("Password does not match!");

        return;

    }



    let userData = {

        username: username,

        phone: phone,

        password: password

    };



    localStorage.setItem(
        "orbitalUser",
        JSON.stringify(userData)
    );



    alert("Account Created Successfully!");



    window.location.href="login.html";


});
