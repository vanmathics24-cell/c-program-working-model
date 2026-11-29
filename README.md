# C Programming — Interactive B.Tech Learning Lab

An interactive visual learning lab built with **Next.js** for 1st-year **B.Tech** students to explore core **C Programming** concepts through visual memory diagrams, step-by-step code traces, and self-assessments.

**Developed by:** A. Vanmathi, AP/AIML

---

## Core Modules (7 Topics)

1. **If-Else & Conditionals** — Decision gates and `=` vs `==` bug trap
2. **Loops (`for`, `while`, `do-while`)** — Step-by-step iteration counter and console watch
3. **Arrays (1D Contiguous Memory)** — Byte-offset address math (`0x1000 + i * 4`) and bounds safety
4. **Functions & Call Stack** — Stack frame push/pop, Pass by Value vs. Pass by Reference
5. **Pointers (`&` and `*`)** — RAM address inspection, dereferencing, and wild pointer trap
6. **Structures (`struct`)** — Mixed-type record blueprint with dot (`.`) and arrow (`->`) operators
7. **File Handling (`FILE *fp`)** — `"w"`, `"a"`, and `"r"` stream modes, `EOF`, and `fclose(fp)`

## Routes

- `/` — Overview, Live C Execution Preview, Step-by-Step Stack Trace, Curriculum Map, and B.Tech Exam Rules
- `/learn` — Interactive C Studio with visual diagrams, line-by-line code traces, and 3-question Quick Checks per module
- `/assessment` — 15-question Final Assessment with **Guided Mode** (instant feedback) and **Timed Exam Mode (10:00)**

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

For a production build:

```bash
npm run build
npm start
```
