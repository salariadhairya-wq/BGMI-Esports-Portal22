function adminLogin(){


let password = document.getElementById("adminPassword").value;



if(password === "BHUWNENDRA"){


document.getElementById("loginBox").style.display="none";


document.getElementById("adminPanel").style.display="block";



localStorage.setItem(
"orbitalAdmin",
"true"
);



}

else{


alert("Wrong Admin Password");


}


}





function logoutAdmin(){


localStorage.removeItem("orbitalAdmin");


alert("Admin Logout Successful");


window.location.href="admin.html";


}




let registrations = localStorage.getItem("teamRegistrations");



if(registrations){


document.getElementById("teamData").innerHTML = registrations;


}


// ===== ADD ON : DISPLAY REGISTERED TEAMS =====


window.addEventListener("load", function(){


let teams = JSON.parse(
localStorage.getItem("teamRegistrations")
);



if(teams && teams.length > 0){


let box = document.createElement("div");


box.className = "admin-card";



let title = document.createElement("h3");

title.innerHTML = "Registered Teams";


box.appendChild(title);




teams.forEach(function(team, index){



let teamBox = document.createElement("div");


teamBox.style.marginTop="20px";

teamBox.style.padding="15px";

teamBox.style.background="rgba(255,255,255,0.08)";

teamBox.style.borderRadius="10px";



teamBox.innerHTML = `

<h4>
🔥 Team ${index + 1}
</h4>

<p>
Tournament: ${team.tournament}
</p>

<p>
Team Name: ${team.teamName}
</p>

<p>
Captain: ${team.captain}
</p>

<p>
Players:
<br>
${team.players.join("<br>")}
</p>

`;



box.appendChild(teamBox);



});




document
.getElementById("adminPanel")
.appendChild(box);



}



});
