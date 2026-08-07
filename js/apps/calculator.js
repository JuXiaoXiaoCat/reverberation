/* ========================================
   js/apps/calculator.js - 计算器应用
   ======================================== */

const CalculatorApp = {
  display: '0',
  previousValue: null,
  operator: null,
  waitingForOperand: false,
  secretUnlocked: false,

  render(container, params) {
    this.display = '0';
    this.previousValue = null;
    this.operator = null;
    this.waitingForOperand = false;

    container.innerHTML = `
      <div class="calculator-app">
        <div class="calc-display" id="calcDisplay">0</div>
        <div class="calc-buttons">
          <button class="calc-btn" onclick="CalculatorApp.inputDigit('7')">7</button>
          <button class="calc-btn" onclick="CalculatorApp.inputDigit('8')">8</button>
          <button class="calc-btn" onclick="CalculatorApp.inputDigit('9')">9</button>
          <button class="calc-btn operator" onclick="CalculatorApp.inputOperator('/')">÷</button>

          <button class="calc-btn" onclick="CalculatorApp.inputDigit('4')">4</button>
          <button class="calc-btn" onclick="CalculatorApp.inputDigit('5')">5</button>
          <button class="calc-btn" onclick="CalculatorApp.inputDigit('6')">6</button>
          <button class="calc-btn operator" onclick="CalculatorApp.inputOperator('*')">×</button>

          <button class="calc-btn" onclick="CalculatorApp.inputDigit('1')">1</button>
          <button class="calc-btn" onclick="CalculatorApp.inputDigit('2')">2</button>
          <button class="calc-btn" onclick="CalculatorApp.inputDigit('3')">3</button>
          <button class="calc-btn operator" onclick="CalculatorApp.inputOperator('-')">−</button>

          <button class="calc-btn" onclick="CalculatorApp.inputDigit('0')">0</button>
          <button class="calc-btn" onclick="CalculatorApp.inputDecimal()">.</button>
          <button class="calc-btn" onclick="CalculatorApp.clear()">C</button>
          <button class="calc-btn operator" onclick="CalculatorApp.inputOperator('+')">+</button>

          <button class="calc-btn" onclick="CalculatorApp.backspace()" style="grid-column:span 2;">⌫</button>
          <button class="calc-btn equals" onclick="CalculatorApp.calculate()" style="grid-column:span 2;">=</button>
        </div>
        <div class="calc-secret">v2.0.1.4</div>
      </div>
    `;
  },

  inputDigit(digit) {
    if (this.waitingForOperand) {
      this.display = digit;
      this.waitingForOperand = false;
    } else {
      this.display = this.display === '0' ? digit : this.display + digit;
    }
    this.updateDisplay();
  },

  inputDecimal() {
    if (this.waitingForOperand) {
      this.display = '0.';
      this.waitingForOperand = false;
    } else if (this.display.indexOf('.') === -1) {
      this.display += '.';
    }
    this.updateDisplay();
  },

  inputOperator(op) {
    const value = parseFloat(this.display);
    if (this.previousValue !== null && this.operator && !this.waitingForOperand) {
      this.calculate();
    } else {
      this.previousValue = value;
    }
    this.operator = op;
    this.waitingForOperand = true;
  },

  calculate() {
    if (this.previousValue === null || this.operator === null) return;

    const current = parseFloat(this.display);
    let result = 0;

    switch(this.operator) {
      case '+': result = this.previousValue + current; break;
      case '-': result = this.previousValue - current; break;
      case '*': result = this.previousValue * current; break;
      case '/':
        if (current === 0) {
          this.display = 'Error';
          this.updateDisplay();
          this.clear();
          return;
        }
        result = this.previousValue / current;
        break;
    }

    // 彩蛋：如果结果是499，显示特殊信息
    if (Math.round(result) === 499 && !this.secretUnlocked) {
      this.secretUnlocked = true;
      this.display = String(result);
      this.updateDisplay();
      setTimeout(() => {
        App.showNotification("计算器显示：499\n这个数字好像在哪里见过...");
      }, 500);
    } else {
      this.display = String(result);
      this.updateDisplay();
    }

    this.previousValue = null;
    this.operator = null;
    this.waitingForOperand = true;
  },

  clear() {
    this.display = '0';
    this.previousValue = null;
    this.operator = null;
    this.waitingForOperand = false;
    this.updateDisplay();
  },

  backspace() {
    if (this.display.length > 1) {
      this.display = this.display.slice(0, -1);
    } else {
      this.display = '0';
    }
    this.updateDisplay();
  },

  updateDisplay() {
    const el = document.getElementById('calcDisplay');
    if (el) el.textContent = this.display;
  },
};
