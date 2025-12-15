// changing the innertext 
// adding event listeners to the button

// to maintain the data of cards
let cards = [];
// to maintain player data 
let player = {
playername : "PRACHU",
chips: 150
}
//display the data 
let data = document.getElementById("player-el");
data.textContent = player.playername + " " + "$" + player.chips

// text
let card = document.getElementById("cards")
let sum = document.getElementById("sum")

// buttons
let start = document.getElementById("butt")
let newgame = document.getElementById("butt2")

//verdict
let msgstr = "";
let message = document.getElementById("message")

//blackjack or not 
let hasblackjack = false

// to track whether the round is over or not 
let isalive = false

function getrandomcard(){
let randomcard  = Math.floor(Math.random()*13) + 1
return randomcard
}
// start the game
start.addEventListener('click', function(){
isalive = true
let firstcard  = getrandomcard()
let secondcard = getrandomcard()

cards = [firstcard,secondcard]
rendergame()
})

// renders the game during the playing the process
let sumcards = 0
function rendergame(){
card.textContent = "CARDS: "

for(let i = 0; i < cards.length; i++){
card.textContent += " " + cards[i];
sumcards += cards[i]
}

sum.textContent = "SUM: " + " " + sumcards

// logic

if(sumcards > 21) {
    msgstr = "You are out of the game !! refresh to play again"
    isalive = false
    cards = []
    sumcards = 0
}

else if(sumcards === 21) {
    msgstr = "You have got blackjack!!!"; 
    hasblackjack = true;
    cards = []
    sumcards = 0
}

else msgstr = "Do you want to draw a new card"

message.textContent = msgstr;


}

//when choosing newcard (can use only if isalive -> true && not got blacjack)

function newcard(){
if(isalive === true && hasblackjack === false){
cards.push(getrandomcard());

rendergame();
}
}


