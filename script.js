const screen = document.getElementById("screen");

function add(value) {
  screen.value = screen.value + value;
}

function clearScreen() {
  screen.value = "";
}

function solve() {
  screen.value = eval(screen.value);
}
