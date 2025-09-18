const display = document.querySelector(".display");
display.textContent = "";
const allBtn = document.querySelectorAll(".row-btn button");
// MY Methods

allBtn.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    switch (e.target.textContent) {
      case "C": {
        clear();
        break;
      }
      case "DEL": {
        clearLastOne();
        break;
      }
      case "=": {
        if (
          display.textContent[display.textContent.length - 1] == "+" ||
          display.textContent[display.textContent.length - 1] == "-" ||
          display.textContent[display.textContent.length - 1] == "*" ||
          display.textContent[display.textContent.length - 1] == "/" ||
          display.textContent[display.textContent.length - 1] == "r" ||
          display.textContent[display.textContent.length - 1] == "e"
        ) {
          display.textContent = "Wrong Value";
        } else calculateResult();

        break;
      }
      default: {
        if (
          display.textContent == "Erorr" ||
          display.textContent == "Wrong Value"
        ) {
          display.textContent = "";
          addValueToDisplay(e.target.textContent);
        } else if (display.textContent.length < 13) {
          addValueToDisplay(e.target.textContent);
        }
      }
    }
  });
});

function clear() {
  display.textContent = "";
}
function clearLastOne() {
  if (
    display.textContent != "" &&
    display.textContent != "Erorr" &&
    display.textContent != "Wrong Value"
  ) {
    let a = display.textContent.slice(0, -1);
    display.textContent = a;
  } else display.textContent = "Erorr";
}

function calculateResult() {
  let sum = display.textContent;
  let a = eval(sum);
  a = parseFloat(a.toFixed(3));
  display.textContent = a;
}
function addValueToDisplay(value) {
  display.textContent += value;
}
