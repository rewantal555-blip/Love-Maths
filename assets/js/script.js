// wait for Dom finish loading before running game
// Get buttons Elements and add EventListers to them
document.addEventListener("DOMContentLoaded", function() {
    let buttons = document.getElementsByTagName("button");
    for(let button of buttons) {
        button.addEventListener("click", function() {
            if (this.getAttribute("data-type") === "submit") {
                alert("You clicked submit");
            } else {
                let gameType = this.getAttribute("data-type");
                alert(`You clicked ${gameType}`);
            }
        })
    }
})
/**The main game (loop), called when Script is first loaded and 
 * after the user's answer has been processed 
 */
function runGame() {
// Create two random operands (number) between 1 to 25
let num1 = Math.floor(Math.random() * 25) + 1;
let num2 = Math.floor(Math.random() * 25) + 1;
}

function CheckAnswer() {

}

function calculateCorrectAnswer() {

}

function incrementScore () {

}

function incrementWrongAnswer() {

}

function displayAdditionQuestion() {

}

function displaySubstractQuestion() {

}

function displayMultiplyQuestion() {

}

function displayDivisionQuestion() {

}