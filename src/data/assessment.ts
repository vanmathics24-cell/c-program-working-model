import { QuizQuestion, TraceStep } from "./c-topics";

export interface ExamRule {
  tag: string;
  accent: "cobalt" | "amber";
  title: string;
  body: string;
}

export const BTECH_EXAM_RULES: ExamRule[] = [
  {
    tag: "CONDITIONALS",
    accent: "cobalt",
    title: "Compare with ==, Never =",
    body: "Inside if(...) or while(...), a single = assigns a value and returns non-zero (true) for anything except 0. Always double-check == for equality.",
  },
  {
    tag: "ARRAYS & STRINGS",
    accent: "amber",
    title: "Valid Indices Stop at Size - 1",
    body: "An array int a[5] only owns a[0] through a[4]. For character strings, leave 1 extra byte for the '\\0' null terminator.",
  },
  {
    tag: "POINTERS",
    accent: "cobalt",
    title: "Initialize Before Dereferencing",
    body: "Never write *p = 10 on an uninitialized pointer. Point p to &variable (or NULL and check it) before reading or modifying *p.",
  },
  {
    tag: "STRUCTS & FILES",
    accent: "amber",
    title: "End Structs with ; and Close Files",
    body: "Every struct block ends with }; and accesses pointer members via ->. Every successful fopen() must end with fclose(fp) to flush disk buffers.",
  },
];

export const HOME_TRACE_CODE: string[] = [
  "#include <stdio.h>",
  "int main() {",
  "    int score = 70;",
  "    int *ptr = &score;",
  "    if (*ptr >= 50) {",
  "        *ptr = *ptr + 15;",
  "    }",
  '    printf("Final: %d\\n", score);',
  "    return 0;",
  "}",
];

export const HOME_TRACE_STEPS: TraceStep[] = [
  {
    stepNumber: "01",
    title: "Allocate Stack Variable",
    detail: "score = 70 is placed in stack RAM at address 0x7F08.",
    highlightLines: [3],
    variables: [{ name: "score (0x7F08)", value: "70", note: "int (4B)" }],
    output: "(program running...)",
  },
  {
    stepNumber: "02",
    title: "Bind Pointer to Address",
    detail: "ptr stores &score (0x7F08). Dereferencing *ptr now reads 70.",
    highlightLines: [4],
    variables: [
      { name: "score (0x7F08)", value: "70" },
      { name: "ptr (0x7F10)", value: "→ 0x7F08" },
    ],
    output: "(pointer bound)",
  },
  {
    stepNumber: "03",
    title: "Check Condition & Update via *ptr",
    detail: "*ptr >= 50 (70 >= 50) is TRUE, so *ptr adds 15 directly into score (85).",
    highlightLines: [5, 6],
    variables: [
      { name: "score (0x7F08)", value: "85", note: "Mutated via *ptr" },
      { name: "*ptr >= 50", value: "TRUE (1)" },
    ],
    output: "(branch executed)",
  },
  {
    stepNumber: "04",
    title: "Print Updated Result",
    detail: "printf reads score directly from 0x7F08 and outputs Final: 85.",
    highlightLines: [8, 9],
    variables: [{ name: "score (0x7F08)", value: "85" }],
    output: "Final: 85",
  },
];

export interface AssessmentQuestion extends QuizQuestion {
  topicLabel: string;
}

export const FINAL_ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: "q1",
    topicLabel: "If-Else",
    question: "What does C print when this conditional runs?",
    code: `int a = 0;\nif (a == 0) {\n    printf("Zero");\n} else {\n    printf("Non-Zero");\n}`,
    options: ["Non-Zero", "Zero", "0", "Compile Error"],
    correctIndex: 1,
    explanation:
      "a == 0 compares a with 0, which is true (1), so the if block prints Zero.",
  },
  {
    id: "q2",
    topicLabel: "If-Else",
    question: "Which logical value does C assign to the expression (-5)?",
    options: [
      "False because it is negative",
      "True because any non-zero value is true",
      "Undefined behavior",
      "Compile warning only, evaluates to 0",
    ],
    correctIndex: 1,
    explanation:
      "In C, only 0 is false. Every non-zero value—positive or negative—evaluates to true in conditions.",
  },
  {
    id: "q3",
    topicLabel: "Loops",
    question: "What is the exact output of this for loop?",
    code: `for (int i = 2; i <= 6; i += 2) {\n    printf("%d ", i);\n}`,
    options: ["2 4", "2 4 6", "0 2 4 6", "2 3 4 5 6"],
    correctIndex: 1,
    explanation:
      "i starts at 2, increments by 2 (2, 4, 6), and stops once i becomes 8 because 8 <= 6 is false.",
  },
  {
    id: "q4",
    topicLabel: "Loops",
    question: "Which loop guarantees at least ONE execution of its body before testing the condition?",
    options: ["for loop", "while loop", "do-while loop", "nested if"],
    correctIndex: 2,
    explanation:
      "do-while is exit-controlled: it runs the body once first, then evaluates while(condition);.",
  },
  {
    id: "q5",
    topicLabel: "Loops",
    question: "What does the continue; statement do inside a loop?",
    options: [
      "Terminates the entire program",
      "Exits the loop immediately",
      "Skips the rest of the current iteration and jumps to the next pass",
      "Resets the loop counter to 0",
    ],
    correctIndex: 2,
    explanation:
      "continue; skips remaining statements in the current iteration and moves to the next loop check/update.",
  },
  {
    id: "q6",
    topicLabel: "Arrays",
    question: "In int marks[5] = {10, 20, 30, 40, 50}; what is the value of marks[3]?",
    options: ["20", "30", "40", "50"],
    correctIndex: 2,
    explanation:
      "Indices start at 0: marks[0]=10, marks[1]=20, marks[2]=30, marks[3]=40.",
  },
  {
    id: "q7",
    topicLabel: "Arrays",
    question: "Why does char word[5] = \"HELLO\"; cause a bug or truncation in C?",
    options: [
      "Uppercase letters take 2 bytes each",
      "Strings need 1 extra byte for the '\\0' null terminator (size 6)",
      "char arrays cannot hold 5 letters",
      "Double quotes only work with pointers",
    ],
    correctIndex: 1,
    explanation:
      "\"HELLO\" has 5 characters plus 1 hidden '\\0' null terminator, requiring at least char word[6].",
  },
  {
    id: "q8",
    topicLabel: "Functions",
    question: "How do you allow a function to modify the caller's original integer variable in C?",
    options: [
      "Pass the variable by value",
      "Use void return type",
      "Pass the variable's address (&x) to a pointer parameter (*p)",
      "Declare the function below main() without a prototype",
    ],
    correctIndex: 2,
    explanation:
      "Passing &x gives the function the memory address so dereferencing *p modifies the original variable.",
  },
  {
    id: "q9",
    topicLabel: "Functions",
    question: "What is printed by this program?",
    code: `int doubleIt(int n) { return n * 2; }\nint main() {\n    int x = 4;\n    doubleIt(x);\n    printf("%d", x);\n}`,
    options: ["8", "4", "0", "Compile Error"],
    correctIndex: 1,
    explanation:
      "doubleIt(x) returns 8, but main() never assigns the return value back to x, and x was passed by value—so x stays 4.",
  },
  {
    id: "q10",
    topicLabel: "Pointers",
    question: "If int x = 15; and int *p = &x;, what does *p evaluate to?",
    options: [
      "The RAM address of p",
      "The RAM address of x",
      "15 (the value stored in x)",
      "0",
    ],
    correctIndex: 2,
    explanation:
      "p holds &x (address of x), so dereferencing *p fetches the value 15 stored at that address.",
  },
  {
    id: "q11",
    topicLabel: "Pointers",
    question: "Which expression is ALWAYS equivalent to variable x (assuming x is an int)?",
    options: ["&(*x)", "*(&x)", "&x", "*x"],
    correctIndex: 1,
    explanation:
      "&x takes the address of x, and * dereferences that address right back to x.",
  },
  {
    id: "q12",
    topicLabel: "Structures",
    question: "Given struct Point { int x; int y; }; struct Point p1; struct Point *ptr = &p1;, which accesses x correctly?",
    options: ["ptr.x", "p1->x", "ptr->x", "*ptr.x"],
    correctIndex: 2,
    explanation:
      "Use arrow (->) with a struct pointer (ptr->x) and dot (.) with a struct variable (p1.x).",
  },
  {
    id: "q13",
    topicLabel: "Structures",
    question: "Which statement about C structures is TRUE?",
    options: [
      "All members inside a struct must have the same data type",
      "A struct definition ends with a semicolon after }",
      "Structs cannot contain arrays",
      "Structs cannot be pointed to by pointers",
    ],
    correctIndex: 1,
    explanation:
      "A struct groups mixed data types and its definition must end with a semicolon };.",
  },
  {
    id: "q14",
    topicLabel: "File Handling",
    question: "What happens when you open an existing file in \"w\" mode using fopen(\"log.txt\", \"w\")?",
    options: [
      "New writes are added to the end of old content",
      "Old content is erased and writing starts fresh",
      "It opens read-only",
      "fopen() returns NULL if the file already exists",
    ],
    correctIndex: 1,
    explanation:
      "\"w\" (write mode) truncates/clears existing contents of the file (or creates it if absent). Use \"a\" to append.",
  },
  {
    id: "q15",
    topicLabel: "File Handling",
    question: "Which constant marks the end of input when reading characters with fgetc(fp)?",
    options: ["NULL", "END", "EOF", "0"],
    correctIndex: 2,
    explanation:
      "fgetc(fp) returns EOF (defined in <stdio.h>) when there are no more characters left to read.",
  },
];
