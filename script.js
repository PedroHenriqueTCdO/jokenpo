const result = document.querySelector(".result")
const humanScore = document.querySelector(".human-score")
const machineScore = document.querySelector(".machine-score")

const GAME_OPTIONS = {
    PEDRA: 'rock',
    PAPEL: 'paper',
    TESOURA: 'scissor'
}

const playHuman = (choiceHuman) => {

    playGame(choiceHuman, playMachine())
}

const playMachine = () => {
    const choicesMachine = [GAME_OPTIONS.PEDRA, GAME_OPTIONS.PAPEL, GAME_OPTIONS.TESOURA]
    const random = Math.floor(Math.random() * 3)

    return choicesMachine[random]
}

let humanScoreNumber = 0
let machineScoreNumber = 0

const playGame = (human, machine) => {

    if (human === machine) {
        result.innerHTML = "Empate!!!"
    } else if (human === GAME_OPTIONS.PAPEL && machine === GAME_OPTIONS.PEDRA ||
        human === GAME_OPTIONS.PEDRA && machine === GAME_OPTIONS.TESOURA ||
        human === GAME_OPTIONS.TESOURA && machine === GAME_OPTIONS.PAPEL) {
            humanScoreNumber++
            humanScore.innerHTML = (humanScoreNumber)

        result.innerHTML = "Você ganou &#128640;"
    } else {
        machineScoreNumber++
        machineScore.innerHTML = (machineScoreNumber)
        result.innerHTML = "Você perdeu &#x1F62D"
    }

}