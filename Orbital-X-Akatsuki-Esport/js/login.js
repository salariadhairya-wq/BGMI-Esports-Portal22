document.getElementById("loginForm").addEventListener("submit", function(e){

    e.preventDefault();


    let phone = document.getElementById("loginPhone").value;

    let password = document.getElementById("loginPassword").value;



    let savedUser = localStorage.getItem("orbitalUser");



    if(savedUser == null){

        alert("Account not found! Please signup first.");

        window.location.href="signup.html";

        return;

    }



    let user = JSON.parse(savedUser);



    if(phone === user.phone && password === user.password){


        localStorage.setItem(
            "orbitalLogin",
            "true"
        );


        alert("Login Successful!");


        window.location.href="dashboard.html";


    }


    else{


        alert("Wrong Mobile Number or Password");


    }



});
