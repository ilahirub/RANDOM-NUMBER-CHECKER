const randomNumber = Math.floor(Math.random() * 10) + 1;
const result = document.getElementById("result");
let userGuess;

document.getElementById("guessBtn").addEventListener("click", () => {
  userGuess = parseInt(document.getElementById("inputNumber").value);
  guessCheck();

  if (userGuess < 0 || userGuess > 10) {
    result.textContent = "enter the number from 1 to 10";
    return;
  }
});

function guessCheck() {
  while (userGuess !== randomNumber) {
    if (userGuess < randomNumber) {
      result.textContent = "too low!";
    } else if (userGuess > randomNumber) {
      result.textContent = "too high!";
    }
    return;
  }
  result.textContent = "correct number guesses";
}
