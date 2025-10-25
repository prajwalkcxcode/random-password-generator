const range = document.getElementById("range");
const number = document.getElementById("number");
const line = document.querySelectorAll(".line-range");
const input = document.getElementById("input");
const lc = document.getElementById("lowercase");
const uc = document.getElementById("uppercase");
const nums = document.getElementById("numbers");
const symbol = document.getElementById("symbols");
const btn = document.getElementById("btn");
const copy = document.getElementById("copy");
range.addEventListener("input", () => {
  number.textContent = range.value;
  line.forEach((color, index) => {
    color.style.backgroundColor = "";
    if (range.value <= 5) {
      color.style.backgroundColor = "red";
    } else if (range.value > 5 && range.value <= 10) {
      color.style.backgroundColor = "yellow";
    } else if (range.value > 10 && range.value <= 20) {
      color.style.backgroundColor = "green";
    }
  });
});

const lowercase = "abcdefghijklmnopqrstuvwxyz";
const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const num = "0123456789";
const symbols = "!@#$%^&*()";

function check() {
  let pool = "";
  if (lc.checked) {
    pool += lowercase;
  }
  if (uc.checked) {
    pool += uppercase;
  }
  if (nums.checked) {
    pool += num;
  }
  if (symbol.checked) {
    pool += symbols;
  }
  return pool;
}

btn.addEventListener("click", () => {
  let password = "";
  pool = check();
  if (pool.length === 0) {
    alert("Select at least one option");
    return;
  }
  const passwordLength = range.value;
  for (let index = 0; index < passwordLength; index++) {
    const randomIndex = Math.floor(Math.random() * pool.length);
    console.log(randomIndex);
    const randomChar = pool[randomIndex];
    console.log(randomChar);
    password += randomChar;
  }

  input.value = password;
});

copy.addEventListener("click", () => {
  const pool = check(); // check current selected options

  // If no box is checked or no password generated
  if (pool.length === 0 || input.value.trim() === "") {
    alert("No password to copy! Please generate one first.");
    return;
  }
  navigator.clipboard.writeText(input.value);
  const originalHTML = copy.innerHTML;
  copy.innerHTML = "Copied✅";
  setTimeout(() => {
    copy.innerHTML = originalHTML; // restore icon + text
  }, 1000);
});
