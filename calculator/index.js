let current = "0";
let first = null;
let op = null;
let next = false;
let error = false;

const big = document.getElementById("bigScreen");
const small = document.getElementById("smallScreen");

function update() {
  if (error) {
    big.innerText = "Error";
    small.innerText = "";
    return;
  }
  big.innerText = current;
  if (first !== null && op !== null && next) {
    let sym = op;
    if (sym === "*") sym = "×";
    if (sym === "/") sym = "÷";
    small.innerText = first + " " + sym;
  } else {
    small.innerText = "";
  }
}

function numClick(n) {
  if (error) clearAll();
  if (next) {
    current = "0";
    next = false;
  }
  if (n === ".") {
    if (current.includes(".")) return;
    if (current === "0") {
      current = "0.";
      update();
      return;
    }
    current += ".";
    update();
    return;
  }
  if (current === "0" && n === "0") return;
  if (current === "0" && n !== ".") {
    current = n;
  } else {
    current += n;
  }
  if (current.length > 16) current = current.slice(0, 16);
  update();
}

function opClick(operator) {
  if (error) clearAll();
  let val = parseFloat(current);
  if (isNaN(val)) return;
  if (first !== null && op !== null && !next) {
    calc();
  }
  first = val;
  op = operator;
  next = true;
  update();
}

function calc() {
  if (first === null || op === null) return;
  let second = parseFloat(current);
  if (isNaN(second)) return;
  let result;
  if (op === "+") result = first + second;
  else if (op === "-") result = first - second;
  else if (op === "*") result = first * second;
  else if (op === "/") {
    if (second === 0) {
      error = true;
      update();
      return;
    }
    result = first / second;
  }
  result = parseFloat(result.toFixed(10));
  current = result.toString();
  first = null;
  op = null;
  next = true;
  update();
}

function equals() {
  if (error) clearAll();
  if (op === null || first === null) return;
  calc();
}

function clearAll() {
  current = "0";
  first = null;
  op = null;
  next = false;
  error = false;
  update();
}

function plusMinus() {
  if (error) clearAll();
  let val = parseFloat(current);
  if (isNaN(val)) val = 0;
  val = -val;
  current = val.toString();
  update();
}

function percent() {
  if (error) clearAll();
  let val = parseFloat(current);
  if (isNaN(val)) val = 0;
  val = val / 100;
  current = val.toString();
  update();
}

document.querySelectorAll("[data-num]").forEach(btn => {
  btn.onclick = () => numClick(btn.getAttribute("data-num"));
});

document.querySelectorAll("[data-op]").forEach(btn => {
  btn.onclick = () => opClick(btn.getAttribute("data-op"));
});

document.querySelector("[data-clear]").onclick = clearAll;
document.querySelector("[data-equals]").onclick = equals;
document.querySelector("[data-plusminus]").onclick = plusMinus;
document.querySelector("[data-percent]").onclick = percent;