let seats = 30;

const counter = document.getElementById("countdown");

setInterval(()=>{

if(seats>0){

seats--;

counter.innerHTML = "Only " + seats + " Seats Remaining";

}

},4000);