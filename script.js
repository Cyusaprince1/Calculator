const currentDisplay = document.getElementById('current');
const previousDisplay = document.getElementById('previous');
const buttons = document.querySelectorAll('.btn');
const historyToggle = document.getElementById('historyToggle');
const historyPanel = document.getElementById('historyPanel');
const historyOverlay = document.getElementById('historyOverlay');
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistory');

let currentValue = '0';
let previousValue = '';
let operator = null;
let shouldReset = false;
let lastExpression = '';

let history = JSON.parse(localStorage.getItem('calcHistory') || '[]');

function saveHistory() {
  localStorage.setItem('calcHistory', JSON.stringify(history));
}

function renderHistory() {
  if (history.length === 0) {
    historyList.innerHTML = '<div class="history-empty">No calculations yet</div>';
    return;
  }
  historyList.innerHTML = history.map((item, i) => `
    <div class="history-item" data-index="${i}">
      <div class="history-expression">${item.expression}</div>
      <div class="history-result">= ${item.result}</div>
    </div>
  `).join('');

  historyList.querySelectorAll('.history-item').forEach(el => {
    el.addEventListener('click', () => {
      const idx = parseInt(el.dataset.index);
      currentValue = history[idx].result;
      shouldReset = true;
      updateDisplay();
      closeHistory();
    });
  });
}

function addToHistory(expression, result) {
  history.unshift({ expression, result });
  if (history.length > 50) history.pop();
  saveHistory();
  renderHistory();
}

function openHistory() {
  historyPanel.classList.add('open');
  historyOverlay.classList.add('open');
}

function closeHistory() {
  historyPanel.classList.remove('open');
  historyOverlay.classList.remove('open');
}

historyToggle.addEventListener('click', openHistory);
historyOverlay.addEventListener('click', closeHistory);
clearHistoryBtn.addEventListener('click', () => {
  history = [];
  saveHistory();
  renderHistory();
});

function updateDisplay() {
  currentDisplay.textContent = currentValue;
  previousDisplay.textContent = previousValue
    ? `${previousValue} ${operator || ''}`
    : '';
  currentDisplay.classList.toggle('shrink', currentValue.length > 10);
}

function inputNumber(num) {
  if (shouldReset) {
    currentValue = num;
    shouldReset = false;
  } else if (currentValue === '0') {
    currentValue = num;
  } else if (currentValue.length < 15) {
    currentValue += num;
  }
}

function inputDecimal() {
  if (shouldReset) {
    currentValue = '0.';
    shouldReset = false;
    return;
  }
  if (!currentValue.includes('.')) {
    currentValue += '.';
  }
}

function calculate(a, b, op) {
  const x = parseFloat(a);
  const y = parseFloat(b);
  switch (op) {
    case '+':  return x + y;
    case '−':  return x - y;
    case '×':  return x * y;
    case '÷':
      if (y === 0) return 'Error';
      return x / y;
    default: return y;
  }
}

function handleOperator(op) {
  if (operator && !shouldReset) {
    const result = calculate(previousValue, currentValue, operator);
    const expression = `${previousValue} ${operator} ${currentValue}`;
    currentValue = result === 'Error' ? 'Error' : String(parseFloat(result.toFixed(10)));
    if (currentValue === 'Error') {
      addToHistory(expression, 'Error');
      previousValue = '';
      operator = null;
      shouldReset = true;
      updateDisplay();
      return;
    }
  }
  previousValue = currentValue;
  operator = op;
  shouldReset = true;
  updateDisplay();
}

function handleEquals() {
  if (!operator) return;
  const expression = `${previousValue} ${operator} ${currentValue}`;
  const result = calculate(previousValue, currentValue, operator);
  const formatted = result === 'Error' ? 'Error' : String(parseFloat(result.toFixed(10)));
  addToHistory(expression, formatted);
  currentValue = formatted;
  previousValue = '';
  operator = null;
  shouldReset = true;
  updateDisplay();
}

function handleClear() {
  currentValue = '0';
  previousValue = '';
  operator = null;
  shouldReset = false;
  updateDisplay();
}

function handleBackspace() {
  if (shouldReset || currentValue === 'Error') {
    handleClear();
    return;
  }
  currentValue = currentValue.length > 1 ? currentValue.slice(0, -1) : '0';
  updateDisplay();
}

function handlePercent() {
  if (currentValue === 'Error') return;
  currentValue = String(parseFloat(currentValue) / 100);
  currentValue = String(parseFloat(parseFloat(currentValue).toFixed(10)));
  updateDisplay();
}

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const action = btn.dataset.action;
    const value = btn.dataset.value;

    switch (action) {
      case 'number':    inputNumber(value); break;
      case 'decimal':   inputDecimal(); break;
      case 'operator':  handleOperator(value); break;
      case 'equals':    handleEquals(); break;
      case 'clear':     handleClear(); break;
      case 'backspace': handleBackspace(); break;
      case 'percent':   handlePercent(); break;
    }
    updateDisplay();
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') {
    inputNumber(e.key);
  } else if (e.key === '.') {
    inputDecimal();
  } else if (e.key === '+') {
    handleOperator('+');
  } else if (e.key === '-') {
    handleOperator('−');
  } else if (e.key === '*') {
    handleOperator('×');
  } else if (e.key === '/') {
    e.preventDefault();
    handleOperator('÷');
  } else if (e.key === 'Enter' || e.key === '=') {
    handleEquals();
  } else if (e.key === 'Escape') {
    handleClear();
  } else if (e.key === 'Backspace') {
    handleBackspace();
  } else if (e.key === '%') {
    handlePercent();
  }
  updateDisplay();
});

renderHistory();
updateDisplay();
