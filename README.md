# 🔐 Password Generator

A modern, responsive web-based password generator built using HTML, CSS, and JavaScript. Generate random passwords with customizable lengths and character combinations through a simple and user-friendly interface.

## 🌐 Live Demo

**[Try Password Generator](https://athirahahmad.github.io/password-generator/)**

## ✨ Features

- **Random Password Generation** – Generate passwords instantly.
- **Customizable Length** – Choose password lengths between 8 and 64 characters.
- **Lowercase Letters** – Include a-z.
- **Uppercase Letters** – Include A-Z.
- **Numbers** – Include 0-9.
- **Special Characters** – Include symbols such as !@#$%^&*.
- **Repeating Characters** – Choose whether characters can repeat.
- **Include Spaces** – Option to include spaces in passwords.
- **Copy to Clipboard** – Copy generated passwords with one click.
- **Password Strength Indicator** – Displays estimated password strength.
- **Responsive Design** – Compatible with desktop and mobile devices.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive layout |
| JavaScript | Password generation and functionality |
| Web Crypto API | Cryptographically secure random number generation |

## 📸 Preview

Visit the live application to explore the interface and password generation features.

## 🚀 Getting Started

### Run Locally

1. Clone this repository:

   ```bash
   git clone https://github.com/athirahahmad/password-generator.git
   ```

2. Navigate to the project folder:

   ```bash
   cd password-generator
   ```

3. Open `index.html` in your web browser.

No additional installation or dependencies are required.

## 📁 Project Structure

```text
password-generator/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🔒 Security

This project uses the browser's Web Crypto API to generate cryptographically secure random values instead of the standard Math.random() function.

Passwords are generated directly in the browser without requiring a backend server.

## 📚 Learning Objectives

This project was developed to practise:

- HTML structure and web development.
- CSS styling and responsive design.
- JavaScript functions and event handling.
- Password generation algorithms.
- Browser-based cryptographic randomness.
- Basic password security concepts.

## 👩‍💻 Author

Created as a personal programming project to develop web development skills and explore fundamental cybersecurity concepts.
