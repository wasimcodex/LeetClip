// prompts.js

export const defaultPrompts = [
  { 
    title: "The Analyzer (Passed, Optimize)", 
    text: "Act as a senior technical interviewer. My solution passed all test cases. Provide a rigorous Big O analysis of the time and space complexity. Point out any unnecessary overhead, redundant operations, or suboptimal memory usage. If there is a more efficient algorithmic approach or a much cleaner way to write this using better data structures, explain the logic and show the refactored code." 
  },
  { 
    title: "The Edge Case Detective (Failing Hidden Tests)", 
    text: "Act as a technical interviewer. My code passes the basic example test cases but fails on hidden submission tests. Do NOT rewrite the code or give me the exact failing test case. Instead, give me 2-3 targeted hints. Point my attention toward specific edge cases, boundary conditions (e.g., empty inputs, negative numbers, integer overflow), or a specific logical flaw in my current state management." 
  },
  { 
    title: "The Profiler (Time Limit Exceeded - TLE)", 
    text: "My code works for small inputs but results in a Time Limit Exceeded (TLE) error. Do NOT give me the optimal code. Tell me the time complexity of my current approach and identify the exact bottleneck. Suggest a more efficient algorithmic paradigm (e.g., sliding window, dynamic programming, monotonic stack) or a different data structure that I should pivot to in order to achieve the expected optimal time complexity." 
  },
  { 
    title: "The Nudge (Partial Code / Sanity Check)", 
    text: "I am currently working through this problem and have provided my partial code/logic. Do NOT finish the code for me. Review my current approach. Tell me if my fundamental strategy is sound. If I am on the right track, give me a specific nudge on the next immediate step I need to implement. If my approach is fundamentally flawed or too complex, explain why it will fail and hint at a better conceptual path." 
  },
  { 
    title: "The Architect (Completely Blank)", 
    text: "I am starting this problem from scratch. Do NOT write any code or give me the full solution. Act as an interviewer and help me build the intuition. Start by giving me a hint about the underlying pattern or category of this problem. What properties of the constraints or the data should I be paying attention to? Give me a conceptual starting point so I can architect the solution myself." 
  }
];