const buttons = document.querySelector('#buttons');
const p2Score = document.querySelector('#p2-score');
const p1Score = document.querySelector('#p1-score');
const reset = document.querySelector('#reset');
const maxNumber = document.querySelector('#maxNumber');
const message = document.querySelector('#message')

let maxNum = 0;
let player1Score = 0;
let player2Score = 0;

const setMaxNumber = () => {
    const activate = (e) => {
        // Check if Enter was pressed OR if it's a click event
        if (e.type === 'click' || (e.type === 'keydown' && e.key === 'Enter')) {
            console.log("Activated!");
            console.log('Max number input:', maxNumber.value);
            maxNum = parseInt(maxNumber.value);
            console.log("MaxNum number set to:", maxNum);

            // Reset scores and message
            p1Score.innerHTML = 0;
            p2Score.innerHTML = "0";
            message.innerHTML = "";
        }
    }

    // Attach the same handler to both events
    maxNumber.addEventListener('keydown', activate);
    maxNumber.addEventListener('click', activate);
}


//Event Delegation 
const increase = () => {
    buttons.addEventListener('click', function (e) {
        console.log(e);
        console.log(e.target.id);
        

        if (e.target.id === 'p1') {
            let score = p1Score.innerHTML;
            newScore = parseInt(score);
            newScore++
            p1Score.innerHTML = newScore;
            player1Score = newScore
            console.log("Player 1 = " + player1Score);
                    console.log(maxNum);


        } else if (e.target.id === 'p2') {
            let score = p2Score.innerHTML;
            let newScore = parseInt(score);
            newScore++
            p2Score.innerHTML = newScore;
            player2Score = newScore
            console.log("Player 2 = " + player2Score);
            
        } else if (e.target.id === 'reset') {
            p1Score.innerHTML = "0"
            p2Score.innerHTML = "0"
        
        } 

        console.log('HIII');
        console.log(maxNum);
        console.log(player1Score);
        console.log(player2Score);
        

        congrats();
        
        // console.log(message.value);
        // console.dir(e.target);
        // console.log(e.target);
        // e.stopPropagation
    })
}
    
        let congrats = () => {
        if (maxNum == player1Score && maxNum > 0 ) {
            console.log("This is maxnum " + maxNum);
              message.innerHTML = `Congratulations Player 1!`
        } else if (maxNum == p2Score.innerHTML && maxNum > 0 ) {
            console.log("This is maxnum " + maxNum);
            message.innerHTML = 
                `Congratulations Player 2!`
        }
    }    

setMaxNumber();
increase();
