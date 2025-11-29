# Contributing to Morodok

Thank you for your interest in contributing to Morodok! We welcome contributions from the community to help improve this freelance services marketplace.

## 🛠 Development Philosophy

Morodok is built with a specific architectural goal: **Simplicity and Performance**.

- **No Build Steps:** We do not use Webpack, Vite, or Babel. The code you write runs directly in the browser.
- **Vanilla JavaScript:** We avoid frameworks like React or Vue to keep the learning curve low and performance high.
- **Tailwind via CDN:** For development speed, we use Tailwind CSS via CDN.

## 🚀 Getting Started

1.  **Fork the Repository**
    Click the "Fork" button at the top right of the repository page.

2.  **Clone Your Fork**

    ```bash
    git clone https://github.com/YOUR_USERNAME/morodok.git
    cd morodok
    ```

3.  **Create a Branch**
    Create a new branch for your feature or bugfix.
    ```bash
    git checkout -b feature/amazing-feature
    # or
    git checkout -b fix/critical-bug
    ```

## 💻 Coding Standards

### HTML

- Use semantic HTML5 tags (`<header>`, `<main>`, `<article>`, `<footer>`).
- Ensure all `<img>` tags have `alt` attributes.

### CSS (Tailwind)

- Use utility classes for styling.
- Avoid writing custom CSS in `css/style.css` unless absolutely necessary (e.g., complex animations).

### JavaScript

- Use modern ES6+ syntax (`const`, `let`, arrow functions, async/await).
- **Do not use jQuery.** Use native DOM methods (`querySelector`, `addEventListener`).
- **Component Pattern:** If creating a reusable UI element, follow the pattern in `js/components/header.js` (injecting HTML strings).

## 🔄 Pull Request Process

1.  Ensure your code works locally by opening `index.html` in a browser.
2.  Commit your changes with clear, descriptive messages.
    - Good: `feat: add client dashboard search functionality`
    - Bad: `update code`
3.  Push to your fork and submit a Pull Request to the `main` branch.
4.  Describe your changes in the PR description and link to any relevant issues.

## 🐛 Reporting Bugs

If you find a bug, please open an issue including:

- Steps to reproduce.
- Expected behavior.
- Actual behavior.
- Screenshots (if applicable).

Thank you for helping make Morodok better!
