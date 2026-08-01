let loginStatus = localStorage.getItem("orbitalLogin");


if(loginStatus !== "true"){

    alert("Please login first!");

    window.location.href="login.html";

}



// Future leaderboard data can be added here


let teams = [

    {
        rank:1,
        name:"Team Alpha",
        points:100,
        wins:5
    },

    {
        rank:2,
        name:"Akatsuki Warriors",
        points:80,
        wins:4
    },

    {
        rank:3,
        name:"Orbital Legends",
        points:65,
        wins:3
    }

];

console.log(teams);
