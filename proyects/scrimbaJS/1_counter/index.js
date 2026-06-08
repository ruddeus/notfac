// elementos
const num_cnt = document.getElementById("num_cnt");
const hist = document.getElementById("historial");
const hist_base = hist.textContent;

// botones
const btn_add = document.getElementById("add");
const btn_rest = document.getElementById("rest");
const btn_reset = document.getElementById("reset");
const btn_save = document.getElementById("save");

let count = 0;

function increment() {
  count += 1;
  num_cnt.textContent = count;
}

function rest() {
  count -= 1;
  num_cnt.textContent = count;
}

function save() {
  saved = num_cnt.textContent + " - ";
  hist.textContent += saved;
}

function reset() {
  count = 0;
  num_cnt.textContent = count;
  hist.textContent = hist_base;
}
