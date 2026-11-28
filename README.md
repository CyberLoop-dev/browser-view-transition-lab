<div align="center">

![Animated header](https://capsule-render.vercel.app/api?type=waving&color=0:111827,100:0F766E&height=180&section=header&text=Browser%20View%20Transition%20Lab&fontSize=34&fontColor=FFFFFF&animation=fadeIn)

[![Typing SVG](https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&pause=900&color=5EEAD4&center=true&vCenter=true&width=720&lines=Explore+native+document+view+transitions+step+by+step.)](https://git.io/typing-svg)

[![License](https://img.shields.io/github/license/CyberLoop-dev/browser-view-transition-lab)](LICENSE)
[![Top language](https://img.shields.io/github/languages/top/CyberLoop-dev/browser-view-transition-lab)](https://github.com/CyberLoop-dev/browser-view-transition-lab)
[![Stars](https://img.shields.io/github/stars/CyberLoop-dev/browser-view-transition-lab?style=social)](https://github.com/CyberLoop-dev/browser-view-transition-lab/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/CyberLoop-dev/browser-view-transition-lab)](https://github.com/CyberLoop-dev/browser-view-transition-lab/commits/main)

<img src="public/assets/mark.svg" width="96" alt="View Transition Lab mark">

</div>

## 🧭 Overview

A local browser playground for the Document View Transitions API. Trigger a DOM update, observe the transition handle's lifecycle promises, and compare the native API with an immediate fallback.

## ✨ Features

- 🎬 Demonstrates document.startViewTransition() with a real DOM update callback.
- 🧭 Logs ready and finished lifecycle outcomes.
- ⏭️ Exposes skipTransition() while a transition handle is active.
- ♿ Includes a reduced-motion option and an unsupported-browser fallback.

## 🖥️ Demo

Run the local server and press the transition button. No hosted demo is included.

## ⚡ Quick Start

```bash
npm start
```

Open `http://127.0.0.1:4174` in a browser with View Transitions API support for the animated path.

## 🧰 Tech Stack

- **Node.js 18+** — dependency-free static server.
- **Browser JavaScript and CSS** — native View Transitions API and fallback behavior.
- **License** — MIT

## 🗂️ Folder Structure

```text
browser-view-transition-lab/
├── public/
│   ├── assets/mark.svg
│   ├── app.js
│   ├── index.html
│   └── styles.css
├── .gitignore
├── LICENSE
├── package.json
├── README.md
└── server.js
```

## 🛣️ Roadmap

- [ ] Add named view-transition elements.
- [ ] Add navigation transitions across multiple local pages.
- [ ] Add examples for nested and interrupted transitions.

## 🤝 Contributing

Issues and pull requests are welcome. Keep examples isolated and document browser support differences.

## 📄 License

Released under the [MIT License](LICENSE).

<div align="center">

![Animated footer](https://capsule-render.vercel.app/api?type=waving&color=0:0F766E,100:111827&height=110&section=footer&animation=fadeIn)

</div>
