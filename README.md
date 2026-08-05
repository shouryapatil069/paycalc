# Modern Calculator

A clean, responsive, and visually stunning calculator web application built with vanilla HTML5, CSS3, and JavaScript (ES6+). Designed with dark glassmorphism aesthetic, ambient glows, fluid micro-interactions, full keyboard input support, precision arithmetic, and robust error handling.

![Modern Calculator Preview](https://raw.githubusercontent.com/shouryapatil069/modern-calculator/main/index.html) *(Preview)*

---

## ✨ Features

- **Standard Arithmetic Operations**: Addition (`+`), Subtraction (`-`), Multiplication (`×`), and Division (`÷`).
- **Advanced Controls**: Standalone and relative Percentage calculations (`%`), Positive/Negative sign toggling (`±`).
- **Precision Floating Point Arithmetic**: Solves IEEE 754 floating point inaccuracies (e.g., `0.1 + 0.2 = 0.3`).
- **Error Handling**: Graceful protection against division by zero displaying `"Cannot divide by zero"`.
- **Decimal Management**: Enforces strict single-decimal entry per number operand.
- **Clear & Delete**: Clear All (`AC`) and Backspace (`⌫`) controls for digit editing.
- **Full Keyboard Support**: Seamless shortcut mapping with interactive visual keypress feedback.
- **Modern Glassmorphic UI**: Ambient radial gradient glows, dark glass chassis, backdrop blur, custom Outfit typography, and tactile hover/press micro-animations.
- **Fully Responsive**: Adapts seamlessly to desktop, tablet, and mobile viewports.

---

## 🛠️ Technologies Used

- **HTML5**: Semantic markup, structural hierarchy, and accessibility attributes (`aria-live`, `aria-label`).
- **CSS3**: Custom CSS Variables, Flexbox, Grid, Glassmorphism (`backdrop-filter`), keyframe micro-animations, radial gradients, and Media Queries.
- **JavaScript (ES6+)**: Custom Object-Oriented Calculator State Engine (no `eval()` used).

---

## 🎹 Keyboard Controls

| Key / Shortcut | Calculator Function |
| :--- | :--- |
| `0` – `9` | Input Digits |
| `.` or `,` | Decimal Point |
| `+` | Addition |
| `-` | Subtraction |
| `*` | Multiplication (`×`) |
| `/` | Division (`÷`) |
| `%` | Percentage |
| `Enter` or `=` | Compute Result |
| `Backspace` | Delete Last Digit (`⌫`) |
| `Escape` or `C` | Clear All (`AC`) |
| `N` | Toggle Positive / Negative (`±`) |

---

## 📁 Project Folder Structure

```text
modern-calculator/
├── index.html      # Main HTML structure & DOM layout
├── style.css       # Complete CSS design system & glassmorphism theme
├── script.js       # Custom calculator state logic & keyboard event handlers
├── README.md       # Project documentation
└── .gitignore      # Git exclusion rules
```

---

## 🚀 How to Run the Project Locally

No external dependencies, build tools, or node modules are required!

1. **Clone the repository**:
   ```bash
   git clone https://github.com/shouryapatil069/modern-calculator.git
   ```
2. **Navigate into the project directory**:
   ```bash
   cd modern-calculator
   ```
3. **Open `index.html` in your web browser**:
   - Double-click `index.html`, or
   - Use VS Code **Live Server** extension, or
   - Run a simple local HTTP server:
     ```bash
     npx serve .
     ```

---

## 🔮 Future Improvements

- [ ] Calculation History Log Panel with copy-to-clipboard functionality.
- [ ] Scientific Calculator mode (trigonometric functions, powers, square roots).
- [ ] Multiple theme switchers (Dark Neon, Light Glass, Cyberpunk).
- [ ] Sound feedback toggle for button clicks.

---

## 👤 Author

**Shourya Patil**  
- GitHub: [@shouryapatil069](https://github.com/shouryapatil069)
