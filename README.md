# Learning Node.js with `learnyounode`

A beginner-friendly Node.js learning project using the **learnyounode** workshopper — an interactive, self-paced course that teaches Node.js fundamentals through hands-on exercises run directly in your terminal.

---

## 📋 Prerequisites

Before getting started, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- [npm](https://www.npmjs.com/) (comes bundled with Node.js)

To verify your installations, run:

```bash
node --version
npm --version
```

---

## 🚀 Getting Started

### 1. Install `learnyounode`

Install the workshopper globally using npm:

```bash
npm install -g learnyounode
```

### 2. Launch the Course

Start the interactive menu:

```bash
learnyounode
```

Use the **arrow keys** to navigate exercises and press **Enter** to select one.

---

## 📚 Course Exercises

The course covers the following topics in order:

| #  | Exercise              | Key Concept                          |
|----|-----------------------|--------------------------------------|
| 1  | Hello World           | Running a basic Node.js script       |
| 2  | Baby Steps            | Command-line arguments (`process.argv`) |
| 3  | My First I/O          | Synchronous file reading             |
| 4  | My First Async I/O    | Asynchronous file reading            |
| 5  | Filtered LS           | Filtering files in a directory       |
| 6  | Make It Modular       | Creating and exporting modules       |
| 7  | HTTP Client           | Making HTTP GET requests             |
| 8  | HTTP Collect          | Collecting streamed HTTP data        |
| 9  | Juggling Async        | Handling multiple async operations   |
| 10 | Time Server           | Building a TCP server                |
| 11 | HTTP File Server      | Serving files over HTTP              |
| 12 | HTTP Uppercaserer     | HTTP request piping & streams        |
| 13 | HTTP JSON API Server  | Building a simple JSON API           |

---

## 🛠️ How to Solve an Exercise

### Step 1 — Read the Problem

Select an exercise from the menu. Read the instructions carefully in your terminal.

### Step 2 — Create Your Solution File

Create a `.js` file for your solution, for example:

```bash
touch hello-world.js
```

### Step 3 — Write Your Solution

Open the file in your editor and write your Node.js code.

**Example — Hello World (`hello-world.js`):**

```js
console.log('HELLO WORLD')
```

### Step 4 — Verify Your Solution

Run the workshopper's built-in test to check your answer:

```bash
learnyounode verify hello-world.js
```

If your solution is correct, you'll see a **"You Have Passed The Challenge"** message. 🎉

### Step 5 — (Optional) Run Your Solution Directly

You can also run your file normally with Node.js:

```bash
node hello-world.js
```

---

## 📁 Recommended Project Structure

Organize your solutions like this:

```
learning-node/
├── README.md
├── 01-hello-world.js
├── 02-baby-steps.js
├── 03-my-first-io.js
├── 04-my-first-async-io.js
├── 05-filtered-ls.js
├── 06-make-it-modular.js
│   └── my-module.js          ← module file for exercise 6
├── 07-http-client.js
├── 08-http-collect.js
├── 09-juggling-async.js
├── 10-time-server.js
├── 11-http-file-server.js
├── 12-http-uppercaserer.js
└── 13-http-json-api-server.js
```

---

## 💡 Tips & Tricks

- **Stuck?** Use `learnyounode help` or re-read the exercise hint with `learnyounode print`.
- **See all exercises:** Run `learnyounode list` to see every challenge and which ones you've completed.
- **Revisit an exercise:** You can go back and re-verify any solution at any time.
- **Official docs:** Refer to the [Node.js documentation](https://nodejs.org/en/docs) when needed.

---

## 📦 Useful Node.js Modules Used in This Course

| Module        | Purpose                              |
|---------------|--------------------------------------|
| `fs`          | File system operations               |
| `path`        | File path utilities                  |
| `http`        | HTTP server and client               |
| `net`         | TCP networking                       |
| `bl`          | Buffer list (collecting stream data) |
| `through2`    | Stream transformation                |

To install third-party modules used in exercises:

```bash
npm install bl through2
```

---

## 🎓 Learning Goals

By completing this course you will understand how to:

- Work with the Node.js runtime and core modules
- Read and write files synchronously and asynchronously
- Handle callbacks and asynchronous patterns
- Build and consume HTTP servers and clients
- Work with streams and piping
- Create reusable Node.js modules
- Build a basic JSON API server

---

#