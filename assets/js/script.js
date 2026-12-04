// wait for Dom finish loading before running game
// Get buttons Elements and add EventListers to them
document.addEventListener("DOMContentLoaded", function () {
  let buttons = document.getElementsByTagName("button");
  for (let button of buttons) {
    button.addEventListener("click", function () {
      if (this.getAttribute("data-type") === "submit") {
        CheckAnswer();
      } else {
        let gameType = this.getAttribute("data-type");
        //
        runGame(gameType);
      }

    });
  }
  document.getElementById("answer-box").addEventListener("keydown", function(event){
if (event.key === "Enter") {
    CheckAnswer();
}
  })
  //to Display Addition Game First
  runGame("addition");

  
});
/**The main game (loop), called when Script is first loaded and
 * after the user's answer has been processed
 */
function runGame(gameType) {

    document.getElementById("answer-box").value = "";
     document.getElementById("answer-box").focus();
  // Create two random operands (number) between 1 to 25
  let num1 = Math.floor(Math.random() * 25) + 1;
  let num2 = Math.floor(Math.random() * 25) + 1;

  if (gameType === "addition") {
    displayAdditionQuestion(num1, num2);
  } else if (gameType === "multiply") {
 displayMultiplyQuestion(num1, num2);
  } else if (gameType === "subtract") {
     displaySubstractQuestion(num1, num2);
  }
  else if ( gameType === "division" ) {
    displayDivisionQuestion(num1, num2);
  } else {
    alert("Unknown game type");

    throw new Error(`Unknown game type: ${gameType}. Aborting!`);
  }
}

function CheckAnswer() {
 let userAnswer =parseInt(document.getElementById("answer-box").value); 
 let calculatedAnswer =  calculateCorrectAnswer();
 let isCorrect = userAnswer === calculatedAnswer[0];
 if(isCorrect) {
 alert("Hey, you got it right! :D");
 incrementScore();
 } else {
    alert((`Aww, you answered ${userAnswer}. The correct answer was ${calculatedAnswer[0]}.`))
incrementWrongAnswer();
 }
 runGame( calculatedAnswer[1]);
}

function calculateCorrectAnswer() {
     let operand1 = parseInt(document.getElementById("operand1").innerText);
  let operand2 = parseInt(document.getElementById("operand2").innerText);
  let operator = document.getElementById("operator").innerText;

  if (operator === "+") {
    return [operand1 + operand2, "addition"];
  } else if (operator === "-") {
    return[operand1 - operand2, "substract"];
  } else if (operator === "x") {
    return[operand1 * operand2,"multiply" ];
  }else if (operator === "/") {
    return[operand1 / operand2, "division"]
  } else {
    alert(` unimplemented operator ${operator}`);
    throw new Error(`Unimplemented operator: ${operator}. Aborting!`);
  }

}

function incrementScore() {
    let oldScore = parseInt(document.getElementById("scores").innerText);
    document.getElementById("scores").innerText = ++oldScore;

}

function incrementWrongAnswer() {
    let oldScore = parseInt(document.getElementById("incorrect").innerText);
      document.getElementById("incorrect").innerText = ++oldScore;

}

function displayAdditionQuestion(operand1, operand2) {
  document.getElementById("operand1").textContent = operand1;
  document.getElementById("operand2").textContent = operand2;
  document.getElementById("operator").textContent = "+";
}

function displaySubstractQuestion(operand1, operand2) {
     document.getElementById("operand1").textContent = operand1 > operand2 ? operand1:operand2;
  document.getElementById("operand2").textContent = operand2 < operand1 ? operand2: operand1;
  document.getElementById("operator").textContent = "-";
}

function displayMultiplyQuestion(operand1, operand2) {
     document.getElementById("operand1").textContent = operand1;
  document.getElementById("operand2").textContent = operand2;
  document.getElementById("operator").textContent = "x";
}

function displayDivisionQuestion(operand1, operand2) {
    operand1 = operand1 * operand2;
     document.getElementById("operand1").textContent =  operand1 > operand2 ? operand1:operand2;;
  document.getElementById("operand2").textContent = operand2 < operand1 ? operand2: operand1;
  document.getElementById("operator").textContent = "/";
}
