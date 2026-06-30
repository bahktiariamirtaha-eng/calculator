

const keys = document.querySelectorAll("#cale button");
const display = document.querySelector(".display");

const operators = ["+", "-", "x", "÷"];
let decimalAdded = false;

keys.forEach((key) => {
  key.addEventListener("click", function () {
    const btnVal = this.innerHTML;
    const inputVal = display.innerHTML;
    const lastChar = inputVal[inputVal.length - 1];

    if (btnVal === "C") {
      display.innerHTML = "";
      decimalAdded = false;
      return;
    }

    if (btnVal === "=") {
      if (inputVal === "") return;

      let equation = inputVal
        .replace(/x/g, "*")
        .replace(/÷/g, "/");

      const last = equation[equation.length - 1];

      if (operators.includes(last) || last === ".") {
        equation = equation.slice(0, -1);
      }

      try {
        display.innerHTML = eval(equation);
      } catch {
        display.innerHTML = "Error";
      }

      decimalAdded = false;
      return;
    }

    if (operators.includes(btnVal)) {

      if (inputVal !== "" && !operators.includes(lastChar)) {
        display.innerHTML += btnVal;
      } else if (btnVal === "-" && inputVal === "") {
        display.innerHTML += btnVal;
      } else if (operators.includes(lastChar)) {
        display.innerHTML =
          inputVal.slice(0, -1) + btnVal;
      }

      decimalAdded = false;
      return;
    }

    if (btnVal === ".") {
      if (!decimalAdded) {
        display.innerHTML += ".";
        decimalAdded = true;
      }
      return;
    }

    // فعلاً دکمه‌های % و +/- غیرفعال هستند
    if (btnVal === "%" || btnVal === "+/-") {
      return;
    }

    display.innerHTML += btnVal;
  });
});


// Dark Mode
const toggleSwitch = document.querySelector("#checkbox");

toggleSwitch.addEventListener("change", function () {

  if (this.checked) {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.setAttribute("data-theme", "light");
  }

});