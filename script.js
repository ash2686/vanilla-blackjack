// localStorage.removeItem("wallet");
let mainContainer = document.querySelector(".main-contianer");
let welcomeScreen = document.querySelector(".welcome-screen");
let mainGame = document.getElementsByClassName("main-game")[0];
let buyChipsBlock = document.querySelector(".buy-chips-block");
let newGame = document.querySelector("#new-game");
let buyChips = document.querySelector("#buy-chips");
let resetAmount = document.getElementById("reset-amount");
let walletDisplay = document.getElementById("wallet-display");
let walletBlock = document.getElementsByClassName("wallet-block")[0];

let playersDrawBlock = document.getElementsByClassName("players-draw-block")[0];
let dealersDrawBlock = document.getElementsByClassName("dealers-draw-block")[0];

let placeBet = document.getElementById("place-bet");
let setBet = document.getElementById("set-bet");
let placedBet = document.querySelector("#placed-bet");
let betAmount = 0;
let clearBet = document.getElementById("clear-bet");

let betFlag = false;

let hit = document.getElementById("hit");
let stay = document.getElementById("stay");
let double = document.getElementById("double");

let gameStatus = document.getElementsByClassName("game-status")[0];
let aceCount = 0;

let playersCards = [];
let dealersCards = [];

let playerScore = 0;
let dealerScore = 0;

let isFlipped = false;
let dealerFlag = false;
let gameFlag = false;

let bjCard = {};

let gameCount = Number(localStorage.getItem("gc")) || 0;
let dbj = Number(localStorage.getItem("dbj")) || 0;
let pbj = Number(localStorage.getItem("pbj")) || 0;

let playerWins =  Number(localStorage.getItem("pw")) || 0;
let dealerWins = Number(localStorage.getItem("dw")) || 0;
let pushGames = Number(localStorage.getItem("pg")) || 0;
let doubleBJ = Number(localStorage.getItem("doubleBJ")) || 0;
// let streak = document.getElementById(streak);

let playerStreak = Number(localStorage.getItem("playerStreak")) || 0;
let dealerStreak = Number(localStorage.getItem("dealerStreak")) || 0;

let highPlayerS = Number(localStorage.getItem("highPlayerS")) || 0;
let highDealerS = Number(localStorage.getItem("highDealerS")) || 0;

let tenValues = ["K", "Q", "J", "10"];

let closeCashier = document.querySelector("#close-cashier");

let moneyAmount = document.querySelectorAll(".dollar");

let purchaseAmount = 0;
let wallet = localStorage.getItem("wallet") || 0;

let newStart = document.getElementById("new-start");

let gcBlock = document.getElementsByClassName("games-count-block")[0];
let pwBlock = document.getElementsByClassName("player-win-block")[0];
let dwBlock = document.getElementsByClassName("dealer-win-block")[0];
let pgBlock = document.getElementsByClassName("push-game-block")[0];

 let playerPercentage = 0;
 let dealerPercentage = 0;
 let pushPercentage = 0;

gameStats(gameCount,playerWins,dealerWins,pushGames);

let playersTotal = 0;
let dealersTotal = 0;

let playersTotalH2 = document.getElementById("players-total");
let dealersTotalH2 = document.getElementById("dealers-total");

let playersTotalBlock = document.getElementsByClassName("players-total-block")[0];
let dealersTotalBlock = document.getElementsByClassName("dealers-total-block")[0];

let rebetAmount = 0;
let doubleBet = false;

// let doubleFlag = false;
let pbjFlag = false;

let draw = new Audio("./assets/sounds/draw.mp3");
let buttonPress = new Audio("./assets/sounds/button.mp3");
let lockBet = new Audio("./assets/sounds/lock.mp3");
let newSound = new Audio("./assets/sounds/game.mp3");
let gameOver = new Audio("./assets/sounds/over.mp3");

let pushGame = new Audio("./assets/sounds/push.mp3");
let playerVictory = new Audio("./assets/sounds/playerWins.mp3");
let dealerVictory = new Audio("./assets/sounds/dealerWins.mp3");
let playerBusted = new Audio("./assets/sounds/playerBusted.mp3");
let dealerBusted = new Audio("./assets/sounds/dealerBusted.mp3");

let bjPush = new Audio("./assets/sounds/blackjackPush.mp3");
let playerBJSound = new Audio("./assets/sounds/playerBJ.mp3");
let dealerBJSound = new Audio("./assets/sounds/dealerBJ.mp3");
newSound.volume = 0.1;

let gameSound = document.getElementById("game-sound");

let keysIcon = document.getElementById("keys-icon");
let quickGameBlock = document.querySelector(".quick-game");

// console.log(quickGameBlock.style.display === "none");

keysIcon.addEventListener("click",()=>{
  quickGameBlock.classList.toggle("show");
})


// console.log(gameSound)
gameSound.onclick=()=>{
     muteGameSound();
}

document.addEventListener("keydown",(event)=>{
   if (event.key.toLowerCase() === "m") {
        muteGameSound();
      }
  })


function muteGameSound(){
  if(gameSound.src.includes("volume.png")){
         gameSound.src = "./assets/icons/mute.png";

         draw.volume = 0;
         buttonPress.volume = 0;
         lockBet.volume = 0;
         newSound.volume = 0;
         gameOver.volume = 0;
         pushGame.volume = 0;
         playerVictory.volume = 0;
         dealerVictory.volume = 0;
         playerBusted.volume = 0;
         dealerBusted.volume = 0;
         bjPush.volume = 0;
         playerBJSound.volume = 0;
         dealerBJSound.volume = 0;
     }else{
      gameSound.src = "./assets/icons/volume.png";
        let sound = 0.5;

            draw.volume = sound;
         buttonPress.volume = sound;
         lockBet.volume = sound;
         newSound.volume = sound;
         gameOver.volume = sound;
         pushGame.volume = sound;
         playerVictory.volume = sound;
         dealerVictory.volume = sound;
         playerBusted.volume = sound;
         dealerBusted.volume = sound;
         bjPush.volume = sound;
         playerBJSound.volume = sound;
         dealerBJSound.volume = sound;

     }
}

// alert("Hello")

newStart.onclick = ()=>{
     newSound.play();
     newSound.currentTime = 0;
    // window.location.reload();
    resetGame();
}

if(wallet < 20){
    localStorage.removeItem("wallet");
}

const buttons = [stay, hit, double];
    let names = ["STAY","HIT","DOUBLE"]

        buttons.forEach((button,i) => {
        button.disabled = true;       
});

document.addEventListener('keydown', function(event) {
  if (event.code === 'Space' || event.key === 'ArrowUp') {
    // Optional: prevents the page from scrolling down
    event.preventDefault(); 

    if(gameFlag){
      gameStatus.text = "Game in progress";
      // gameFlag = false;
      return;
    }
    
    resetGame();
  }
});


if(wallet){
     buyChipsBlock.style.display = "none";
            welcomeScreen.style.display = "none";
            mainGame.style.display = "flex";
            newStart.style.display = "flex";
            walletBlock.style.display = "flex";

            walletDisplay.textContent = `$${wallet}`;
}

function emptyBalance(){
  localStorage.removeItem('wallet');
}

// emptyBalance();
// newStart.style.display = "none";
// walletBlock.style.display = "none";

function createDeck() {
  const suits = ['Hearts', 'Diamonds', 'Clubs', 'Spades'];
  const ranks = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
  const deck = [];

  for (const suit of suits) {
    for (const rank of ranks) {
      let value = parseInt(rank);
      if (['J', 'Q', 'K'].includes(rank)) value = 10;
      if (rank === 'A') value = 11; // Default to 11; adjust to 1 during hand calculation if over 21

      deck.push({ suit, rank, value });
    }
  }

  return deck;
}

function shuffleDeck(deck) {
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  return deck;
}

// Example usage
const deck = createDeck();
// shuffleDeck(deck);


//  for (d = 0 ; d < 8 ; d++){
//         deckStack.push(...createDeck());
//     }

// shuffleDeck(deckStack); 

function loadCards(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveShoe() {
  localStorage.setItem("deckStack", JSON.stringify(deckStack));
  localStorage.setItem("spareDeck", JSON.stringify(spareDeck));
}

let deckStack = loadCards("deckStack");
let spareDeck = loadCards("spareDeck");

// Create and shuffle eight decks only the first time
if (deckStack.length === 0 && spareDeck.length === 0) {
  const eightDecks = Array.from({ length: 8 }, () => createDeck()).flat();
  deckStack = shuffleDeck(eightDecks);
  saveShoe();
}



newGame.onclick=()=>{
    // welcomeScreen.style.display = "none";
    buyChipsBlock.style.display = "flex";
    walletBlock.style.display = "flex";
    // purchaseChips();
}

closeCashier.addEventListener("click",()=>{
    buyChipsBlock.style.display = "none";
})


// function purchaseChips(){

// purchaseAmount = 0;


// }

for( let i = 0; i< moneyAmount.length; i++){
    moneyAmount[i].addEventListener("click",()=>{

       
        moneyAmount.forEach(div=>div.classList.remove("highlight"));
        buyChips.disabled = false;
        moneyAmount[i].classList.add("highlight");
        purchaseAmount  += parseInt(moneyAmount[i].textContent.trim().slice(1));
        // console.log("Purchase Amount is - ", purchaseAmount);

        // console.log("Purchase Amount is - ", purchaseAmount);
             if(purchaseAmount>100000){
                alert("You have purchased maximum amount allowed!");
                purchaseAmount = 100000;
             }

        if(purchaseAmount>0){
        buyChips.innerHTML = `BUY <h3 style='color:red; display:inline'>$${purchaseAmount}</h3> CHIPS`;
        }else{
            buyChips.innerHTML = `BUY CHIPS`;
        }             

    })
}



      buyChips.onclick=()=>{    
            wallet = purchaseAmount;
            // console.log("Type of Wallet is - ",typeof(wallet))
            localStorage.setItem("wallet", wallet);        
            walletDisplay.textContent = `$${purchaseAmount}`;
            moneyAmount.forEach(div=>div.classList.remove("highlight"));
            buyChips.disabled = true;
            buyChips.innerHTML = `BUY CHIPS(Disabled)`;

            buyChipsBlock.style.display = "none";
            welcomeScreen.style.display = "none";
            mainGame.style.display = "flex";
            newStart.style.display = "flex";

            
            bets.forEach(bb=>{
                  const betValue = Number(bb.textContent.trim().slice(1));           
                bb.disabled = betValue > wallet;           
            })
        }

        resetAmount.onclick = ()=>{  
            moneyAmount.forEach(div=>div.classList.remove("highlight"));
            purchaseAmount = 0;
            wallet = 0;   
            buyChips.innerHTML = `BUY CHIPS`;
            walletDisplay.textContent = "$0";
            buyChips.style.disabled = false;
        } 

// function gameLogic(wallet){ 

let bets = document.querySelectorAll(".select-bet");
let maxBet = 10000;

    for(let i = 0; i < bets.length; i++){     

        bets[i].addEventListener("click",()=>{
                betAmountForGame(i);
        })
     }

     document.addEventListener("keydown",(event)=>{

            const validKeys = ['1', '2', '3', '4', '5', '6'];
            if (validKeys.includes(event.key)) {
            const index = Number(event.key) - 1;
            if (bets[index].disabled) return;
            betAmountForGame(index);
          }
        })  



      document.addEventListener("keydown",(event)=>{
          if (event.key === "ArrowRight") {

            if(playersCards.length > 0){
              return;
            }else{
             betAmountForGame(5);
            }
          }
      })  


  function betAmountForGame(i){
                 buttonPress.play();
             buttonPress.currentTime = 0;
            placeBet.disabled = false;
            gameStatus.textContent = "";


            if(wallet>=20){                
               betAmount += parseInt(bets[i].textContent.slice(1));      
               
               if(betAmount > wallet){
                betAmount = wallet;
                bets.forEach(bb=>bb.disabled=true);
               }
            }else{
                alert("Bank Balance Low!");
                placeBet.disabled = true;
                placeBet.textContent = "Recharge";
                gameStatus.textContent = "You are out of Chips";
                bets.forEach(bb=>bb.disabled=true);
            }


            if(betAmount <= maxBet){
            placeBet.textContent = `Bet $${betAmount}`;
            placeBet.style.backgroundColor = "black";
            placeBet.style.color = "white";
            placeBet.style.outline="4px solid red";
            }else{
                 bets.forEach(bb=>bb.disabled=true);
                betAmount -= parseInt(bets[i].textContent.slice(1));
                alert("Max Bet Reached!");
                placeBet.textContent = `Bet $${betAmount}`;               
            } 


            betFlag = true;
  }

 placeBet.onclick = ()=>{
                 betPlaced();
}    


document.addEventListener("keydown",(event)=>{

   if (event.key === 'Enter' || event.key === "ArrowDown") {
    // Prevents default behavior (like submitting a form and refreshing the page);
    // console.log("Game flag is - ",gameFlag);
    // console.log("Bet flag is - ",betFlag);
    event.preventDefault(); 
    if(playersCards.length > 0){
      return;
    }
    else{
    betPlaced();
    }
  }

})


function betPlaced(){
                    gameStatus.textContent = "";
                    gameFlag = true;            
                    newStart.disabled = true;
                    lockBet.play();
                    lockBet.currentTime = 0;
                    const buttons = [stay, hit, double];
                    buttons.forEach((button) => {
                    button.disabled = true;                    
                    button.classList.add("hold");
                    });

                placeBet.disabled = true;
            
                if(betAmount){
                placedBet.innerHTML = `<h2>Players Bet</h2><h2 id="set-bet">$${betAmount}</h2>`;
                wallet -=  betAmount;
                rebetAmount = betAmount;
                walletDisplay.textContent = `$${wallet}`;

                drawPlayerCards();
                let interval = setTimeout(()=>{
                    drawDealerCards();
                    clearInterval(interval);
                },500)
                
             }else{
                gameStatus.textContent = "Choose an amount to bet";
             }

} 

let reBet = document.getElementById("rebet");

reBet.addEventListener("click",()=>{
reGame();
})

document.addEventListener('keydown', function(event) {
  if (event.key.toLowerCase() === "r" || event.key === "ArrowLeft") {
    // Optional: prevents the page from scrolling down
    event.preventDefault(); 
      if(!gameFlag && reBet.disabled === true){
    return;
  }else{
  reGame();
  }
    
    
  }
});



function reGame(){
  betFlag = true;
   gameCount.textContent = "";
  if(doubleBet){
    rebetAmount = Math.round(rebetAmount/2);
  }

  if(rebetAmount > wallet){
    alert("You dont have enought money to rebet");
    return;
  }
  bets.forEach(bb=>bb.disabled=true);
  if(wallet>=20){                
              //  betAmount += parseInt(bets[i].textContent.slice(1)); 
              betAmount = rebetAmount;  
               placeBet.textContent = `Bet $${betAmount}`;                   
            }else{
                alert("Bank Balance Low!");
                placeBet.disabled = true;
                placeBet.textContent = "Recharge";
                gameStatus.textContent = "You are out of Chips";
                bets.forEach(bb=>bb.disabled=true);
            }

            placeBet.disabled = false;
            placeBet.style.backgroundColor = "black";
            placeBet.style.color = "white";
            placeBet.style.outline="4px solid red";
            doubleBet = false;  
}


// }

clearBet.addEventListener("click",()=>{
  clearGameBets();
})

document.addEventListener("keydown",(event)=>{
  if (event.key.toLowerCase() === "c") {
        clearGameBets();
      }
})

function clearGameBets(){
    bets.forEach(bb=>bb.disabled=false);
    placeBet.textContent = "Place Bet";
    placeBet.style.backgroundColor = "transparent";
    placeBet.style.color = "black";
    placeBet.style.outline = "none";
    betAmount = 0;
}


function drawPlayerCards() {
  let playersCard1 = deckStack.pop();
  let playersCard2 = deckStack.pop();  
  // let playersCard1 = {suit:"Hearts", rank:"6",value:6};
  // let playersCard1 = {suit:"Hearts", rank:"10",value:10};
    // let playersCard1 = {suit:"Spades", rank:"A",value:11};
    // let playersCard2 = {suit:"Hearts",rank:"K",value:10};
  playersCards.push(playersCard1,playersCard2);
  
  let i = 1;
  let interval = setInterval(() => {

    setTimeout(()=>{
       draw.play();
       draw.currentTime = 0;
    },500)
   
    let card = document.createElement("div");
    card.classList.add("card-specs");
    if(playersCards[i-1].suit === "Hearts" || playersCards[i-1].suit === "Diamonds"){
      card.style.color = "red";
    }else{
           card.style.color = "black";
        }
    card.innerHTML = `<h4>${playersCards[i - 1].suit}</h4><h1>${playersCards[i - 1].rank}</h1>`;
    playersDrawBlock.appendChild(card);

    playersTotal += playersCards[i-1].value;
 
    let dealtCards = playersCards.slice(0, i);
    let aceCount = dealtCards.filter(c => c.rank === "A").length;

    if (aceCount > 0) {
      let baseTotal = playersTotal - (aceCount * 10); // All Aces counted as 1
      let possibleTotals = [];

      for (let a = 0; a <= aceCount; a++) {
        possibleTotals.push(baseTotal + (a * 10));        
      }

      playersTotalH2.textContent = possibleTotals.join("/");
    } else {
      playersTotalH2.textContent = playersTotal;
    }
    
    i++;

    if (i > playersCards.length) {
      clearInterval(interval);
      playerScore = calculateHandScore(playersCards);

        // console.log("Players cards are - ",playersCards);
         let playerBJ = playersCards.length === 2 && playerScore === 21;
        // console.log("Is it a Players blackjack - ",playerBJ)
        if(playerBJ){
       let names = ["STAY","HIT","DOUBLE"]

        buttons.forEach((button,i) => {
         button.innerHTML = "";

        button.disabled = true;
        button.textContent = names[i];
        button.classList.add("hold");       
        });
         
        pbjFlag = true;
        // setTimeout(()=>{
        //   dealerTurn();
        // }, 5000)
        // dealerTurn();
  }

    }
  }, 1000);



}






     stay.addEventListener("click",()=>{

        stayTable();

     });


     document.addEventListener("keydown",(event)=>{
      if (event.key.toLowerCase() === "s" || event.key === "," || event.key === "Delete") {
        if(playersCards.length < 2 || gameFlag === false){
          return;
          }else{
          stayTable();
        }
      }
     })


     function stayTable(){

            buttonPress.play();
        buttonPress.currentTime = 0;
        const buttons = [stay, hit, double];



        buttons.forEach((button) => {
        const icon = document.createElement("i");
        icon.classList.add("fa-solid", "fa-ban"); // Separate arguments, no comma

        button.disabled = true;
        button.innerHTML = "";
        button.appendChild(icon);
        button.classList.add("hold");
        });

        dealerTurn();

     }



     double.addEventListener("click",()=>{          
        doubleTable();      
     })

     document.addEventListener("keydown",(event)=>{
       if (event.key.toLowerCase() === "d" || event.key === "/" || event.key === "PageDown") {
          // console.log("Number of Players Cards are - ",playersCards.length);
        if(playersCards.length > 2 || playersCards.length > 2 || gameFlag === false){
          // alert("Cannot Double Down now!");
          return;
        } else{

        doubleTable();
        }
      }
     })

     function doubleTable(){
        buttonPress.play();
        buttonPress.currentTime = 0;
            playersTotal = 0;
            // doubleFlag =  true;
            const buttons = [stay, hit, double];
            doubleBet = true;

        if(doubleBet && (wallet < betAmount)){
          alert("Not possible, you dont have enough balance");
          doubleBet = false;
          return;
        }

        buttons.forEach((button) => {
        const icon = document.createElement("i");
        icon.classList.add("fa-solid", "fa-ban"); // Separate arguments, no comma

        button.disabled = true;
        button.innerHTML = "";
        button.appendChild(icon);
        button.classList.add("hold");

        });

        placedBet.innerHTML = `<h2>Players Bet</h2><h2 id="set-bet">$${betAmount*2}</h2>`;
        wallet -= betAmount;
        betAmount += betAmount;
        rebetAmount = betAmount;
        walletDisplay.textContent = `$${wallet}`;

        let nextCard = deckStack.pop();
        // let nextCard = {suit:"Hearts", rank:"10",value:10};
        playersCards.push(nextCard);
        let card = document.createElement("div");
        card.classList.add("card-specs");
         if(nextCard.suit === "Hearts" || nextCard.suit === "Diamonds"){
           card.style.color = "red";
        }else{
           card.style.color = "black";
        }
        card.innerHTML = `<h4>${playersCards[playersCards.length-1].suit}</h4><h1>${playersCards[playersCards.length-1].rank}</h1>`;
        playersDrawBlock.appendChild(card);

        playersCards.forEach((card,i)=>{
        playersTotal += card.value;
 
        let dealtCards = playersCards.slice(0, i+1);
        let aceCount = dealtCards.filter(c => c.rank === "A").length;

        if (aceCount > 0) {
            let baseTotal = playersTotal - (aceCount * 10); // All Aces counted as 1
            let possibleTotals = [];

        for (let a = 0; a <= aceCount; a++) {
            possibleTotals.push(baseTotal + (a * 10));
        }

        playersTotalH2.textContent = possibleTotals.join("/");
        }else{
        playersTotalH2.textContent = playersTotal;
        }

        })

        playerScore = calculateHandScore(playersCards);

        setTimeout(()=>{
            if(playerScore>21){
          dealerLogic();
        }else{
           dealerTurn();
        }
        },1000)      
       

     }
  

     hit.addEventListener("click",()=>{
      hitTable();
      })

      document.addEventListener("keydown",(event)=>{
         if (event.key.toLowerCase() === "h" || event.key === "." || event.key === "End") {
          if(playersCards.length < 2 || gameFlag === false){
            return;
          }else{
          hitTable();
          }
         }
      })

     function hitTable(){
      buttonPress.play();
        buttonPress.currentTime = 0;
        double.disabled = true;
        playersTotal = 0;
        let nextCard = deckStack.pop();

        playersCards.push(nextCard);
        let card = document.createElement("div");
         setTimeout(()=>{
          draw.play();
          draw.currentTime = 0;
        },500)
         if(nextCard.suit === "Hearts" || nextCard.suit === "Diamonds"){
        card.style.color = "red";
        }else{
           card.style.color = "black";
        }
        card.classList.add("card-specs");
        card.innerHTML = `<h4>${playersCards[playersCards.length-1].suit}</h4><h1>${playersCards[playersCards.length-1].rank}</h1>`;
        playersDrawBlock.appendChild(card);

        playersCards.forEach((card,i)=>{
                playersTotal += card.value;
 
    let dealtCards = playersCards.slice(0, i+1);
    let aceCount = dealtCards.filter(c => c.rank === "A").length;

    if (aceCount > 0) {
      let baseTotal = playersTotal - (aceCount * 10); // All Aces counted as 1
      let possibleTotals = [];

      for (let a = 0; a <= aceCount; a++) {
        possibleTotals.push(baseTotal + (a * 10));
      }

      playersTotalH2.textContent = possibleTotals.join("/");
    } else {
      playersTotalH2.textContent = playersTotal;
    }

        })
        playerScore = calculateHandScore(playersCards);
    

        if(playerScore > 21){
          // dealerTurn();
          dealerLogic();
        }
     }

function calculateHandScore(hand) {
  let score = 0;
  let aceCount = 0;
if(dealerFlag){
    dealerFlag = false;
    let DC1 = hand[0].rank;
    let DC2 = hand[1].rank;

    if((DC1 === "A" && ["K", "Q", "J", "10"].includes(DC2) ) || (["K", "Q", "J", "10"].includes(DC1) && DC2 === "A")){
        score = 21;
    
    }else{

    for (const card of hand) {
    if (card.rank === "A") {
      score += 1;
      aceCount += 1;
    } else if (["K", "Q", "J", "10"].includes(card.rank)) {
      score += 10;
    } else {
      score += Number(card.rank);
    }
  }
}

}else{

  for (const card of hand) {
    if (card.rank === "A") {
      score += 11;
      aceCount += 1;
    } else if (["K", "Q", "J", "10"].includes(card.rank)) {
      score += 10;
    } else {
      score += Number(card.rank);
    }  
 
  }

   while (score > 21 && aceCount > 0) {
    score -= 10;
    aceCount -= 1;
  }
}    
  return score;
}

   
function drawDealerCards() {
  let dealersCard1 = deckStack.pop();
  let dealersCard2 = deckStack.pop();

  // let dealersCard1 = {suit:"Hearts", rank:"A",value:11};
  // let dealersCard1 = {suit:"Hearts", rank:"A",value:11};
  // let dealersCard2 = {suit:"Hearts",rank:"K",value:10};

  bjCard = dealersCard2;
  dealersCards.push(dealersCard1, dealersCard2);

  let j = 1;
  let interval = setInterval(() => {
      setTimeout(()=>{
       draw.play();
       draw.currentTime = 0;
    },500)
    let card = document.createElement("div");
    card.classList.add("card-specs");
    if(dealersCards[j-1].suit === "Hearts" || dealersCards[j-1].suit === "Diamonds"){
      card.style.color = "red";
    }else{
           card.style.color = "black";
        }

    if (j === 2) {
      card.classList.add("bjCard");
      card.innerHTML = `<h4 style="color:black !important">Black</h4><h4 style="color:black !important">Jack</h4>`;
    } else {
      card.innerHTML = `<h4>${dealersCards[j - 1].suit}</h4><h1>${dealersCards[j - 1].rank}</h1>`;
    }
    dealersDrawBlock.appendChild(card);

    if(j===1){

    dealersTotal += dealersCards[j-1].value;
 
    let dealtCards = dealersCards.slice(0, j);
    let aceCount = dealtCards.filter(c => c.rank === "A").length;

    if (aceCount === 1) {
      let baseTotal = dealersTotal - (aceCount * 10); // All Aces counted as 1
      let possibleTotals = [];
       
      for (let a = 0; a <= aceCount; a++) {
        possibleTotals.push(baseTotal + (a * 10));
    }    

      dealersTotalH2.textContent = possibleTotals.join("/");
    } else {
      dealersTotalH2.textContent = dealersTotal;
    }
}


    j++;

    if (j > dealersCards.length) {
      clearInterval(interval);

      const buttons = [stay, hit, double];
                    buttons.forEach((button) => {
                    button.disabled = false;                    
                    button.classList.remove("hold");
                    });

      if(wallet < betAmount){
        double.disabled = true;
      }   
      
      
      if(pbjFlag){
        setTimeout(()=>{
          dealerTurn();
        pbjFlag = false;
        },1000)
        
      }
    }
  }, 1000);

 
}
let counter = 0;


function dealerTurn(){

    
    if(!isFlipped){
    dealersTotal = 0;
    let ddCards = dealersDrawBlock.querySelectorAll("div");
    ddCards.forEach(div=>{
        if(div.classList.contains("bjCard")){

         div.style.display = "none";
         let card = document.createElement("div");
           setTimeout(()=>{
           draw.play();
           draw.currentTime = 0;
           },500)
        //  card.classList.add("card-specs");
            card.id = "dummy-card"
         if(bjCard.suit === "Hearts" || bjCard.suit === "Diamonds"){
          card.style.color = "red";
        }else{
           card.style.color = "black";
        }
         card.innerHTML = `<h4>${bjCard.suit}</h4><h1>${bjCard.rank}</h1>`;
         dealersDrawBlock.appendChild(card);
         isFlipped = true;
        }
    })
}  
    // 1. Calculate the raw total and count Aces
    let aceCount = 0;
    dealersTotal = 0;

    // console.log("Dealers Cards length is - ",dealersCards.length);
    dealersCards.forEach(card => {
      dealersTotal += card.value;
      if (card.rank === "A") {
        aceCount++;
      }
    });

     let baseTotal = dealersTotal - (aceCount * 10);
    

 if (aceCount > 0 && dealersCards.length === 2) {
    // 2-card hand with at least one Ace (e.g., A+7 -> 8/18, A+A -> 2/12)
    dealersTotal = baseTotal + 10;
    dealersTotalH2.textContent = `${baseTotal}/${dealersTotal}`;
  } else {
    // 3+ cards (any number of Aces = 1) or no Aces at all
    dealersTotal = baseTotal;
    dealersTotalH2.textContent = dealersTotal;
  }

  // 3. Calculate official hand score and decide whether to hit or stand
  dealerFlag = aceCount > 0;
  dealerScore = calculateHandScore(dealersCards);




let dealerAce = dealersCards.some(card => card.rank === "A");

if(dealerAce){
    dealerFlag = true;
    dealerScore = calculateHandScore(dealersCards);
}else{
    dealerScore = calculateHandScore(dealersCards);
}

//    console.log("Dealers Score is - ",dealerScore);
   if(dealerScore < 17){
        counter++;
        let interval = setTimeout(()=>{
        let nextCard = deckStack.pop();
        dealersCards.push(nextCard);

        
        let card = document.createElement("div");
        draw.play();
        draw.currentTime = 0;
        if(nextCard.suit === "Hearts" || nextCard.suit === "Diamonds"){
          card.style.color = "red";
        }else{
           card.style.color = "black";
        }
        card.classList.add("card-specs");
        card.innerHTML = `<h4>${nextCard.suit}</h4><h1>${nextCard.rank}</h1>`;


        dealersDrawBlock.appendChild(card);
        // clearInterval(interval);
        
        dealerScore = calculateHandScore(dealersCards);

        dealerTurn();

         clearInterval(interval);

        },1000)

   } else{
         setTimeout(()=>{dealerLogic()},counter*500);
          // dealerLogic();
        }
}



function dealerLogic() {
    counter = 0;
    gameCount = Number(gameCount);
    playerWins = Number(playerWins);
    dealerWins = Number(dealerWins);
    pushGames = Number(pushGames);
    gameCount += 1;
    localStorage.setItem("gc",gameCount);
    let playerBJ = playersCards.length === 2 && playerScore === 21;
    let dealerBJ = dealersCards.length === 2 && dealerScore === 21;


    if (playerBJ && dealerBJ) {
        bjPush.play();
        bjPush.currentTime = 0;
        gameStatus.textContent = "It's a BlackJack PUSH!";
        pushGames += 1;
        localStorage.setItem("pg",pushGames);
        placedBet.textContent = "PUSH";
        placedBet.style.backgroundColor = "orange";
        // placedBet.style.border = "4px solid orange";
        walletBlock.style.backgroundColor = "orange";
        // mainGame.style.backgroundColor = "orange";
        mainGame.style.backgroundImage = "conic-gradient(red, yellow, green, blue,red)";

        wallet += betAmount; // Refund original bet
        dbj++;
        pbj++;
        doubleBJ++;

        localStorage.setItem("dbj",dbj);
        localStorage.setItem("pbj",pbj);
        localStorage.setItem("doubleBJ",doubleBJ);
    } else if(dealerBJ){
        dealerBJSound.play();
        dealerBJSound.currentTime = 0;
        gameStatus.textContent = "Dealer WINS with BlackJack!";
        dealerWins += 1;
        localStorage.setItem("dw",dealerWins);
        placedBet.style.backgroundColor = "red";
        // placedBet.style.border = "4px solid red";
        walletBlock.style.backgroundColor = "red";
        // mainGame.style.backgroundColor = "red";
        mainGame.style.backgroundImage = "linear-gradient(to right, red, green, blue)";
        placedBet.innerHTML = `<h2>You Lost</h2><h2 id="set-bet">$${betAmount}</h2>`;
        dbj++;
        localStorage.setItem("dbj",dbj);

         dealerStreak++;
        localStorage.setItem("dealerStreak",dealerStreak);
        playerStreak = 0;
        localStorage.setItem("playerStreak",playerStreak);
        if(dealerStreak > highDealerS){
          highDealerS = dealerStreak;
          localStorage.setItem("highDealerS",highDealerS);
        }
    // wallet += betAmount * 2.5; // Original bet + 3:2 payout

    }else if (playerBJ) {
        playerBJSound.play();
        playerBJSound.currentTime = 0;
        gameStatus.textContent = "Player WINS with BlackJack!";
        playerWins += 1;
        localStorage.setItem("pw",playerWins);
        placedBet.style.backgroundColor = "green";
        // placedBet.style.border = "4px solid green";
        walletBlock.style.backgroundColor = "green";
        // mainGame.style.backgroundColor = "green";
        mainGame.style.backgroundImage = "linear-gradient(to right, red, green, blue)";
        placedBet.innerHTML = `<h2>You Won</h2><h2 id="set-bet">$${betAmount*1.5}</h2>`;
        wallet += betAmount * 2.5; // Original bet + 3:2 payout
        pbj++;
        localStorage.setItem("pbj",pbj);

        playerStreak++;
        localStorage.setItem("playerStreak",playerStreak);

        dealerStreak = 0;
        localStorage.setItem("dealerStreak",dealerStreak);
         if(playerStreak > highPlayerS){
          highPlayerS = playerStreak;
          localStorage.setItem("highPlayerS",highPlayerS);
        }
     } else if(playerScore > 21){
        playerBusted.play();
        playerBusted.currentTime = 0;
        gameStatus.textContent = "Player Busted, Dealer WINS!";
        dealerWins += 1;
        localStorage.setItem("dw",dealerWins);
        placedBet.style.backgroundColor = "red";
        // placedBet.style.border = "4px solid red";
        walletBlock.style.backgroundColor = "red";
        mainGame.style.backgroundColor = "red";
        placedBet.innerHTML = `<h2>You Lost</h2><h2 id="set-bet">$${betAmount}</h2>`;
        
        dealerStreak++;
        localStorage.setItem("dealerStreak",dealerStreak);
        playerStreak = 0;
        localStorage.setItem("playerStreak",playerStreak);
         if(dealerStreak > highDealerS){
          highDealerS = dealerStreak;
          localStorage.setItem("highDealerS",highDealerS);
        }
     } 
       
     else if (dealerScore > 21) {
        dealerBusted.play();
        dealerBusted.currentTime = 0;
        gameStatus.textContent = "Dealer Busted, Player WINS!";
        playerWins += 1;
        localStorage.setItem("pw",playerWins);
        placedBet.style.backgroundColor = "green";
        // placedBet.style.border = "4px solid green";
        walletBlock.style.backgroundColor = "green";
        mainGame.style.backgroundColor = "green";
        placedBet.innerHTML = `<h2>You Won</h2><h2 id="set-bet">$${betAmount}</h2>`;
       
        wallet += betAmount * 2; 

        playerStreak++;
        localStorage.setItem("playerStreak",playerStreak);
        dealerStreak = 0;
        localStorage.setItem("dealerStreak",dealerStreak);
         if(playerStreak > highPlayerS){
          highPlayerS = playerStreak;
          localStorage.setItem("highPlayerS",highPlayerS);
        }
        // Original bet + 1:1 payout
    } else if (playerScore > dealerScore) {
        playerVictory.play();
        playerVictory.currentTime= 0;
        gameStatus.textContent = "Player Wins!";
        placedBet.style.backgroundColor = "green";
        placedBet.innerHTML = `<h2>You Won</h2><h2 id="set-bet">$${betAmount}</h2>`;
        // placedBet.style.border = "4px solid green";
        walletBlock.style.backgroundColor = "green";
        mainGame.style.backgroundColor = "green";
        playerWins += 1;
        localStorage.setItem("pw",playerWins);
         
        wallet += betAmount * 2; 

        playerStreak++;
        localStorage.setItem("playerStreak",playerStreak);
        dealerStreak = 0;
        localStorage.setItem("dealerStreak",dealerStreak);
         if(playerStreak > highPlayerS){
          highPlayerS = playerStreak;
          localStorage.setItem("highPlayerS",highPlayerS);
        }
        
    } else if (dealerScore > playerScore) {
        dealerVictory.play();
        dealerVictory.currentTime = 0;
        gameStatus.textContent = "Dealer Wins!";
        dealerWins += 1;
        placedBet.style.backgroundColor = "red";
        placedBet.innerHTML = `<h2>You Lost</h2><h2 id="set-bet">$${betAmount}</h2>`;
        // placedBet.style.border = "4px solid red";
        walletBlock.style.backgroundColor = "red";
        mainGame.style.backgroundColor = "red";
        localStorage.setItem("dw",dealerWins);
        
        dealerStreak++;
        localStorage.setItem("dealerStreak",dealerStreak);
        playerStreak = 0;
        localStorage.setItem("playerStreak",playerStreak);
         if(dealerStreak > highDealerS){
          highDealerS = dealerStreak;
          localStorage.setItem("highDealerS",highDealerS);
        }
        // Bet was already deducted when placed
    } else {
        pushGame.play();
        pushGame.currentTime = 0;
        gameStatus.textContent = "It's a PUSH!";
        pushGames += 1;
        placedBet.textContent = "PUSH";
        placedBet.style.backgroundColor = "orange";
        // placedBet.style.border = "4px solid orange";
        walletBlock.style.backgroundColor = "orange";
        mainGame.style.backgroundColor = "orange";
        localStorage.setItem("pg",pushGames);
        wallet += betAmount; // Refund original bet
    }

    walletDisplay.textContent = `$${wallet}`;
    localStorage.setItem("wallet", wallet);

    if(wallet < 20){
      setTimeout(()=>{
        gameOver.play();
      gameOver.currentTime = 0;
      },1000);     
    }

    placeBet.textContent = "Click New Game";
    placeBet.style.backgroundColor = "transparent";
    placeBet.style.color = "black";
    placeBet.style.outline = "none";
    placeBet.disabled = true;

    gameStats(gameCount,playerWins,dealerWins,pushGames);
    // doubleFlag = false;
    bets.forEach(bb=>bb.disabled=true);
    reBet.disabled = true;
    clearBet.disabled = true;
    newStart.disabled = false;
    newStart.style.backgroundColor = "transparent";

  const buttons = [stay, hit, double];

        buttons.forEach((button) => {
        const icon = document.createElement("i");
        icon.classList.add("fa-solid", "fa-ban"); // Separate arguments, no comma

        button.disabled = true;
        button.innerHTML = "";
        button.appendChild(icon);
        button.classList.add("hold");
        });

      gameFlag = false;
      betFlag = false;

spareDeck.push(...playersCards, ...dealersCards);
}



let ks = document.querySelectorAll(".ks");
// console.log("Keyboard Shortchut is - ",ks[0]);




function resetGame(){

    console.log("New Card Stack length is - ",spareDeck.length);
    console.log("Old Card Stack length is - ",deckStack.length);
    newStart.style.backgroundColor = "";
    mainGame.style.backgroundImage = "none";
    mainGame.style.backgroundColor = "white";
    // betFlag = false;

    clearBet.disabled = false;
    placeBet.disabled = false;
    // walletBlock.style.backgroundColor = "black";
    
    playerScore = 0;
    dealerScore = 0;


    playersCards = [];
    dealersCards = [];

    reBet.disabled = false;
    
    rebetAmount = (!rebetAmount) ? betAmount : rebetAmount;
    
    betAmount = 0;

    // deckStack = [];
    //  for (d = 0 ; d < 8 ; d++){
    //     deckStack.push(...createDeck());
    // }

    // shuffleDeck(deckStack);

    
    
    // if(deckStack.length < 20){
    // deckStack = shuffle([...deckStack, ...spareDeck]);
    // spareDeck = [];
    // localStorage.setItem("deckStack",deckStack);
    // localStorage.setItem("spareDeck",spareDeck);
    // }

    if (deckStack.length < 20) {
          deckStack = shuffleDeck([...deckStack, ...spareDeck]);
          spareDeck = [];
          gameStats.textContent = "Shoe Shuffled!!";
        }

saveShoe();




    dealersDrawBlock.replaceChildren(dealersTotalBlock);
    playersDrawBlock.replaceChildren(playersTotalBlock);

    // dealersTotalBlock.innerHTML = `<h4>Dealers Total</h4><h2>-</h2>`;
    // playersTotalBlock.innerHTML = `<h4>Players Total</h4><h2>-</h2>`;
    playersTotal = 0;
    dealersTotal = 0;
    dealersTotalH2.textContent = "-";
    playersTotalH2.textContent = "-";

    placeBet.style.backgroundColor = "white";
    placeBet.style.color = "black";
    placeBet.style.outline="none";

    placedBet.innerHTML = `<h2>Players Bet</h2><h2 id="set-bet">-</h2>`;
    placedBet.style.color = "black";
    placedBet.style.border = "1px solid black";
    placedBet.style.backgroundColor = "white";
    walletBlock.style.color = "black";
    walletBlock.style.backgroundColor = "white"

    const buttons = [stay, hit, double];
    let names = ["STAY","HIT","DOUBLE"]

        buttons.forEach((button,i) => {
        // button.replaceChild(KS[i]);
        button.textContent = names[i];
        button.appendChild(ks[i]);
        button.disabled = true;
        button.classList.add("hold");
        
        });

        gameStatus.textContent = "";
        placeBet.textContent = "Place Bet";
        // placedBet.textContent = "";
        // placeBet.style.backgroundColor ="white";
        // placeBet.style.border = "4px solid black";
        placeBet.style.color = "black";
        isFlipped = false;
        betAmount = 0;   
        
        let bets = document.querySelectorAll(".select-bet");

        if(wallet < 20){
           
            bets.forEach(bb=>{      
                bb.disabled = true;                
            })

             let res = confirm("Out of Chips, Do you want buy more?");
                if(res){
                    buyChipsBlock.style.display = "flex";
                    purchaseAmount = 0;
                    // purchaseChips();
                } 
        }
        if(wallet >= 20){
         bets.forEach(bb=>{
                  const betValue = Number(bb.textContent.trim().slice(1));           
                bb.disabled = betValue > wallet;           
            })
        }
}


function gameStats(gameCount, playerWins, dealerWins, pushGames){

    let streakWinner =``;
    let hp,hd = ``;

    if(gameCount > 0){
     playerPercentage = ((playerWins/gameCount)*100).toFixed(2);
     dealerPercentage = ((dealerWins/gameCount)*100).toFixed(2);
     pushPercentage = ((pushGames/gameCount)*100).toFixed(2);
    } else{
        playerPercentage = 0;
        dealerPercentage = 0;
        pushPercentage = 0;
    }

    if(playerStreak > 0 && dealerStreak === 0){
       streakWinner = `<h4 id="streak"><span class="streak">Current Streak [ Player ] - ${playerStreak}</span></h4>`;
    }else if(dealerStreak > 0 && playerStreak === 0){
      streakWinner = `<h4 id="streak"><span class="streak">Current Streak [ Dealer ] - ${dealerStreak}</span></h4>`;
    }else{
      streakWinner = "";
    }
    
   

    gcBlock.innerHTML = `<h2>Games Played</h2><h2 id="gcStat">${gameCount}</h2>${streakWinner}<h5>Players Streak - ${highPlayerS} | Dealers Streak - ${highDealerS}</h5>`;
    pwBlock.innerHTML = `<h2>Players Wins</h2><h2 id="pwStat">${playerWins}</h2><h4>BlackJacks - ${pbj}</h4><h4 style="font-weight:bolder; font-style: italic" id="pwpStat">Win Percentage - ${playerPercentage}</h4>`;
    dwBlock.innerHTML = `<h2>Dealers Wins</h2><h2 id="dwStat">${dealerWins}</h2><h4>BlackJacks - ${dbj}</h4><h4 style="font-weight:bolder; font-style: italic" id="dwpStat">Win Percentage - ${dealerPercentage}</h4>`;
    pgBlock.innerHTML = `<h2>Pushed Games</h2><h2 id="pgStat">${pushGames}<h4>BlackJack Push - ${doubleBJ}</h4></h2><h4 style="font-weight:bolder; font-style: italic" id="pgpStat">Push Percentage - ${pushPercentage}</h4>`;
    
  

}


function resetStats(){
    localStorage.removeItem("gc");
    localStorage.removeItem("pw");
    localStorage.removeItem("dw");
    localStorage.removeItem("pg");
}

function removeBJS(){
  localStorage.removeItem("pbj");
  localStorage.removeItem("dbj")
}

// removeBJS();
// resetStats();


