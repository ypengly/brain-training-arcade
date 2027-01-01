# 🧠 Brain Training Arcade

<div align="center">

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-0A9EDC?style=for-the-badge&logo=vitest&logoColor=white)
![Modular](https://img.shields.io/badge/Architecture-Generator_Based-8B5CF6?style=for-the-badge)
![Extensible](https://img.shields.io/badge/Add_a_Game-One_File-22C55E?style=for-the-badge)
![Node 20](https://img.shields.io/badge/Node.js-20+-339933?style=for-the-badge&logo=node.js&logoColor=white)

**A brain training arcade.**

*Math · Logic · Memory — one question generator per game, plus a registry.*

[🚀 Run](#-run) • [🧩 Structure](#-structure) • [➕ Adding a Game](#-adding-a-game) • [🧪 Testing](#-testing)

</div>

---

## 📖 Overview

**Brain Training Arcade** is a **brain training arcade** — a set of daily mental exercises, each built from a **question generator**.

### Core Idea

> **Each game is a generator. The registry is the game.**
>
> **Every game is a `(level) => Q(question, answer, hint, why)` function** — **add a game by writing one file and registering it.**

### The Training Flow

```mermaid
flowchart LR
    Home["🏠 Home<br/>pick a game"] --> Round["🎮 Round<br/>question shown"]
    Round --> Answer["✍️ Answer<br/>correct or not"]
    Answer --> Feedback["💬 Feedback<br/>hint · why"]
    Feedback --> Score["📊 Score<br/>saved progress"]
    Score --> Home

    style Home fill:#61DAFB,color:#000
    style Round fill:#8B5CF6,color:#fff
    style Answer fill:#FF6B6B,color:#fff
    style Feedback fill:#FFB454,color:#000
    style Score fill:#22C55E,color:#fff
```

---

## 🚀 Run

**Needs Node.js 20 or newer.**

```bash
npm install
npm run dev      # play locally
npm test         # check question generators
npm run build    # production files in dist/
```

---

## 🧩 Structure

```
brain-training-arcade/
├── src/
│   ├── core/            random numbers · saved progress
│   ├── games/           one file per question generator
│   │                    plus the registry
│   ├── ui/              home screen and round screen
│   └── styles/
└── tests/
```

### System Overview

```mermaid
flowchart TB
    subgraph CORE["⚙️ Core"]
        Random["random numbers"]
        Save["saved progress"]
    end

    subgraph GAMES["🎮 Games"]
        Gen1["generator 1<br/><em>math</em>"]
        Gen2["generator 2<br/><em>logic</em>"]
        Gen3["generator 3<br/><em>memory</em>"]
        Registry["registry<br/><em>src/games/index.js</em><br/>time limits · metadata"]
    end

    subgraph UI["🖥️ UI"]
        Home["home screen"]
        Round["round screen"]
    end

    subgraph TESTS["🧪 Tests"]
        GenTests["question generator tests"]
    end

    CORE --> GAMES
    GAMES --> UI
    GAMES --> TESTS

    style CORE fill:#61DAFB,color:#000
    style GAMES fill:#8B5CF6,color:#fff
    style UI fill:#22C55E,color:#fff
    style TESTS fill:#FF6B6B,color:#fff
```

### Design Principles

<div align="center">

| Principle | Implementation |
|:---------:|---------------|
| **🧩 Generator-based** | **Every game is a `(level) => Q(question, answer, hint, why)` function** — **one file per generator** |
| **📋 Registry-driven** | **The registry in `src/games/index.js`** lists each game with **its time limits** — **the UI discovers games from the registry** |
| **🔢 Level-aware** | **Generators take a `level`** — **difficulty scales cleanly** |
| **📊 Progress is saved** | **Saved progress** lives in `src/core` |
| **🧪 Testable generators** | **Question generators are pure functions** — **testable in isolation** |
| **➕ One-file games** | **Adding a game means writing one generator and registering it** — **no UI changes needed** |

</div>

---

## ➕ Adding a Game

> **Write a generator, register it. Done.**

### 1. Write the generator

**Create a file under `src/games/`** — **the signature is:**

```js
(level) => Q(question, answer, hint, why)
```

| Field | Purpose |
|:-----:|---------|
| **`level`** | **The current difficulty level** — **generators should scale with it** |
| **`question`** | **What the player is asked** |
| **`answer`** | **The correct answer** |
| **`hint`** | **A nudge if the player is stuck** |
| **`why`** | **The explanation shown after answering** |

### 2. Register it

**Register it in `src/games/index.js` with its time limits.**

### 3. Done

> ✅ **The home screen and round screen pick it up automatically** — **no UI changes needed.**

---

## 🧪 Testing

```bash
npm test         # check question generators
```

> **The generator signature is pure** — **so each generator can be tested in isolation** — **no UI, no browser, no network.**

---

## 🗺️ Roadmap

### ✅ Current

- [x] React + TypeScript + Vite foundation
- [x] Vitest test suite for question generators
- [x] Node.js 20+ requirement
- [x] **Core** — random numbers and saved progress
- [x] **Games** — one file per question generator plus the registry
- [x] **UI** — home screen and round screen
- [x] **Generator-based architecture** — `(level) => Q(question, answer, hint, why)`
- [x] **Registry-driven** — the UI discovers games from the registry
- [x] **Time limits per game** — defined in the registry
- [x] **Level-aware generation** — generators receive the current level
- [x] **Hints and explanations** — every question carries a `hint` and a `why`
- [x] **Saved progress** — persistent across sessions
- [x] **Adding a game** — one generator file plus a registry entry
- [x] **Generator tests** — `npm test` checks the question generators

### 🔜 Future Ideas

- [ ] **Additional generators** beyond the current set
- [ ] **Additional difficulty tiers** beyond the current levels
- [ ] **Daily challenge** — with a fixed seed
- [ ] **Local leaderboards** — best score per game
- [ ] **Achievements** — milestone tracking
- [ ] **Timer feedback** — visual countdown per question
- [ ] **Sound effects** — synthesized with Web Audio
- [ ] **Localization** — bilingual UI
- [ ] **PWA support** — install and play offline
- [ ] **Accessibility options** — reduced motion, keyboard-only play

---

## 🤝 Contributing

Contributions are welcome. Please:

1. Fork the repository
2. **Keep the generator signature** — `(level) => Q(question, answer, hint, why)` — **do not change it**
3. **Register new games in `src/games/index.js`** with their time limits
4. **Keep generators pure** — no UI, no DOM, no side effects
5. **Test your generator** — add a test under `tests/`
6. **Keep the UI registry-driven** — the UI must not hard-code game lists
7. **Keep progress saving in `src/core`**
8. **Keep it runnable with `npm install` and `npm run dev`**
9. **Test in Chrome, Edge, and Firefox** before submitting
10. Submit a Pull Request

### Guidelines

- **Never hard-code a game list in the UI** — read from the registry
- **Never make a generator depend on the DOM**
- **Never skip the `hint` or `why`** — they are part of the contract
- **Never break the `level` argument** — generators must scale
- **Never present a stub as a feature**

---

## 📜 License

MIT — see [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgments

- **Every brain training app that ever made you want to get one more right** — this one's for you

---

<div align="center">

### 🧠 THINK. ANSWER. LEARN. REPEAT.

**A brain training arcade.**

**One generator per game. One registry. Add a game in one file.**

<br>

> ⚙️ **Generator-based architecture: `(level) => Q(question, answer, hint, why)`**

<br>

⭐ If Brain Training Arcade kept your mind sharp, consider giving it a star.

<br>

[⬆ Back to Top](#-brain-training-arcade)

</div>
