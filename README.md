# Premium Interactive To-Do App

A modern, highly interactive, and visually stunning To-Do List application built with HTML, CSS, and Vanilla JavaScript. This project features a state-of-the-art glassmorphism design, smooth micro-animations, and dynamic data visualization.

## ✨ Features

- **Glassmorphism UI:** A sleek, semi-transparent frosted glass container against a deep dark background with animated, floating color orbs.
- **Task Management:** Add, edit, delete, and mark tasks as complete effortlessly.
- **Detailed Statistics:** A dedicated statistics card that displays Total, Completed, and Pending tasks alongside a dynamic, animated gradient progress bar.
- **Dynamic Empty States:** Beautiful, contextual empty state placeholders with icons that change depending on which filter you are viewing (e.g., "No pending tasks", "No completed tasks").
- **Local Storage Persistence:** All of your tasks and data are saved to your browser's `localStorage`, meaning you won't lose your data when you refresh the page.
- **Smart Filtering:** Quickly switch between viewing "All", "Pending", or "Completed" tasks.
- **Custom Components:** Features beautifully styled custom checkboxes and high-quality icons using FontAwesome.
- **Responsive Design:** Completely responsive and looks great on both desktop and mobile devices.

## 🚀 How to Run

Because this is a purely front-end application with no external build steps or dependencies, running it is incredibly simple:

1. **Directly in Browser:** 
   Simply double-click the `index.html` file to open it in your default web browser.
   
2. **Local Development Server (Recommended):**
   To experience the app exactly as it would be hosted, run it via a local development server. 
   - If you have Python installed, you can run: `python -m http.server 8080` in the project directory.
   - If you have Node.js installed, you can use: `npx serve .`
   - Or, simply use the "Live Server" extension in VS Code.

## 🛠️ Technologies Used

- **HTML5:** For the semantic structure of the application.
- **CSS3:** For the premium styling, custom animations (`@keyframes`), CSS variables, Flexbox layouts, and the glassmorphism aesthetic (`backdrop-filter`).
- **Vanilla JavaScript:** For DOM manipulation, event delegation, logic handling, and local storage integration.
- **Google Fonts:** Utilizing the `Outfit` font for clean, modern typography.
- **FontAwesome:** For crisp, scalable vector icons.

## 💡 Customization

You can easily tweak the look and feel of the app by modifying the CSS variables found at the top of `style.css`:

```css
:root {
    --primary: #8B5CF6; /* Vibrant Purple */
    --primary-hover: #7C3AED;
    --bg-color: #0f172a; /* Deep dark blue */
    /* ... and more */
}
```
