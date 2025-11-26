# Ghost Terminal — Hawkins Lab

**Difficulty:** HARD  
**Category:** Web, Reverse Engineering, Cryptography

---

## 📖 Story

You've stumbled upon an unauthorized access terminal for the mysterious Hawkins Laboratory. The system appears to be a remnant of a classified operation from 1985. The terminal is locked, but fragments of the access key remain hidden within the system.

Your mission: Decode the hidden clues, reverse engineer the encryption methods, and find the correct key to unlock the gate and access the secret flag.

**Warning:** The terminal is heavily secured. One wrong move might trigger security protocols.

---

## 🚀 How to Run

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation & Setup

```bash
npm install
npm start
```

The server will start on `http://localhost:3000`

Open your browser and navigate to the terminal interface.

---

## 🎮 How to Play

1. **Explore the Terminal**: Type `help` to see available commands
2. **Investigate Commands**: Try different commands to uncover clues
3. **Reverse Engineer**: Look at the source code, examine hidden elements
4. **Decode Fragments**: Find and decode the hidden key fragments
5. **Combine & Access**: Unite the fragments to form the complete key
6. **Open the Gate**: Use the `open-gate` command with your discovered key

---

## 💡 Hints

- The terminal has hidden commands that aren't listed in `help`
- Check the page source carefully - developers sometimes leave clues in comments
- Some data might be encoded or encrypted
- Pay attention to cryptic messages from certain commands
- The key format follows a specific pattern

---

## 🏗️ Project Structure

```
ghost-terminal/
├── package.json          # Project dependencies
├── server.js            # Express server with admin route
├── Dockerfile           # Docker container configuration
├── .gitignore          # Git ignore rules
├── README.md           # This file
└── public/
    ├── index.html      # Terminal UI
    ├── css/
    │   └── styles.css  # Terminal styling
    └── js/
        └── terminal.js # Terminal logic and commands
```

---

## 🐳 Docker Support

Build and run with Docker:

```bash
docker build -t ghost-terminal .
docker run -p 3000:3000 ghost-terminal
```

---

## 📝 Notes

- This is a CTF challenge - solutions are intentionally hidden
- Reverse engineering and code analysis are expected
- All necessary information is present in the provided files
- No brute force needed - the solution can be found through analysis

---

**Good luck, and remember: "The truth is hidden in plain sight, but you must know where to look."**

---

*Hawkins Lab Security System v1.0 (1985)*

