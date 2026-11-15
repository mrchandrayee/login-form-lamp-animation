# Login Form Lamp Animation — Runnable Project

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/login-form-lamp-animation/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Recreated from the supplied 19.3-second screen recording.

## Video content
- Title: **Login form lamp Animation**
- Black stage framed by an orange border
- A hanging ceiling lamp centered above the login card
- Yellow bulb glow and triangular spotlight beam
- Dark translucent login panel with yellow **Welcome** heading
- Underlined Username and Password fields
- Yellow **Sign In** button
- The lamp is shown illuminated and later switched off; the form dims when the light is off

## CSS visibly transcribed from the screen

```css
.input-box {
  position: relative;
  margin-bottom: 35px;
  text-align: left;
}

.input-box input {
  width: 100%;
  padding: 10px 0;
  font-size: 16px;
  color: #fff;
  background: transparent;
  border: none;
  border-bottom: 2px solid #444;
  outline: none;
  transition: border-color 0.5s ease;
}
```

The title, form labels, lamp and sign-in button are also legible in the preview. The editor only shows the `.input-box` rules clearly; other CSS and the original JavaScript are not fully visible in this recording.

## Included functionality
- Click the lamp shade to toggle the light
- Pull the hanging cord to toggle the light
- Spotlight and bulb glow fade in/out
- Login card dims when the lamp is off
- Floating labels for username and password
- Basic front-end form validation and demo submission message
- Responsive layout

## Run
Extract the ZIP and open `index.html` in Chrome or another modern browser. No dependencies or build step are required.

## Files
- `index.html` — login form and lamp markup
- `style.css` — lamp, spotlight, form and visible input styling
- `script.js` — light toggle, floating labels and demo form handling
- `README.md` — source extraction notes and run instructions

## Source fidelity
The visible `.input-box` and `.input-box input` declarations are transcribed from the video. The rest of the source is not readable in the screen recording, so the lamp artwork, page layout, spotlight effect and interaction logic have been reconstructed to match the preview. This is a runnable recreation, not byte-for-byte recovery of the original project. The sign-in is only a front-end demo and does not authenticate users.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
