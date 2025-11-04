let container = document.getElementById("container");

for (let i = 0; i < 16; i++) {
  let line = document.createElement("div");
  line.classList.add("line");

  for (let i = 0; i < 16; i++) {
    let square = document.createElement("div");
    square.classList.add("square");
    line.appendChild(square);
  }
  container.appendChild(line);
}
