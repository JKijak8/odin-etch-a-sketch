generateGrid(16);

let gridButton = document.getElementById("grid-button");
gridButton.addEventListener("click", (e) => {
  let squareNumber = getSquareNumber(
    "Enter number of squares per side for new grid. The number must be between 1 and 100."
  );

  deleteGrid();
  generateGrid(squareNumber);
});

function generateGrid(squareNumber, pageHeightPercentage = 80) {
  let container = document.getElementById("container");
  let squareHeight = pageHeightPercentage / squareNumber;

  for (let i = 0; i < squareNumber; i++) {
    let line = document.createElement("div");
    line.classList.add("line");

    for (let i = 0; i < squareNumber; i++) {
      let square = document.createElement("div");
      square.classList.add("square");
      square.addEventListener("mouseenter", changeColor);
      square.style.height = `${squareHeight}vh`;
      square.style.width = `${squareHeight}vh`;

      line.appendChild(square);
    }
    container.appendChild(line);
  }
}

function deleteGrid() {
  let container = document.getElementById("container");
  container.replaceChildren();
}

function changeColor(event) {
  changeOpacity(event.target);
  event.target.style.backgroundColor = `rgb(${randomizeColorValue()}, ${randomizeColorValue()}, ${randomizeColorValue()})`;
}

function changeOpacity(target) {
  let currentOpacity = Number.parseFloat(target.style.opacity);
  if (Number.isNaN(currentOpacity)) {
    target.style.opacity = "1.0";
  } else if (currentOpacity > 0) {
    target.style.opacity = "" + (currentOpacity - 0.1);
  }
}

function randomizeColorValue() {
  return Math.floor(Math.random() * 256);
}

function getSquareNumber(prompt) {
  let gridNumber = window.prompt(prompt);
  if (Number.isNaN(gridNumber)) {
    gridNumber = getSquareNumber("Please enter a valid number.");
  } else if (gridNumber < 1 || gridNumber > 100) {
    gridNumber = getSquareNumber("Please enter a value between 1 and 100.");
  }
  return gridNumber;
}
