// Отримуємо елементи
const display = document.getElementById('result');
const buttons = document.querySelectorAll('button');

let currentInput = '';       // поточне число, яке вводимо
let previousInput = '';      // попереднє число
let operator = null;         // активний оператор
let shouldReset = false;     // прапорець, щоб очищати екран перед новим вводом

// Основна логіка
buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.getAttribute('data-value');

    if (!isNaN(value) || value === '.') {
      handleNumber(value);
    } else if (['+', '-', '*', '/'].includes(value)) {
      handleOperator(value);
    } else if (value === '=') {
      handleEquals();
    } else if (value === 'C') {
      clearAll();
    }

    updateDisplay();
  });
});

// --- ФУНКЦІЇ --- //

// Відображення
function updateDisplay() {
  display.value = currentInput || '0';
}

// Натискання чисел
function handleNumber(num) {
  if (shouldReset) {
    currentInput = '';
    shouldReset = false;
  }
  if (num === '.' && currentInput.includes('.')) return;
  currentInput += num;
}

// Натискання операторів
function handleOperator(op) {
  if (operator && !shouldReset) {
    handleEquals();
  }
  operator = op;
  previousInput = currentInput;
  shouldReset = true;
}

// Рівність (=)
function handleEquals() {
  if (!operator || !previousInput || shouldReset) return;

  const prev = parseFloat(previousInput);
  const current = parseFloat(currentInput);
  let result;

  switch (operator) {
    case '+':
      result = prev + current;
      break;
    case '-':
      result = prev - current;
      break;
    case '*':
      result = prev * current;
      break;
    case '/':
      result = current === 0 ? 'Error' : prev / current;
      break;
  }

  currentInput = result.toString();
  operator = null;
  previousInput = '';
  shouldReset = true;
}

// Очищення
function clearAll() {
  currentInput = '';
  previousInput = '';
  operator = null;
  shouldReset = false;
  updateDisplay();
}

// Початкове оновлення дисплея
updateDisplay();
