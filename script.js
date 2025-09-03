const result = document.querySelector(".result")
const humanScore = document.querySelector(".human-score")
const machineScore = document.querySelector(".machine-score")


const playHuman = (choiceHuman) => {

    playGame(choiceHuman, playMachine())
}

const playMachine = () => {
    const choicesMachine = ['rock', 'paper', 'scissor']
    const random = Math.floor(Math.random() * 3)

    return choicesMachine[random]
}

let humanScoreNumber = 0
let machineScoreNumber = 0

const playGame = (human, machine) => {

    if (human === machine) {
        result.innerHTML = "Empate!!!"
    } else if (human === 'paper' && machine === 'pedra' ||
        human === 'rock' && machine === 'scissor' ||
        human === 'scissor' && machine === 'paper') {
            humanScoreNumber++
            humanScore.innerHTML = (humanScoreNumber)

        result.innerHTML = "Você ganou &#128640;"
    } else {
        machineScoreNumber++
        machineScore.innerHTML = (machineScoreNumber)
        result.innerHTML = "Você perdeu &#x1F62D"
    }

}