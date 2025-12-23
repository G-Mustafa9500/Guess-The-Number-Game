// objective: sab se pehla 1 random number generate karwa na hai 
// os ke bad input ki vlaue random numebr se check karni hai
// agr coreect hui to result box mein congrats show kr wa na hau warna attempt ko update kar dena hai 
// phr again ya process

let min = 1
let max = 100
let random_num = Math.floor(Math.random() * (max - min + 1)) + min
let attemptsleft = 10

function check_guess(event) {
    event.preventDefault()
    let input = +document.getElementById('input').value
    let result = document.getElementById('result')
    let attempts = document.getElementById('attempts')
    if (!input || input < min || input > max) {
        result.innerText = ("Enter a number between 1 and 100!")
        return;
    }

    if (input === random_num) {
        result.innerText = `Congrats! You guessed it right. Number was ${random_num}`;
        document.getElementById('submitBtn').disabled = true;
        document.getElementById('input').disabled = true;
        return;
    }

    let difference = Math.abs(random_num - input)

    if (difference <= 5) {
        result.innerText = "🔥 You are very close to win the Game!";
    } else if (difference <= 10) {
        result.innerText = "🤦 You Are Close"
    } else if (input < random_num) {
        result.innerText = "⬆ Too low! Try higher.";
    } else {
        result.textContent = "⬇ Too high! Try lower.";
    }

    attemptsleft--;
    attempts.innerText = `Attempts Left: ${attemptsleft}`;


    if (attemptsleft === 0) {
        result.innerText = `💀 Game over! Number was ${random_num}`;
        document.getElementById('submitBtn').disabled = true;
        document.getElementById('input').disabled = true;
    }

    document.getElementById('input').value = '';
    document.getElementById('input').focus();
}