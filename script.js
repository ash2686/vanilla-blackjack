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
let originalBet = 0;
let clearBet = document.getElementById("clear-bet");

let betFlag = false;
let leftSplit = false;
let rightSplit = false;
let splitFlag = false;
let standardGame = false;
let leftDoubleFlag = false;
let rightDoubleFlag = false;

let handsPlayed = parseInt(localStorage.getItem("handsPlayed")) || 0;

let hit = document.getElementById("hit");
let stay = document.getElementById("stay");
let double = document.getElementById("double");

let split = document.getElementById("split");
let insurance = document.getElementById("insurance");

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


 let split1Hand = [];
   let split2Hand = [];

    let split1Block = document.createElement("div");
   let split2Block = document.createElement("div");
    let  leftSplitTotal = 0, rightSplitTotal=0;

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

const buttons = [stay, hit, double,split];
    let names = ["STAY","HIT","DOUBLE","SPLIT"]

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
// // ******************************************* DECK STACK LOGIC *******************************************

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

// let deckStack = [];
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
// ******************************************* END OF DECK STACK *******************************************

// ******************************************* BUY CHIPS LOGIC *******************************************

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

// ******************************************* END OF BUY CHIPS LOGIC *******************************************


 // ************************************** SELECT BET  **************************************   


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
                // alert("Bank Balance Low!");
                walletBlock.classList.add("animate");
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


 // ************************************** END OF SELECT BET  **************************************   
 


// ************************************** PLACE BET LOGIC **************************************   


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
                    const buttons = [stay, hit, double,split];
                    let names = ["STAY","HIT","DOUBLE","SPLIT"];
                    buttons.forEach((button,i) => {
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

// =================================================== END OF PLACING BET ================================================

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

// ***************************************************** Draw Players Cards ***************************************************** 
function drawPlayerCards() {
  // console.log("Deck Stack has -", deckStack.length)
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

          const buttons = [stay, hit, double, split];
                    let names = ["STAY","HIT","DOUBLE","SPLIT"];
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




// ***************************************************** End Draw Players Cards *****************************************************

// ***************************************************** STAY DOUBLE AND HIT *****************************************************

// ***************************************************** STAY TABLE *****************************************************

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
        // let names = ["STAY","HIT","DOUBLE","INSURANCE","SPLIT"];

      if(splitFlag && leftSplit){
        leftSplit = false;
        rightSplit = true;
        double.disabled = false;
        gameStatus.textContent = "RIGHT SPLIT IN PROGRESS";
        clearFade(split2Block);
        fadeOut(split1Block);
      }else if(splitFlag && rightSplit){
        leftSplit = false;
        rightSplit = false;
        gameStatus.textContent = "DEALERS TURN";
        
        clearFade(split1Block);
      }
        

        if(leftSplit === false && rightSplit === false){
          // dealerTurn();
        const buttons = [stay, hit, double,split];
        // let names = ["STAY","HIT","DOUBLE","INSURANCE","SPLIT"];  
        buttons.forEach((button) => {
        const icon = document.createElement("i");
        icon.classList.add("fa-solid", "fa-ban"); // Separate arguments, no comma

        button.disabled = true;
        button.innerHTML = "";
        button.appendChild(icon);
        button.classList.add("hold");
        });


        setTimeout(()=>{
            dealerTurn();
          },1000); 
      }

        

     }


     let leftStake = 0;
     let rightStake = 0;
// ***************************************************** DOUBLE TABLE *****************************************************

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

             if(doubleBet && (wallet < betAmount)){
              walletBlock.classList.add("animate");

          gameStatus.textContent = "Not enough balance";
          doubleBet = false;
          return;
        }
        

        if(!leftSplit && !rightSplit){

        placedBet.innerHTML = `<h2>Players Bet</h2><h2 id="set-bet">$${betAmount*2}</h2>`;
        wallet -= originalBet;
        betAmount += originalBet;
        // rebetAmount = betAmount/2;
        walletDisplay.textContent = `$${wallet}`;   
        

        }

        if(splitFlag && leftSplit){
          leftDoubleFlag = true;
        placedBet.innerHTML = `<h2>Players Bet</h2><h2 id="set-bet">$${betAmount*1.5}</h2>`;
        wallet -= leftStake;
        leftStake *= 2;
        rebetAmount = betAmount / 2;
        walletDisplay.textContent = `$${wallet}`;  

                    leftSplitTotal = 0;
           gameStatus.textContent = "DOUBLED ON LEFT SPLIT, RIGHT SPLIT IN PROGRESS!";
            // leftSplitTotal = 0;
            let nextCard = deckStack.pop();

             split1Hand.push(nextCard);
        let card = document.createElement("div");
        card.classList.add("card-specs","split-view");
         setTimeout(()=>{
          draw.play();
          draw.currentTime = 0;
        },500)
         if(nextCard.suit === "Hearts" || nextCard.suit === "Diamonds"){
        card.style.color = "red";
        }else{
           card.style.color = "black";
        }


         card.innerHTML = `<h4>${split1Hand[split1Hand.length-1].suit}</h4><h1>${split1Hand[split1Hand.length-1].rank}</h1>`;
        split1Block.appendChild(card);
        split1Hand.forEach((card,i)=>{
          
          leftSplitTotal += card.value;
          let dealtCards = split1Hand.slice(0, i+1);
          let aceCount = dealtCards.filter(c => c.rank === "A").length;

    if (aceCount > 0) {
      let baseTotal = leftSplitTotal - (aceCount * 10); // All Aces counted as 1
      let possibleTotals = [];

      for (let a = 0; a <= aceCount; a++) {
        possibleTotals.push(baseTotal + (a * 10));
      }
      
      document.getElementById("left-total").textContent = possibleTotals.join("/");
    } else {
      document.getElementById("left-total").textContent = leftSplitTotal;
    }
  })
  
  leftSplitTotal = calculateHandScore(split1Hand);

         leftSplit = false;
          rightSplit = true;
            fadeOut(split1Block);
          clearFade(split2Block);

        //     const buttons = [stay, hit, double];
        // doubleBet = true;
        // buttons.forEach((button,i) => {
        // button.disabled = false;
        // button.textContent = buttons[i].toUpperCase();
        // });

        if(leftSplitTotal > 21){
          gameStatus.textContent = "LEFT SPLIT BUSTED! RIGHT SPLIT IN ACITON"
          leftSplit = false;
          rightSplit = true;
          split1Block.style.backgroundColor = "red";
          fadeOut(split1Block);
          clearFade(split2Block);
        }






        }else if(splitFlag && rightSplit){
          rightDoubleFlag = true;
        placedBet.innerHTML = `<h2>Players Bet</h2><h2 id="set-bet">$${betAmount + originalBet}</h2>`;
        // betAmount = originalBet;
        wallet -= rightStake;
        rightStake *= 2;
        rebetAmount = betAmount;
        walletDisplay.textContent = `$${wallet}`; 
                        const buttons = [stay, hit, double,split];
        doubleBet = true;
        buttons.forEach((button) => {
        const icon = document.createElement("i");
        icon.classList.add("fa-solid", "fa-ban"); // Separate arguments, no comma

        button.disabled = true;
        button.innerHTML = "";
        button.appendChild(icon);
        button.classList.add("hold");
        });
              rightSplitTotal = 0;
      gameStatus.textContent = "RIGHT SPLIT IN PROGRESS"; 
 let nextCard = deckStack.pop();

             split2Hand.push(nextCard);
        let card = document.createElement("div");
         setTimeout(()=>{
          draw.play();
          draw.currentTime = 0;
        },500)
        card.classList.add("card-specs","split-view");
         if(nextCard.suit === "Hearts" || nextCard.suit === "Diamonds"){
        card.style.color = "red";
        }else{
           card.style.color = "black";
        }


         card.innerHTML = `<h4>${split2Hand[split2Hand.length-1].suit}</h4><h1>${split2Hand[split2Hand.length-1].rank}</h1>`;
        split2Block.appendChild(card);
        
        split2Hand.forEach((card,i)=>{
          
          rightSplitTotal += card.value

    let dealtCards = split2Hand.slice(0, i+1);
    let aceCount = dealtCards.filter(c => c.rank === "A").length;

    if (aceCount > 0) {
      let baseTotal = rightSplitTotal - (aceCount * 10); // All Aces counted as 1
      let possibleTotals = [];

      for (let a = 0; a <= aceCount; a++) {
        possibleTotals.push(baseTotal + (a * 10));
      }
      
      document.getElementById("right-total").textContent = possibleTotals.join("/");
    } else {
      document.getElementById("right-total").textContent = rightSplitTotal;
    }
  })
  
  rightSplitTotal = calculateHandScore(split2Hand);

        
        setTimeout(()=>{
          // console.log("Left Total - ",leftSplitTotal);
          // console.log("Right Total - ",rightSplitTotal);
          if(leftSplitTotal > 21 && rightSplitTotal > 21){
            // alert("gekki")
            leftSplit = false;
          rightSplit = false;
            dealerLogic();
          }  
          else if(rightSplitTotal > 21 && leftSplitTotal <= 21){
          leftSplit = false;
          rightSplit = false;
          clearFade(split1Block);
          split2Block.style.backgroundColor = "red";
          dealerTurn();
        }else{
          clearFade(split1Block);
          dealerTurn();
        }
        },1000)
        





        }else{
                        const buttons = [stay, hit, double,split];
        doubleBet = true;
        buttons.forEach((button) => {
        const icon = document.createElement("i");
        icon.classList.add("fa-solid", "fa-ban"); // Separate arguments, no comma

        button.disabled = true;
        button.innerHTML = "";
        button.appendChild(icon);
        button.classList.add("hold");
        });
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
     }
  
// ***************************************************** HIT TABLE *****************************************************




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
        


        if(splitFlag && leftSplit){
          leftSplitTotal = 0;
           double.disabled = true;
           gameStatus.textContent = "LEFT SPLIT IN PROGRESS";
            // leftSplitTotal = 0;
            let nextCard = deckStack.pop();

             split1Hand.push(nextCard);
        let card = document.createElement("div");
        card.classList.add("card-specs","split-view");
         setTimeout(()=>{
          draw.play();
          draw.currentTime = 0;
        },500)
         if(nextCard.suit === "Hearts" || nextCard.suit === "Diamonds"){
        card.style.color = "red";
        }else{
           card.style.color = "black";
        }


         card.innerHTML = `<h4>${split1Hand[split1Hand.length-1].suit}</h4><h1>${split1Hand[split1Hand.length-1].rank}</h1>`;
        split1Block.appendChild(card);
        split1Hand.forEach((card,i)=>{
          
          leftSplitTotal += card.value;
          let dealtCards = split1Hand.slice(0, i+1);
          let aceCount = dealtCards.filter(c => c.rank === "A").length;

    if (aceCount > 0) {
      let baseTotal = leftSplitTotal - (aceCount * 10); // All Aces counted as 1
      let possibleTotals = [];

      for (let a = 0; a <= aceCount; a++) {
        possibleTotals.push(baseTotal + (a * 10));
      }
      
      document.getElementById("left-total").textContent = possibleTotals.join("/");
    } else {
      document.getElementById("left-total").textContent = leftSplitTotal;
    }
  })
  
  leftSplitTotal = calculateHandScore(split1Hand);

     

        if(leftSplitTotal > 21){
          gameStatus.textContent = "LEFT SPLIT BUSTED! RIGHT SPLIT IN ACITON"
          leftSplit = false;
          rightSplit = true;
          split1Block.style.backgroundColor = "red";
          fadeOut(split1Block);
          clearFade(split2Block);
          double.disabled = false;
        }





}else if(splitFlag && rightSplit){
      double.disabled = false;
       rightSplitTotal = 0;
      gameStatus.textContent = "RIGHT SPLIT IN PROGRESS"; 
 let nextCard = deckStack.pop();

             split2Hand.push(nextCard);
        let card = document.createElement("div");
         setTimeout(()=>{
          draw.play();
          draw.currentTime = 0;
        },500)
        card.classList.add("card-specs","split-view");
         if(nextCard.suit === "Hearts" || nextCard.suit === "Diamonds"){
        card.style.color = "red";
        }else{
           card.style.color = "black";
        }


         card.innerHTML = `<h4>${split2Hand[split2Hand.length-1].suit}</h4><h1>${split2Hand[split2Hand.length-1].rank}</h1>`;
        split2Block.appendChild(card);
        
        split2Hand.forEach((card,i)=>{
          
          rightSplitTotal += card.value

    let dealtCards = split2Hand.slice(0, i+1);
    let aceCount = dealtCards.filter(c => c.rank === "A").length;

    if (aceCount > 0) {
      let baseTotal = rightSplitTotal - (aceCount * 10); // All Aces counted as 1
      let possibleTotals = [];

      for (let a = 0; a <= aceCount; a++) {
        possibleTotals.push(baseTotal + (a * 10));
      }
      
      document.getElementById("right-total").textContent = possibleTotals.join("/");
    } else {
      document.getElementById("right-total").textContent = rightSplitTotal;
    }
  })
  
  rightSplitTotal = calculateHandScore(split2Hand);

     

        // if(rightSplitTotal > 21){
        //   leftSplit = false;
        //   rightSplit = false;
        //   clearFade(split1Block);
        //   split2Block.style.backgroundColor = "red";

        //   setTimeout(()=>{
        //     dealerTurn();
        //   },1000);         
        // }

              
        setTimeout(()=>{
          // console.log("Left Total - ",leftSplitTotal);
          // console.log("Right Total - ",rightSplitTotal);
          if(leftSplitTotal > 21 && rightSplitTotal > 21){
            // alert("gekki")
            leftSplit = false;
          rightSplit = false;
            dealerLogic();
          }  
          else if(rightSplitTotal > 21 && leftSplitTotal <= 21){
          leftSplit = false;
          rightSplit = false;
          clearFade(split1Block);
          split2Block.style.backgroundColor = "red";
          dealerTurn();
        }else{
          return;
        }
        // else{
          // clearFade(split1Block);
          // dealerTurn();
        // }
        },1000)


// dealerTurn();






}else{
        playersTotal = 0;
        double.disabled = true;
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
    }

 // ***************************************************** END of STAY DOUBLE AND HIT *****************************************************    

 // ***************************************************** SPLIT AND INSURANCE *****************************************************


document.addEventListener("keydown",(event)=>{
    // preventDefault();
    if (event.key.toLowerCase() === "w"){

      if(!splitFlag){
        splitTable();
      }else{
        return;
      }
    }
})

 split.addEventListener("click",()=>{
  splitTable();
 })

function logBetAmount(ba){
  console.log(ba);
}


function splitTable(){
   splitFlag = true;
        const buttons = [stay, hit, double,split];
        doubleBet = true;
        buttons.forEach((button) => {
        const icon = document.createElement("i");
        icon.classList.add("fa-solid", "fa-ban"); // Separate arguments, no comma

        button.disabled = true;
        button.innerHTML = "";
        button.appendChild(icon);
        button.classList.add("hold");
        });

      if(splitFlag && (wallet < betAmount)){
          walletBlock.classList.add("animate");
          gameStatus.textContent = "You dont have enough balance";
          splitFlag = false;
          return;
        }
        
        leftStake = betAmount;
        rightStake = betAmount;
        placedBet.innerHTML = `<h2>Players Bet</h2><h2 id="set-bet">$${betAmount*2}</h2>`;
        wallet -= betAmount;
        originalBet = betAmount;
        betAmount += betAmount;
        rebetAmount = betAmount;
        walletDisplay.textContent = `$${wallet}`;
        // console.log("After Split, bet amount is - ",betAmount);

   let splitCard1 = playersCards[0];
   let splitCard2 = playersCards[1];

  
   split1Hand.push(splitCard1);
   split2Hand.push(splitCard2);
   playersDrawBlock.replaceChildren();
  
   playersDrawBlock.appendChild(split1Block);
   playersDrawBlock.appendChild(split2Block);
   
  //  playersDrawBlock.classList.add("split-layout");
  split1Block.classList.add("split-one");
   split2Block.classList.add("split-two");

    let splitScore1 = document.createElement("div");
    splitScore1.innerHTML = `<h3>Split Score 1</h3><h3 id="left-total">-</h3>`;
    split1Block.appendChild(splitScore1);
    splitScore1.classList.add("split-1");

    let splitScore2 = document.createElement("div");
    splitScore2.innerHTML = `<h3>Split Score 2</h3><h3 id="right-total">-</h3>`;
    split2Block.appendChild(splitScore2);
    splitScore2.classList.add("split-1");
    
    for(let i=0;i<playersCards.length;i++){
      let card = document.createElement("div");
    card.classList.add("card-specs","split-view");
    if(playersCards[i].suit === "Hearts" || playersCards[i].suit === "Diamonds"){
      card.style.color = "red";
    }else{
           card.style.color = "black";
        }
    card.innerHTML = `<h4>${playersCards[i].suit}</h4><h1>${playersCards[i].rank}</h1>`;
    if(i===0){
    split1Block.appendChild(card);
    }else{
      split2Block.appendChild(card);
    }
    }

    leftSplit = true;
    rightSplit = false;
     let i = 0;
     let interval = setInterval(()=>{
      let nextCard = deckStack.pop();
      // let nextCard = {suit:"Clubs",rank:"K",value:10};

      if(i === 0){

        split1Hand.push(nextCard);
        let card = document.createElement("div");
         setTimeout(()=>{
          draw.play();
          draw.currentTime = 0;
        },500)
        card.classList.add("card-specs","split-view");
         if(nextCard.suit === "Hearts" || nextCard.suit === "Diamonds"){
        card.style.color = "red";
        }else{
           card.style.color = "black";
        }
        card.innerHTML = `<h4>${split1Hand[split1Hand.length-1].suit}</h4><h1>${split1Hand[split1Hand.length-1].rank}</h1>`;
        split1Block.appendChild(card);

                split1Hand.forEach((card,i)=>{
          
          leftSplitTotal += card.value

    let dealtCards = split1Hand.slice(0, i+1);
    let aceCount = dealtCards.filter(c => c.rank === "A").length;

    if (aceCount > 0) {
      let baseTotal = leftSplitTotal - (aceCount * 10); // All Aces counted as 1
      let possibleTotals = [];

      for (let a = 0; a <= aceCount; a++) {
        possibleTotals.push(baseTotal + (a * 10));
      }
      
      document.getElementById("left-total").textContent = possibleTotals.join("/");
    } else {
      document.getElementById("left-total").textContent = leftSplitTotal;
    }
  })
  
  leftSplitTotal = calculateHandScore(split1Hand);
  i++;

      } else{
        split2Hand.push(nextCard);
        let card = document.createElement("div");
         setTimeout(()=>{
          draw.play();
          draw.currentTime = 0;
        },500)
        card.classList.add("card-specs","split-view");
         if(nextCard.suit === "Hearts" || nextCard.suit === "Diamonds"){
        card.style.color = "red";
        }else{
           card.style.color = "black";
        }
        card.innerHTML = `<h4>${split2Hand[split2Hand.length-1].suit}</h4><h1>${split2Hand[split2Hand.length-1].rank}</h1>`;
        split2Block.appendChild(card);

                split2Hand.forEach((card,i)=>{
          
          rightSplitTotal += card.value

    let dealtCards = split2Hand.slice(0, i+2);
    let aceCount = dealtCards.filter(c => c.rank === "A").length;

    if (aceCount > 0) {
      let baseTotal = rightSplitTotal - (aceCount * 10); // All Aces counted as 1
      let possibleTotals = [];

      for (let a = 0; a <= aceCount; a++) {
        possibleTotals.push(baseTotal + (a * 10));
      }
      
      document.getElementById("right-total").textContent = possibleTotals.join("/");
    } else {
      document.getElementById("right-total").textContent = rightSplitTotal;
    }
  })
  
  rightSplitTotal = calculateHandScore(split2Hand);
      i++;
      }
    

      if(i===2){
        clearInterval(interval);
        
        fadeOut(split2Block);
        gameStatus.textContent = "LEFT SPLIT IN PROGRESS!"
         const buttons = [stay, hit, double,split];
        let names = ["STAY","HIT","DOUBLE","SPLIT"];

        buttons.forEach((button,i) => {
        // button.replaceChild(KS[i]);
        button.textContent = names[i];        
        button.appendChild(ks[i]);      
        button.disabled = false;       
        });

        split.disabled = true;
      }

     },1000)
    
  
    

 }

function fadeOut(x){
//  setTimeout(()=>{
      let cards = x.querySelectorAll("div");
      cards.forEach(card=>card.style.backgroundImage ="linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5))" )
      x.style.backgroundImage = "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5))";

  // },1000)


}


function clearFade(x){
    let cards = x.querySelectorAll("div");
      cards.forEach(card=>card.style.backgroundImage ="none")
      x.style.backgroundImage = "none";
  }

 // ***************************************************** END  SPLIT AND INSURANCE *****************************************************

// ***************************************************** CALCULATE SCORE ***************************************************** 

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
// ***************************************************** END OF CALCULATE SCORE ***************************************************** 

// ***************************************************** DRAW DEALERS CARD  ***************************************************** 
   
function drawDealerCards() {
  let dealersCard1 = deckStack.pop();
  let dealersCard2 = deckStack.pop();

  // let dealersCard1 = {suit:"Hearts", rank:"A",value:11};
  // let dealersCard1 = {suit:"Clubs", rank:"10",value:10};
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

            const buttons = [stay, hit, double,split];
                    buttons.forEach((button) => {
                    button.disabled = false;                    
                    button.classList.remove("hold");
                    });

      if(wallet < betAmount){
        double.disabled = true;
        split.disabled = true;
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

// ***************************************************** END OF DRAW DEALERS CARD  ***************************************************** 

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
    
    let playerBJ = playersCards.length === 2 && playerScore === 21;
    let dealerBJ = dealersCards.length === 2 && dealerScore === 21;
     const hands = [
    { name: "Left", cards: split1Hand },
    { name: "Right", cards: split2Hand }
  ];


    if(splitFlag){

      gameCount += 2;
    localStorage.setItem("gc",gameCount);

      if(dealerBJ){
        mainGame.style.backgroundImage = "linear-gradient(to right, red, green, blue)";
        dbj++;
        localStorage.setItem("dbj",dbj);
      }
      

  const results = hands.map((hand,i) => {
    const score = calculateHandScore(hand.cards);

    if (score > 21) {
      if(i===0){
        split1Block.style.backgroundColor = "red";
         dealerWins += 1;  
        localStorage.setItem("dw",dealerWins);
        
        dealerStreak++;
        localStorage.setItem("dealerStreak",dealerStreak);
        playerStreak = 0;
        localStorage.setItem("playerStreak",playerStreak);
         if(dealerStreak > highDealerS){
          highDealerS = dealerStreak;
          localStorage.setItem("highDealerS",highDealerS);
        }
      }else{
           dealerWins += 1;  
        localStorage.setItem("dw",dealerWins);
        
        dealerStreak++;
        localStorage.setItem("dealerStreak",dealerStreak);
        playerStreak = 0;
        localStorage.setItem("playerStreak",playerStreak);
         if(dealerStreak > highDealerS){
          highDealerS = dealerStreak;
          localStorage.setItem("highDealerS",highDealerS);
        }
        split2Block.style.backgroundColor = "red";
      }
      return { ...hand, score, result: "LOSE" };
    } else if (dealerScore > 21 || score > dealerScore) {
      if(i===0){
         playerWins += 1;
        localStorage.setItem("pw",playerWins);
        playerStreak++;
        localStorage.setItem("playerStreak",playerStreak);
        dealerStreak = 0;
        localStorage.setItem("dealerStreak",dealerStreak);
         if(playerStreak > highPlayerS){
          highPlayerS = playerStreak;
          localStorage.setItem("highPlayerS",highPlayerS);
        }
        split1Block.style.backgroundColor = "green"
      }else{
          playerWins += 1;
        localStorage.setItem("pw",playerWins);
        playerStreak++;
        localStorage.setItem("playerStreak",playerStreak);
        dealerStreak = 0;
        localStorage.setItem("dealerStreak",dealerStreak);
         if(playerStreak > highPlayerS){
          highPlayerS = playerStreak;
          localStorage.setItem("highPlayerS",highPlayerS);
        }
        split2Block.style.backgroundColor = "green"
      }
      return { ...hand, score, result: "WIN" };
    }else if(score === dealerScore) {        
      if(i===0){
        split1Block.style.backgroundColor = "orange";
        pushGames += 1;
        localStorage.setItem("pg",pushGames);
      }else{
        split2Block.style.backgroundColor = "orange";
        pushGames += 1;
        localStorage.setItem("pg",pushGames);
      }
      return { ...hand, score, result: "PUSH" };
    }else{
    
    if(i===0){
         dealerWins += 1;  
        localStorage.setItem("dw",dealerWins);
        
        dealerStreak++;
        localStorage.setItem("dealerStreak",dealerStreak);
        playerStreak = 0;
        localStorage.setItem("playerStreak",playerStreak);
         if(dealerStreak > highDealerS){
          highDealerS = dealerStreak;
          localStorage.setItem("highDealerS",highDealerS);
        }
        split1Block.style.backgroundColor = "red"
      }else{
           dealerWins += 1;  
        localStorage.setItem("dw",dealerWins);
        
        dealerStreak++;
        localStorage.setItem("dealerStreak",dealerStreak);
        playerStreak = 0;
        localStorage.setItem("playerStreak",playerStreak);
         if(dealerStreak > highDealerS){
          highDealerS = dealerStreak;
          localStorage.setItem("highDealerS",highDealerS);
        }
        split2Block.style.backgroundColor = "red"
      }
    return { ...hand, score, result: "LOSE" };
    }
  });
  const stakes = [leftStake, rightStake];
  // Each split hand uses the original bet amount.
  // A win returns the stake plus equal winnings; a push returns the stake.
  const payout = results.reduce((total, hand,index) => {
    const stake = stakes[index];
    if (hand.result === "WIN") return total + stake * 2;
    if (hand.result === "PUSH") return total + stake;  

    return total;
  }, 0);



  gameStatus.textContent = results
    .map(hand => `${hand.name}: ${hand.result} (${hand.score})`)
    .join(" | ");

const totalWagered = leftStake + rightStake;
const netResult = payout - totalWagered;

wallet += payout;
walletDisplay.textContent = `$${wallet}`;
localStorage.setItem("wallet", wallet);

if (netResult > 0) {
  placedBet.innerHTML =
    `<h2>You Won</h2><h2 id="set-bet">$${netResult}</h2>`;
} else if (netResult < 0) {
  placedBet.innerHTML =
    `<h2>You Lost</h2><h2 id="set-bet">$${Math.abs(netResult)}</h2>`;
} else {
  placedBet.innerHTML = `<h2>It's a PUSH</h2>`;
}
        handsPlayed += 2;
        localStorage.setItem("handsPlayed",handsPlayed);

}
    else{
      gameCount += 1;
    localStorage.setItem("gc",gameCount);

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
        localStorage.setItem("pg",pushGames);
        placedBet.textContent = "PUSH";
        placedBet.style.backgroundColor = "orange";
        // placedBet.style.border = "4px solid orange";
        walletBlock.style.backgroundColor = "orange";
        mainGame.style.backgroundColor = "orange";
        wallet += betAmount; // Refund original bet
    }

    walletDisplay.textContent = `$${wallet}`;
    localStorage.setItem("wallet", wallet);
    handsPlayed++;
      localStorage.setItem("handsPlayed",handsPlayed);
  }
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

      const buttons = [stay, hit, double,split];

        buttons.forEach((button) => {
        const icon = document.createElement("i");
        icon.classList.add("fa-solid", "fa-ban"); // Separate arguments, no comma

        button.disabled = true;
        button.innerHTML = "";
        button.appendChild(icon);
        button.classList.add("hold");
        });


        if(splitFlag){
          spareDeck.push(...split1Hand,...split2Hand, ...dealersCards);
        }else{
          spareDeck.push(...playersCards, ...dealersCards);
        }
       saveShoe();
        
       
      gameFlag = false;
      betFlag = false;
      splitFlag = false;
      leftSplit = false;
      rightSplit = false;
      
      

}



let ks = document.querySelectorAll(".ks");
// console.log("Keyboard Shortchut is - ",ks[0]);

let messageFlag = false;


function resetGame(){

    gameStatus.textContent = "";
    

    newStart.style.backgroundColor = "";
    mainGame.style.backgroundImage = "none";
    mainGame.style.backgroundColor = "white";
    split1Block.style.backgroundColor = "white";
    split2Block.style.backgroundColor = "white";
    // betFlag = false;

    clearBet.disabled = false;
    placeBet.disabled = false;
    // walletBlock.style.backgroundColor = "black";
    
    playerScore = 0;
    dealerScore = 0;


    playersCards = [];
    dealersCards = [];
    split1Hand = [];
    split2Hand = [];

    reBet.disabled = false;
    
    rebetAmount = (!rebetAmount) ? betAmount : rebetAmount;
    
    betAmount = 0;

    if(deckStack.length <= 50 && !messageFlag){
      gameStatus.textContent = "Shoe Shuffle due in few hands!!";
      messageFlag = true;
    }

   
    
    if(deckStack.length < 20){
    localStorage.removeItem("handsPlayed");
    handsPlayed = 0;
    localStorage.setItem("handsPlayed",handsPlayed);
    deckStack = shuffleDeck([...deckStack, ...spareDeck]);
    spareDeck = [];
    // deckStack = [];
    messageFlag = false;
    alert("Shoe Shuffled!!");
    saveShoe();
     
    let checkDeck = [...deckStack, ...spareDeck]
     if(checkDeck.length > 416){

      gameStatus.textContent = "Shoe Reset!";
      handsPlayed = 0;
      localStorage.setItem("handsPlayed",handsPlayed);
      spareDeck = [];
      deckStack = [];
      saveShoe();
      messageFlag = false;
      window.location.reload();
     }
    
      
    }
  
    // if (deckStack.length < 20) {
    //       deckStack = shuffleDeck([...deckStack, ...spareDeck]);
    //       spareDeck = [];
         
    //     }

    //  deckStack = [];
    //  for (d = 0 ; d < 8 ; d++){
    //     deckStack.push(...createDeck());
    // }     
    // shuffleDeck(deckStack);
// saveShoe();




    dealersDrawBlock.replaceChildren(dealersTotalBlock);
    playersDrawBlock.replaceChildren(playersTotalBlock);

    split1Block.replaceChildren("");
    split2Block.replaceChildren("")

    // dealersTotalBlock.innerHTML = `<h4>Dealers Total</h4><h2>-</h2>`;
    // playersTotalBlock.innerHTML = `<h4>Players Total</h4><h2>-</h2>`;
    playersTotal = 0;
    dealersTotal = 0;
    leftSplitTotal = 0;
    rightSplitTotal = 0;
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

        const buttons = [stay, hit, double,split];
        let names = ["STAY","HIT","DOUBLE","SPLIT"];

        buttons.forEach((button,i) => {
        // button.replaceChild(KS[i]);
        button.textContent = names[i];
        // if(button.querySelector('span') !== null){
        button.appendChild(ks[i]);
        // }
        button.disabled = true;
        button.classList.add("hold");
        // button.style.backgroundColor = "yellow"
        });

        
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


            // resetDecks();
    console.clear();
    // console.log("Message Flag is - ",messageFlag);
    // console.log("Hands Played on this Shoe is (will reset on new shoe) - ",handsPlayed);
    console.log("Old Card Stack length is - ",deckStack.length);
    console.log("New Card Stack length is - ",spareDeck.length);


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
    localStorage.removeItem("pbj");
    localStorage.removeItem("dbj");

    localStorage.removeItem("playerStreak");
    localStorage.removeItem("dealerStreak");
    localStorage.removeItem("highPlayerS");
    localStorage.removeItem("highDealerS");

       handsPlayed = 0;
      localStorage.setItem("handsPlayed",handsPlayed);
      spareDeck = [];
      deckStack = [];
      saveShoe();
      messageFlag = false;
}

// resetStats();


          function resetDecks(){
  localStorage.removeItem("deckStack");
  localStorage.removeItem("spareDeck");
}




