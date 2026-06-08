# Calculator

A simple, modern calculator built with HTML, CSS, and JavaScript. Runs as a standalone Windows desktop app using Electron.

## Features

- Basic operations: addition, subtraction, multiplication, division
- Percentage calculation
- Backspace and clear
- Keyboard support (0-9, +, -, *, /, Enter, Escape, Backspace, %)
- Calculation history with persistence
- Clean glassmorphism dark theme

## How It Works

### Web Version (no install)

1. Open `index.html` in any browser
2. Use buttons or keyboard to calculate

### Desktop App (Windows)

**Option 1: Run pre-built exe**

1. Go to `dist/Calculator-win32-x64/`
2. Run `Calculator.exe`
3. No installation needed — it's portable

**Option 2: Build from source**

1. Install [Node.js](https://nodejs.org/)
2. Clone this repo:
   ```
   git clone https://github.com/YOUR_USERNAME/calculator.git
   cd calculator
   ```
3. Install dependencies:
   ```
   npm install
   node node_modules/electron/install.js
   ```
4. Run the app:
   ```
   npx electron .
   ```
5. Build Windows exe:
   ```
   npx electron-packager . Calculator --platform=win32 --arch=x64 --overwrite --out=./dist
   ```

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| 0-9 | Input number |
| . | Decimal point |
| + - * / | Operators |
| Enter or = | Calculate result |
| Escape | Clear all |
| Backspace | Delete last digit |
| % | Percentage |

## History

Click the clock icon in the top-right to view calculation history. Click any entry to load it back into the calculator. History is saved locally and persists between sessions.
