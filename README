# LeetClip

**LeetClip** is a lightweight, zero-dependency Chrome extension designed to supercharge your LeetCode interview preparation. It seamlessly extracts the problem description, constraints, and your current code, combines them with a highly targeted AI prompt, and copies the perfect payload to your clipboard in a single click.

Forget tedious back-and-forth highlighting. Spend less time formatting context for ChatGPT, Claude, or Gemini, and more time actually solving the algorithm.

## ✨ Features

* **Native UI Integration:** Injects a slick, native-looking action button directly into the LeetCode toolbar.
* **Flawless Code Extraction:** Bypasses fragile DOM-scraping. LeetClip injects safely into LeetCode's environment to pull your code directly from the **Monaco Editor's core memory**, preserving exact indentation and capturing lines hidden by DOM virtualization.
* **Prompt Library:** Manage a personalized library of LLM instructions via the extension popup. Add, update, and delete prompts on the fly.
* **Visual Feedback:** Provides a satisfying, smooth green UI flash to confirm your payload is secured in the clipboard.
* **Built-in Interviewer Personas:** Comes pre-loaded with 5 highly-engineered prompts designed to treat the LLM like a strict technical interviewer, rather than an answer key.

## 🚀 Installation (Developer Mode)

Since this extension is currently unlisted, you can install it manually in seconds:

1.  Clone this repository or download the source code as a `.zip` and extract it.
2.  Open Google Chrome and navigate to `chrome://extensions/`.
3.  Enable **Developer mode** using the toggle switch in the top right corner.
4.  Click the **Load unpacked** button in the top left.
5.  Select the `LeetClip` project folder.
6.  *Optional:* Pin the LeetClip puzzle icon to your browser toolbar for quick access to your prompt library.

## 🛠️ How to Use

1.  Open any problem on [LeetCode](https://leetcode.com).
2.  Click the **LeetClip extension icon** in your Chrome toolbar to select your active prompt (e.g., "The Profiler" or "The Edge Case Detective").
3.  Write your code in the LeetCode editor.
4.  Click the **✂️ LeetClip** button in the LeetCode action toolbar.
5.  Paste (`Ctrl+V` or `Cmd+V`) directly into your favorite LLM.

### Example Clipboard Payload:
```text
### Problem Context & Constraints
[Scraped problem description, examples, and constraints...]

### My Current Code
[Your exact code from the Monaco editor...]

### Task
Act as a senior technical interviewer. My solution passed all test cases. Provide a rigorous Big O analysis...
```

## 🧠 The Default Prompts
LeetClip comes pre-loaded with five structured prompts designed to maximize learning:

* **The Analyzer (Passed, Optimize)**: Rigorous Big O analysis and optimization suggestions for a correct solution.
* **The Edge Case Detective (Failing Hidden Tests)**: Targeted hints for boundary conditions when your logic fails on submission.
* **The Profiler (TLE)**: Identifies bottlenecks and suggests better algorithmic paradigms for code that runs out of time.
* **The Nudge (Partial Code)**: A sanity check to tell you if your current logic is sound, with a gentle nudge on what to do next.
* **The Architect (Completely Blank)**: Pure intuition building. Helps you identify the underlying data structure or pattern without writing the code for you.


## 📁 Project Structure

```text
LeetClip/
├── manifest.json       # Chrome Extension V3 configuration
├── content.js          # Handles UI injection, clipboard execution, and messaging
├── inject.js           # Bypasses Isolated Worlds to access the Monaco API
├── popup.html          # Extension dropdown UI
├── popup.js            # Logic for managing, saving, and deleting custom prompts
├── prompts.js          # ES Module containing the default prompt library
└── assets/
    └── icon.svg        # Custom UI icon injected into LeetCode
```


## 🤝 Contributing
Contributions, issues, and feature requests are welcome!
If you want to improve the DOM targeting for future LeetCode UI updates or add keyboard shortcut support, feel free to open a Pull Request.

## 📜 License
This project is open-source and available under the [MIT License](./LICENSE).