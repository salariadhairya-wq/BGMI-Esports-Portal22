document.getElementById("registerForm").addEventListener("submit", function(e){

    e.preventDefault();



    let tournament = document.getElementById("tournament").value;

    let teamName = document.getElementById("teamName").value;

    let captain = document.getElementById("captain").value;

    let whatsapp = document.getElementById("whatsapp").value;

    let player1 = document.getElementById("player1").value;

    let player2 = document.getElementById("player2").value;

    let player3 = document.getElementById("player3").value;

    let player4 = document.getElementById("player4").value;




    let message = 
`🔥 Orbital X Akatsuki Esport Registration 🔥

Tournament:
${tournament}

Team Name:
${teamName}

Captain Name:
${captain}

Captain WhatsApp:
${whatsapp}

Players:

1. ${player1}

2. ${player2}

3. ${player3}

4. ${player4}

Thank You For Registering`;



    let phoneNumber = "917589231870";



    let whatsappURL = 
"https://wa.me/" + phoneNumber + "?text=" + encodeURIComponent(message);



    window.open(whatsappURL, "_blank");



});


// ===== SAVE TEAM REGISTRATION FOR ADMIN PANEL =====


let saveTeamButton = document.getElementById("registerForm");


if(saveTeamButton){


saveTeamButton.addEventListener("submit", function(){


let teamData = {


tournament:
document.getElementById("tournament").value,


teamName:
document.getElementById("teamName").value,


captain:
document.getElementById("captain").value,


whatsapp:
document.getElementById("whatsapp").value,


players:[

document.getElementById("player1").value,

document.getElementById("player2").value,

document.getElementById("player3").value,

document.getElementById("player4").value

]


};




let oldData =
JSON.parse(localStorage.getItem("teamRegistrations")) || [];



oldData.push(teamData);



localStorage.setItem(
"teamRegistrations",
JSON.stringify(oldData)
);



});


}
