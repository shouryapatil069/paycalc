/**
 * PayCalc Safe Expression Calculator Engine
 * NO eval() used. Uses tokenization and Shunting-Yard algorithm for evaluation.
 */

export interface CalculationResult {
  success: boolean;
  result: string;
  error?: string;
}

/**
 * Format raw number to display clean precision without IEEE 754 floating point glitches.
 */
export function formatResultNumber(val: number): string {
  if (isNaN(val)) return "Error";
  if (!isFinite(val)) return "Cannot divide by 0";
  
  // Fix precision issues like 0.1 + 0.2 = 0.30000000000000004
  const rounded = Number(Math.round(Number(val + "e+12")) + "e-12");
  
  // Format long decimals nicely
  const strVal = rounded.toString();
  if (strVal.includes(".")) {
    const [intPart, decPart] = strVal.split(".");
    if (decPart.length > 8) {
      return `${intPart}.${decPart.slice(0, 8)}`;
    }
  }
  return strVal;
}

/**
 * Clean user string expression by replacing visual symbols with standard arithmetic operators.
 */
export function sanitizeExpression(expr: string): string {
  return expr
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/\s+/g, '');
}

/**
 * Tokenize a sanitized expression string.
 */
function tokenize(expr: string): string[] {
  const tokens: string[] = [];
  let i = 0;

  while (i < expr.length) {
    const char = expr[i];

    // Numbers & Decimals
    if (/[0-9.]/.test(char)) {
      let numStr = '';
      while (i < expr.length && /[0-9.]/.test(expr[i])) {
        numStr += expr[i];
        i++;
      }
      tokens.push(numStr);
      continue;
    }

    // Unary minus (negative numbers)
    if (char === '-') {
      const prevToken = tokens[tokens.length - 1];
      const isUnary = !prevToken || ['+', '-', '*', '/', '%'].includes(prevToken);
      if (isUnary) {
        // Read the negative number
        i++;
        let numStr = '-';
        while (i < expr.length && /[0-9.]/.test(expr[i])) {
          numStr += expr[i];
          i++;
        }
        if (numStr === '-') {
          // It was just a minus sign at the end or bad syntax
          tokens.push('-');
        } else {
          tokens.push(numStr);
        }
        continue;
      }
    }

    // Operators
    if (['+', '-', '*', '/', '%'].includes(char)) {
      tokens.push(char);
      i++;
      continue;
    }

    // Unknown char skip
    i++;
  }

  return tokens;
}

/**
 * Safe expression evaluator using Shunting-Yard Algorithm & RPN calculation.
 */
export function evaluateExpression(rawExpression: string): CalculationResult {
  const expr = sanitizeExpression(rawExpression);

  if (!expr.trim()) {
    return { success: false, result: "0", error: "Empty expression" };
  }

  const tokens = tokenize(expr);

  if (tokens.length === 0) {
    return { success: false, result: "0", error: "Invalid expression" };
  }

  // Precedence map
  const precedence: Record<string, number> = {
    '+': 1,
    '-': 1,
    '*': 2,
    '/': 2,
    '%': 2,
  };

  const outputQueue: number[] = [];
  const operatorStack: string[] = [];

  const applyOperator = (op: string): boolean => {
    if (op === '%') {
      // Unary or binary percentage
      if (outputQueue.length === 0) return false;
      
      // If there's an operand before and after, treat as modulo or percentage calculation
      // Standard percentage behavior: X % Y -> (X * Y) / 100 or X % 100
      if (outputQueue.length >= 2 && operatorStack.length > 0) {
        const b = outputQueue.pop()!;
        const a = outputQueue.pop()!;
        outputQueue.push((a * b) / 100);
      } else {
        const val = outputQueue.pop()!;
        outputQueue.push(val / 100);
      }
      return true;
    }

    if (outputQueue.length < 2) return false;

    const b = outputQueue.pop()!;
    const a = outputQueue.pop()!;

    switch (op) {
      case '+':
        outputQueue.push(a + b);
        break;
      case '-':
        outputQueue.push(a - b);
        break;
      case '*':
        outputQueue.push(a * b);
        break;
      case '/':
        if (b === 0) {
          throw new Error("Cannot divide by 0");
        }
        outputQueue.push(a / b);
        break;
      default:
        return false;
    }
    return true;
  };

  try {
    for (const token of tokens) {
      if (!isNaN(Number(token))) {
        outputQueue.push(Number(token));
      } else if (['+', '-', '*', '/', '%'].includes(token)) {
        while (
          operatorStack.length > 0 &&
          (precedence[operatorStack[operatorStack.length - 1]] || 0) >= (precedence[token] || 0)
        ) {
          const topOp = operatorStack.pop()!;
          if (!applyOperator(topOp)) {
            return { success: false, result: "Syntax Error", error: "Malformed operator sequence" };
          }
        }
        operatorStack.push(token);
      }
    }

    while (operatorStack.length > 0) {
      const topOp = operatorStack.pop()!;
      if (!applyOperator(topOp)) {
        return { success: false, result: "Syntax Error", error: "Malformed operator sequence" };
      }
    }

    if (outputQueue.length !== 1) {
      return { success: false, result: "Syntax Error", error: "Incomplete expression" };
    }

    const finalValue = outputQueue[0];
    const formatted = formatResultNumber(finalValue);

    return {
      success: true,
      result: formatted,
    };
  } catch (err: any) {
    return {
      success: false,
      result: err.message || "Error",
      error: err.message,
    };
  }
}

/**
 * Toggle positive/negative on current input operand.
 */
export function toggleSign(currentExpr: string): string {
  if (!currentExpr || currentExpr === '0') return '0';

  // Find last operator position
  const tokens = currentExpr.split(/([+×÷−+\-*/])/);
  if (tokens.length === 0) return currentExpr;

  const lastToken = tokens[tokens.length - 1];
  if (!lastToken || lastToken === '0') return currentExpr;

  if (lastToken.startsWith('-')) {
    tokens[tokens.length - 1] = lastToken.substring(1);
  } else {
    tokens[tokens.length - 1] = '-' + lastToken;
  }

  return tokens.join('');
}
