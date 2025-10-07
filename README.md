Basic Calculator

Files
- index.html — main UI
- styles.css — styling
- script.js — calculator logic, real-time evaluation, keyboard support

How to run
1. Open `index.html` in your browser (double-click or use Live Server extension).

Keyboard support
- Numbers: 0-9
- Decimal: .
- Add: +
- Subtract: -
- Multiply: *
- Divide: /
- Percent: %
- Clear: C
- Backspace: Backspace
- Evaluate: Enter or =

Notes
- The calculator evaluates expressions in real-time when the expression ends with a number or right parenthesis.
- The implementation sanitizes input before evaluating.
- Edge cases like divide-by-zero or invalid expressions show "ERR" on the display.
