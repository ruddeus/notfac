let count = 0;

const screenCount = document.getElementById("counter");

function increment() {
  count += 1;
  screenCount.innerText = count;
}
