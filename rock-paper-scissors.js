let result = '';
let score=JSON.parse(localStorage.getItem('result')) || {
        win: 0,
        lose: 0, 
        tie: 0
    };

let intervalID = null;
let isAutoPlaying = false;


document.querySelector('.auto-play-button').addEventListener('click', () => {
    toggleAutoPlay();
})

function toggleAutoPlay(){
    let querySelector = document.querySelector('.auto-play-button')
    if(!intervalID){
        isAutoPlaying = true
        if(querySelector.innerText === 'Auto Play'){
            querySelector.innerText = 'Stop AutoPlay'
        }
        intervalID = setInterval(() => {
        const choices = ['Rock', 'Paper', 'Scissors'];
        const computerChoiceAuto = choices[Math.floor(Math.random() * choices.length)];
        play(computerChoiceAuto)
    }, 750)} 

    else{
        clearInterval(intervalID);
        intervalID = null;
        querySelector.innerText = 'Auto Play'
    }
}


document.querySelector('.rock-button').addEventListener('click', () => {
    play('Rock')
})
document.querySelector('.paper-button').addEventListener('click', () => {
    play('Paper')
})
document.querySelector('.scissors-button').addEventListener('click', () => {
    play('Scissors')
})

document.body.addEventListener('keydown', (e) => {
    if(e.key === 'r' || e.key === 'R'){
        play('Rock');
    } else if(e.key === 'p' || e.key === 'P'){
        play('Paper');
    } else if(e.key === 's' || e.key === 'S'){
        play('Scissors');
    } else if(e.key === 'Enter'){
        clearInterval(intervalID)
        intervalID = null
        toggleAutoPlay()
    }
})

function play(playermove){
    const randomNum = Math.random();
    let computerMove = '';

    if (randomNum >=0 && randomNum <=1/3) {
        computerMove = 'Rock';
    } else if(randomNum >=1/3 && randomNum <=2/3){
        computerMove= 'Paper';
    } else if (randomNum >=2/3 && randomNum <= 1) {
        computerMove = 'Scissors';
    }

    if(playermove === "Rock" && computerMove === "Scissors" || playermove === "Scissors" && computerMove === "Paper" || playermove=== "Paper" && computerMove=== "Rock") {
        result ='You Won !!' ;
        score.win ++;
    } 
    else if (computerMove === playermove){
        result ='A tie' ;
        score.tie++;
    } 
    else {
        result = 'You Lost'
        score.lose++;}
document.querySelector('.score-details').classList.remove('hidden')


updateScore()
updateMove(playermove, computerMove)
updateResult()
localStorage.setItem('result', JSON.stringify(score));

}

function updateScore() {
        document.querySelector('.js-result').innerText =  `${result}`;
        if(document.querySelector('.js-result').innerText === 'You Won !!'){
            document.querySelector('.js-result').style.color = 'white';
            document.querySelector('.js-result').style.backgroundColor = 'green';
            document.querySelector('.js-result').style.padding = '5px 10px';

        } else if (document.querySelector('.js-result').innerText === 'You Lost'){
            document.querySelector('.js-result').style.color = 'white';
            document.querySelector('.js-result').style.backgroundColor = 'red';
            document.querySelector('.js-result').style.padding = '5px 10px';

        } else if (document.querySelector('.js-result').innerText === 'A tie'){
            document.querySelector('.js-result').style.color = 'black';
            document.querySelector('.js-result').style.backgroundColor = 'rgb(245, 245, 220)';
            document.querySelector('.js-result').style.padding = '5px 10px';
        }
}

function updateMove(playermove, computerMove){
    const icons = {
        rock : '<img class= "icon" src= "icons/rock.png">',
        paper: '<img class= "icon" src= "icons/paper.png">',
        scissors: '<img class= "icon" src= "icons/scissors.jpg">'
      }

    let playerImg = icons[playermove.toLowerCase()];
    let compImg = icons[computerMove.toLowerCase()];

    document.querySelector('.js-move').innerHTML = `You ${playerImg}  -  ${compImg} Computer`;
}

function updateResult(){
    document.querySelector('.js-score').innerHTML= `You   (${score.win})  :  Computer  (${score.lose})  :  Tie   (${score.tie})`;
    
}


document.querySelector('.reset-button').addEventListener('click', () => {
    reset()
})

function reset() {
    clearInterval(intervalID)
    document.querySelector('.auto-play-button').innerText = 'Auto Play'
    score.win = 0;
    score.lose= 0;
    score.tie= 0;
    document.querySelector('.js-result').innerHTML = `You've Reset the score`;
    document.querySelector('.js-move').innerHTML = `Make your Next move.....`;
    document.querySelector('.js-score').innerHTML = `You (${score.win})  :  Computer (${score.lose})  :  Tie(${score.tie})`
    ;
    localStorage.setItem('result', JSON.stringify(score));
}