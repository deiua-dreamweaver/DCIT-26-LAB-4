const displayElement = document.getElementById('display');
let currentText = '0';

function updateDisplay() {
    displayElement.innerText = currentText;
}

function appendNumber(num) {
    if (currentText === '0') {
        currentText = num;
    } else {
        currentText += num;
    }
    updateDisplay();
}

function appendOperator(op) {
    const lastChar = currentText.slice(-1);
    if (['+', '-', '*', '/', '%'].includes(lastChar)) return;
    
    currentText += op;
    updateDisplay();
}

function clearDisplay() {
    currentText = '0';
    updateDisplay();
}

function deleteLast() {
    if (currentText.length > 1) {
        currentText = currentText.slice(0, -1);
    } else {
        currentText = '0';
    }
    updateDisplay();
}

function calculate() {
    try {
        currentText = Number(eval(currentText).toFixed(8)).toString();
    } catch (error) {
        currentText = "Error";
    }
    updateDisplay();
}