/**
 * Modern Calculator - Core Logic & Event Engine
 * Author: Shourya Patil
 */

class Calculator {
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;
        this.clear();
    }

    /**
     * Resets the calculator to its initial state.
     */
    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.resetNextInput = false;
        this.isErrorState = false;
        this.updateDisplay();
    }

    /**
     * Removes the last character from the current operand.
     */
    deleteDigit() {
        if (this.isErrorState) {
            this.clear();
            return;
        }

        if (this.resetNextInput) {
            this.currentOperand = '0';
            this.resetNextInput = false;
            this.updateDisplay();
            return;
        }

        if (this.currentOperand === '0' || this.currentOperand === '') return;

        if (this.currentOperand.length === 1 || (this.currentOperand.length === 2 && this.currentOperand.startsWith('-'))) {
            this.currentOperand = '0';
        } else {
            this.currentOperand = this.currentOperand.toString().slice(0, -1);
        }
        this.updateDisplay();
    }

    /**
     * Appends a digit or decimal point to the current operand.
     * @param {string} number 
     */
    appendNumber(number) {
        if (this.isErrorState) {
            this.clear();
        }

        if (this.resetNextInput) {
            this.currentOperand = number === '.' ? '0.' : number;
            this.resetNextInput = false;
            this.updateDisplay();
            return;
        }

        // Prevent multiple decimal points in a single operand
        if (number === '.' && this.currentOperand.includes('.')) {
            return;
        }

        // Replace initial 0 with number unless it's a decimal
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number;
        } else {
            // Cap maximum input digits to fit layout gracefully
            if (this.currentOperand.replace('.', '').length >= 15) return;
            this.currentOperand += number;
        }
        this.updateDisplay();
    }

    /**
     * Toggles positive / negative sign of current number.
     */
    toggleSign() {
        if (this.isErrorState || this.currentOperand === '0') return;

        if (this.currentOperand.startsWith('-')) {
            this.currentOperand = this.currentOperand.slice(1);
        } else {
            this.currentOperand = '-' + this.currentOperand;
        }
        this.updateDisplay();
    }

    /**
     * Performs percentage operation.
     */
    percentage() {
        if (this.isErrorState || this.currentOperand === '') return;

        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;

        // If there's an active previous operand and operation, calculate percentage relative to previous
        if (this.previousOperand !== '' && this.operation) {
            const prev = parseFloat(this.previousOperand);
            if (!isNaN(prev)) {
                if (this.operation === '+' || this.operation === '-') {
                    this.currentOperand = this.formatPrecision((prev * current) / 100).toString();
                } else {
                    this.currentOperand = this.formatPrecision(current / 100).toString();
                }
                this.updateDisplay();
                return;
            }
        }

        // Standalone percentage calculation
        this.currentOperand = this.formatPrecision(current / 100).toString();
        this.updateDisplay();
    }

    /**
     * Selects an operation (+, -, ×, ÷).
     * @param {string} operation 
     */
    chooseOperation(operation) {
        if (this.isErrorState) {
            this.clear();
            return;
        }

        if (this.currentOperand === '' && this.previousOperand === '') return;

        // Allow changing operation if operation is clicked multiple times before entering second number
        if (this.currentOperand === '' && this.previousOperand !== '') {
            this.operation = operation;
            this.updateDisplay();
            return;
        }

        if (this.previousOperand !== '') {
            this.compute();
            if (this.isErrorState) return;
        }

        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
        this.resetNextInput = false;
        this.updateDisplay();
    }

    /**
     * Computes the mathematical operation without eval().
     */
    compute() {
        if (this.isErrorState) return;

        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);

        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '×':
            case '*':
                computation = prev * current;
                break;
            case '÷':
            case '/':
                if (current === 0) {
                    this.setError('Cannot divide by zero');
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }

        this.currentOperand = this.formatPrecision(computation).toString();
        this.operation = undefined;
        this.previousOperand = '';
        this.resetNextInput = true;
        this.updateDisplay();
    }

    /**
     * Formats floating point values to avoid precision glitches like 0.1 + 0.2 = 0.30000000000000004
     * @param {number} num 
     * @returns {number}
     */
    formatPrecision(num) {
        if (!isFinite(num)) {
            this.setError('Numerical Error');
            return 0;
        }
        // Round to 12 decimal places to eliminate IEEE 754 precision artifacts
        return Math.round(num * 1e12) / 1e12;
    }

    /**
     * Sets error message state.
     * @param {string} message 
     */
    setError(message) {
        this.currentOperand = message;
        this.previousOperand = '';
        this.operation = undefined;
        this.isErrorState = true;
        this.updateDisplay();
    }

    /**
     * Formats numbers for screen rendering with commas.
     * @param {string} number 
     * @returns {string}
     */
    getDisplayNumber(number) {
        if (this.isErrorState) return number;
        if (number === '') return '';

        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        
        let integerDisplay;
        if (isNaN(integerDigits)) {
            integerDisplay = stringNumber.startsWith('-') ? '-' : '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
        }

        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    /**
     * Updates HTML DOM elements with current calculator state.
     */
    updateDisplay() {
        if (this.isErrorState) {
            this.currentOperandElement.innerText = this.currentOperand;
            this.currentOperandElement.classList.add('error-state');
            this.previousOperandElement.innerText = '';
        } else {
            this.currentOperandElement.classList.remove('error-state');
            this.currentOperandElement.innerText = this.getDisplayNumber(this.currentOperand) || '0';

            if (this.operation != null) {
                this.previousOperandElement.innerText = `${this.getDisplayNumber(this.previousOperand)} ${this.operation}`;
            } else {
                this.previousOperandElement.innerText = '';
            }
        }

        // Highlight active operator button if operator is active
        if (typeof document !== 'undefined') {
            document.querySelectorAll('.btn-op').forEach(btn => {
                if (this.operation && (btn.dataset.operator === this.operation || (btn.dataset.operator === '×' && this.operation === '*') || (btn.dataset.operator === '÷' && this.operation === '/'))) {
                    btn.classList.add('active-op');
                } else {
                    btn.classList.remove('active-op');
                }
            });
        }
    }
}

// Initialization & Event Binding when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const previousOperandElement = document.getElementById('previous-operand');
    const currentOperandElement = document.getElementById('current-operand');

    const calculator = new Calculator(previousOperandElement, currentOperandElement);

    // Event Listener: Mouse & Touch Click on Keypad
    document.querySelector('.keypad').addEventListener('click', (e) => {
        const target = e.target.closest('button');
        if (!target) return;

        if (target.dataset.number !== undefined) {
            calculator.appendNumber(target.dataset.number);
        } else if (target.dataset.operator !== undefined) {
            calculator.chooseOperation(target.dataset.operator);
        } else if (target.dataset.action !== undefined) {
            const action = target.dataset.action;
            switch (action) {
                case 'clear':
                    calculator.clear();
                    break;
                case 'delete':
                    calculator.deleteDigit();
                    break;
                case 'decimal':
                    calculator.appendNumber('.');
                    break;
                case 'toggle-sign':
                    calculator.toggleSign();
                    break;
                case 'percent':
                    calculator.percentage();
                    break;
                case 'equals':
                    calculator.compute();
                    break;
            }
        }
    });

    // Event Listener: Physical Keyboard Support
    document.addEventListener('keydown', (e) => {
        // Prevent default scrolling behavior for Space, Enter, Arrow keys if needed
        if (['/', '*', '+', '-', '=', 'Enter'].includes(e.key)) {
            e.preventDefault();
        }

        let buttonToAnimate = null;

        // Number keys (0-9)
        if (e.key >= '0' && e.key <= '9') {
            calculator.appendNumber(e.key);
            buttonToAnimate = document.querySelector(`.btn-num[data-number="${e.key}"]`);
        }
        // Decimal point
        else if (e.key === '.' || e.key === ',') {
            calculator.appendNumber('.');
            buttonToAnimate = document.querySelector(`.btn[data-action="decimal"]`);
        }
        // Operators (+, -, *, /)
        else if (e.key === '+') {
            calculator.chooseOperation('+');
            buttonToAnimate = document.querySelector(`.btn-op[data-operator="+"]`);
        } else if (e.key === '-') {
            calculator.chooseOperation('-');
            buttonToAnimate = document.querySelector(`.btn-op[data-operator="-"]`);
        } else if (e.key === '*') {
            calculator.chooseOperation('×');
            buttonToAnimate = document.querySelector(`.btn-op[data-operator="×"]`);
        } else if (e.key === '/') {
            calculator.chooseOperation('÷');
            buttonToAnimate = document.querySelector(`.btn-op[data-operator="÷"]`);
        }
        // Percentage (%)
        else if (e.key === '%') {
            calculator.percentage();
            buttonToAnimate = document.querySelector(`.btn[data-action="percent"]`);
        }
        // Equals (Enter or =)
        else if (e.key === 'Enter' || e.key === '=') {
            calculator.compute();
            buttonToAnimate = document.querySelector(`.btn-equals`);
        }
        // Backspace / Delete
        else if (e.key === 'Backspace') {
            calculator.deleteDigit();
            buttonToAnimate = document.querySelector(`.btn[data-action="delete"]`);
        }
        // Clear (Escape, 'c' or 'C')
        else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
            calculator.clear();
            buttonToAnimate = document.querySelector(`.btn[data-action="clear"]`);
        }
        // Toggle Sign ('n' or 'N')
        else if (e.key === 'n' || e.key === 'N') {
            calculator.toggleSign();
            buttonToAnimate = document.querySelector(`.btn[data-action="toggle-sign"]`);
        }

        // Trigger visual feedback animation for pressed key
        if (buttonToAnimate) {
            buttonToAnimate.classList.add('active-key');
            setTimeout(() => {
                buttonToAnimate.classList.remove('active-key');
            }, 150);
        }
    });
});
