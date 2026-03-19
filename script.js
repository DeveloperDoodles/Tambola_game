let numbers = [];
let currentIndex = 0;

// generate numbers
function initNumbers() {
  numbers = [];
  for (let i = 1; i <= 90; i++) numbers.push(i);

  // Fisher-Yates shuffle
  for (let i = numbers.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
  }
}

// create board
function createBoard() {
  let board = document.getElementById("board");
  board.innerHTML = "";

  for (let i = 1; i <= 90; i++) {
    let div = document.createElement("div");
    div.classList.add("board-num");
    div.id = "num-" + i;
    div.innerText = i;
    board.appendChild(div);
  }
}

// fun tambola calls
function getCallText(num) {
  let calls = {
    7: "Lucky Seven!",
    22: "Two little ducks!",
    90: "Top of the house!",
    11: "Legs Eleven!",
    88: "Two fat ladies!"
  };
  return calls[num] || num.toString();
}

function callNumber() {
  if (currentIndex >= 90) {
    alert("All numbers called!");
    return;
  }

  let num = numbers[currentIndex];

  // update current
  let currentDiv = document.getElementById("current");
  currentDiv.innerText = num;

  // animation reset
  currentDiv.style.animation = "none";
  currentDiv.offsetHeight;
  currentDiv.style.animation = "pop 0.3s ease";

  // add to history
  let span = document.createElement("span");
  span.innerText = num;
  document.getElementById("history").appendChild(span);

  // highlight board
  document.getElementById("num-" + num).classList.add("called");

  // voice
  let text = getCallText(num);
  let speech = new SpeechSynthesisUtterance(text);
  speechSynthesis.speak(speech);

  currentIndex++;
}

// reset game
function resetGame() {
  currentIndex = 0;
  document.getElementById("history").innerHTML = "";
  document.getElementById("current").innerText = "--";

  initNumbers();
  createBoard();
}

// init on load
initNumbers();
createBoard();
