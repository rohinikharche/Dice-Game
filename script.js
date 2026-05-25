let rollDiceButton = document.querySelector('button')

let heading = document.querySelector('h1')

let image1 = document.querySelector('.player1 img')
let image2 = document.querySelector('.player2 img')

rollDiceButton.addEventListener('click', () => {
    // Generate random numbers between 1 and 6 
    let randomNumber1 = Math.floor(Math.random() * 6) + 1
    let randomNumber2 = Math.floor(Math.random() * 6) + 1

    let imagePath1 = `./images/dice${randomNumber1}.png`
    image1.setAttribute('src', imagePath1)
    
    let imagePath2 = `./images/dice${randomNumber2}.png`
    image2.setAttribute('src', imagePath2)

    if(randomNumber1 > randomNumber2) {
        heading.textContent = "🎲 Player 1 Wins! 🎲"
    } else if(randomNumber2 > randomNumber1){
        heading.textContent = "🎲 Player 2 Wins! 🎲"
    } else {
        heading.textContent = "🎲 It's a Draw! 🎲"
    }
})
