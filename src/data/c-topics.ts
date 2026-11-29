export type TopicId =
  | "if-else"
  | "loops"
  | "arrays"
  | "functions"
  | "pointers"
  | "structs"
  | "file-handling";

export interface TraceStep {
  stepNumber: string;
  title: string;
  detail: string;
  highlightLines: number[]; // 1-indexed lines in traceCode
  variables: { name: string; value: string; note?: string }[];
  output: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  code?: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface CTopic {
  id: TopicId;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  tagline: string;
  analogyTitle: string;
  analogy: string;
  syntaxTitle: string;
  syntaxSummary: string;
  syntaxSnippet: string;
  rememberTitle: string;
  rememberBody: string;
  trapTitle: string;
  trapBody: string;
  examTip: string;
  traceTitle: string;
  traceCode: string[];
  traceSteps: TraceStep[];
  fullProgramTitle: string;
  fullProgram: string;
  fullOutput: string;
  quickCheck: QuizQuestion[];
}

export const C_TOPICS: CTopic[] = [
  {
    id: "if-else",
    number: "01",
    title: "If-Else & Conditionals",
    shortTitle: "If-Else",
    category: "DECISION CONTROL",
    tagline: "Branch program execution based on true (non-zero) or false (0) conditions.",
    analogyTitle: "Traffic Signal Decision Gate",
    analogy:
      "Think of an if-else ladder like a traffic signal or college grading counter: the program checks one rule at a time from top to bottom and enters ONLY the first matching lane.",
    syntaxTitle: "C Branching Rule",
    syntaxSummary:
      "Conditions inside if (...) evaluate to integer 0 (false) or non-zero (true). Use == to compare values, not = which assigns.",
    syntaxSnippet: `if (marks >= 75) {\n    printf("Distinction");\n} else if (marks >= 50) {\n    printf("Pass");\n} else {\n    printf("Reappear");\n}`,
    rememberTitle: "Only One Branch Runs",
    rememberBody:
      "In an if / else if / else chain, C stops checking as soon as one condition is true. Always order conditions from strictest (highest) to broadest.",
    trapTitle: "Assignment (=) Inside if()",
    trapBody:
      "Writing if (x = 5) sets x to 5 and always evaluates to true (non-zero)! Use if (x == 5) for equality checks, and never put a semicolon right after if (...);.",
    examTip:
      "In B.Tech exams, remember that any non-zero value—even -1 or 5—is treated as TRUE in C conditions, while only 0 is FALSE.",
    traceTitle: "grade_check.c — Decision Trace",
    traceCode: [
      "#include <stdio.h>",
      "int main() {",
      "    int marks = 82;",
      "    if (marks >= 90) {",
      '        printf("Grade: O\\n");',
      "    } else if (marks >= 75) {",
      '        printf("Grade: A+\\n");',
      "    } else {",
      '        printf("Grade: B\\n");',
      "    }",
      "    return 0;",
      "}",
    ],
    traceSteps: [
      {
        stepNumber: "01",
        title: "Store Student Marks",
        detail: "The variable marks is allocated in stack memory and initialized to 82.",
        highlightLines: [3],
        variables: [{ name: "marks", value: "82", note: "int (4 bytes)" }],
        output: "(waiting for decision...)",
      },
      {
        stepNumber: "02",
        title: "Evaluate First Condition",
        detail: "Is marks >= 90? (82 >= 90 is 0 / false). C skips line 5 and jumps to else if.",
        highlightLines: [4],
        variables: [
          { name: "marks", value: "82" },
          { name: "82 >= 90", value: "FALSE (0)" },
        ],
        output: "(branch skipped)",
      },
      {
        stepNumber: "03",
        title: "Match else if & Execute",
        detail: "Is marks >= 75? (82 >= 75 is 1 / true). C enters line 7 and skips the final else.",
        highlightLines: [6, 7],
        variables: [
          { name: "marks", value: "82" },
          { name: "82 >= 75", value: "TRUE (1)" },
        ],
        output: "Grade: A+",
      },
      {
        stepNumber: "04",
        title: "Exit main Cleanly",
        detail: "After running the matched block, control resumes at return 0; ending the program.",
        highlightLines: [11],
        variables: [{ name: "exit_code", value: "0", note: "Success" }],
        output: "Grade: A+",
      },
    ],
    fullProgramTitle: "grade_classifier.c",
    fullProgram: `#include <stdio.h>

int main() {
    int marks = 82;

    if (marks >= 90) {
        printf("Grade: O (Outstanding)\\n");
    } else if (marks >= 75) {
        printf("Grade: A+ (Distinction)\\n");
    } else if (marks >= 50) {
        printf("Grade: B (Pass)\\n");
    } else {
        printf("Grade: Needs Improvement\\n");
    }

    return 0;
}`,
    fullOutput: "Grade: A+ (Distinction)",
    quickCheck: [
      {
        id: "ie-1",
        question: "What does the following C snippet print?",
        code: `int x = 0;\nif (x = 3) {\n    printf("Yes");\n} else {\n    printf("No");\n}`,
        options: ["No", "Yes", "Compile Error", "Nothing"],
        correctIndex: 1,
        explanation:
          "x = 3 is an assignment, not comparison (==). It assigns 3 to x and evaluates to 3 (non-zero = true), so 'Yes' is printed.",
      },
      {
        id: "ie-2",
        question: "Which value is treated as FALSE inside a C if(...) condition?",
        options: ["-1", "0", "1", "Any negative integer"],
        correctIndex: 1,
        explanation:
          "In C, only integer 0 (and NULL/0.0) represents false. Every non-zero value, including -1, is true.",
      },
      {
        id: "ie-3",
        question: "In an if / else if / else ladder, how many blocks can execute in a single pass?",
        options: [
          "All blocks whose condition is true",
          "At most one block",
          "Always two blocks",
          "Only the else block",
        ],
        correctIndex: 1,
        explanation:
          "C executes only the first matching condition in the ladder and jumps past the remaining else-if/else branches.",
      },
    ],
  },
  {
    id: "loops",
    number: "02",
    title: "Loops (for, while, do-while)",
    shortTitle: "Loops",
    category: "ITERATION CONTROL",
    tagline: "Repeat a block of statements cleanly until a termination condition turns false.",
    analogyTitle: "Running Laps Around a Track",
    analogy:
      "A loop is like running 4 laps around a college ground: you start at lap 1, check if laps <= 4 before each lap, run the lap, and increment your counter by +1.",
    syntaxTitle: "Three Loop Flavors",
    syntaxSummary:
      "Use for when iteration count is known, while when checking a condition first, and do-while when the body must run at least once.",
    syntaxSnippet: `for (int i = 1; i <= 4; i++) {\n    sum += i;\n}`,
    rememberTitle: "Init → Check → Body → Update",
    rememberBody:
      "In a for loop, initialization runs once. Before every pass the condition is checked; after the body finishes, the update (i++) runs.",
    trapTitle: "Infinite Loop & Stray Semicolon",
    trapBody:
      "Writing while (i <= 5); with a trailing semicolon creates an empty infinite body. Always make sure your loop counter moves toward stopping.",
    examTip:
      "Exam favorite: do-while ends with a semicolon after while(cond); and ALWAYS executes its body at least 1 time even if the condition starts false.",
    traceTitle: "sum_loop.c — Iteration Trace",
    traceCode: [
      "#include <stdio.h>",
      "int main() {",
      "    int sum = 0;",
      "    for (int i = 1; i <= 3; i++) {",
      "        sum = sum + i;",
      "    }",
      '    printf("Sum = %d\\n", sum);',
      "    return 0;",
      "}",
    ],
    traceSteps: [
      {
        stepNumber: "01",
        title: "Initialize sum & Counter i",
        detail: "sum starts at 0. Entering the for loop sets i = 1 once and checks 1 <= 3 (true).",
        highlightLines: [3, 4],
        variables: [
          { name: "sum", value: "0" },
          { name: "i", value: "1", note: "1 <= 3 TRUE" },
        ],
        output: "(loop starting...)",
      },
      {
        stepNumber: "02",
        title: "Pass 1 & 2 Accumulate",
        detail: "Pass 1: sum = 0 + 1 = 1, i becomes 2. Pass 2: sum = 1 + 2 = 3, i becomes 3.",
        highlightLines: [4, 5],
        variables: [
          { name: "sum", value: "3" },
          { name: "i", value: "3", note: "3 <= 3 TRUE" },
        ],
        output: "(computing...)",
      },
      {
        stepNumber: "03",
        title: "Pass 3 & Loop Exit",
        detail: "Pass 3: sum = 3 + 3 = 6. Then i++ makes i = 4. Check 4 <= 3 is FALSE, so loop ends.",
        highlightLines: [4, 5],
        variables: [
          { name: "sum", value: "6" },
          { name: "i", value: "4", note: "4 <= 3 FALSE" },
        ],
        output: "(loop finished)",
      },
      {
        stepNumber: "04",
        title: "Print Final Total",
        detail: "Control moves to line 7 and prints the accumulated sum = 6.",
        highlightLines: [7],
        variables: [{ name: "sum", value: "6" }],
        output: "Sum = 6",
      },
    ],
    fullProgramTitle: "factorial_loop.c",
    fullProgram: `#include <stdio.h>

int main() {
    int n = 4, fact = 1;

    for (int i = 1; i <= n; i++) {
        fact *= i;
        printf("Step %d: fact = %d\\n", i, fact);
    }

    printf("4! = %d\\n", fact);
    return 0;
}`,
    fullOutput: "Step 1: fact = 1\nStep 2: fact = 2\nStep 3: fact = 6\nStep 4: fact = 24\n4! = 24",
    quickCheck: [
      {
        id: "lp-1",
        question: "How many times does a do-while loop run if its condition is FALSE initially?",
        options: ["0 times", "1 time", "2 times", "Infinite times"],
        correctIndex: 1,
        explanation:
          "do-while is an exit-controlled loop: it executes the loop body first and checks the condition afterward, guaranteeing at least 1 execution.",
      },
      {
        id: "lp-2",
        question: "What is printed by this loop?",
        code: `int i = 1;\nwhile (i < 4) {\n    printf("%d ", i);\n    i++;\n}`,
        options: ["1 2 3 4", "1 2 3", "0 1 2 3", "1 2"],
        correctIndex: 1,
        explanation:
          "i prints for 1, 2, and 3. When i increments to 4, the condition 4 < 4 becomes false and the loop stops.",
      },
      {
        id: "lp-3",
        question: "Which statement immediately exits the current loop early?",
        options: ["continue;", "skip;", "break;", "return 1;"],
        correctIndex: 2,
        explanation:
          "break; terminates the nearest enclosing loop immediately, whereas continue; only skips to the next iteration.",
      },
    ],
  },
  {
    id: "arrays",
    number: "03",
    title: "Arrays (1D Contiguous Memory)",
    shortTitle: "Arrays",
    category: "DATA COLLECTIONS",
    tagline: "Store fixed-size items of the same type side-by-side in continuous RAM cells.",
    analogyTitle: "Numbered Hostel Room Corridor",
    analogy:
      "An array of 5 ints is like 5 identical hostel rooms placed in a single row. Room numbers start at index 0, so knowing Room 0's address lets you jump straight to any room.",
    syntaxTitle: "Zero-Indexed Contiguous Blocks",
    syntaxSummary:
      "Declare with type name[size]. Valid indices run from 0 to size - 1. Each int typically occupies 4 contiguous bytes.",
    syntaxSnippet: `int marks[5] = {78, 85, 92, 64, 88};\nint first = marks[0];   // 78\nint last  = marks[4];   // 88`,
    rememberTitle: "Index Starts at 0",
    rememberBody:
      "For int arr[5], valid indices are 0, 1, 2, 3, 4. Address of arr[i] equals base_address + i * sizeof(element).",
    trapTitle: "Out-of-Bounds Access (arr[5])",
    trapBody:
      "C does NOT check array bounds at runtime! Reading or writing arr[5] on a size-5 array silently accesses garbage memory or corrupts neighbor variables.",
    examTip:
      "Strings in C are just char arrays ending with the null character '\\0'. Always reserve 1 extra slot for '\\0'!",
    traceTitle: "array_sum.c — Memory Trace",
    traceCode: [
      "#include <stdio.h>",
      "int main() {",
      "    int a[4] = {10, 20, 30, 40};",
      "    int total = 0;",
      "    for (int i = 0; i < 4; i++) {",
      "        total += a[i];",
      "    }",
      '    printf("Total = %d\\n", total);',
      "    return 0;",
      "}",
    ],
    traceSteps: [
      {
        stepNumber: "01",
        title: "Allocate 16 Contiguous Bytes",
        detail: "a[0]..a[3] are placed at consecutive 4-byte addresses (0x1000 to 0x100C).",
        highlightLines: [3, 4],
        variables: [
          { name: "a[0..3]", value: "{10, 20, 30, 40}" },
          { name: "total", value: "0" },
        ],
        output: "(array ready in RAM)",
      },
      {
        stepNumber: "02",
        title: "Read a[0] and a[1]",
        detail: "When i=0, total adds a[0] (10). When i=1, total adds a[1] (20) → total = 30.",
        highlightLines: [5, 6],
        variables: [
          { name: "i", value: "1" },
          { name: "a[1]", value: "20", note: "0x1004" },
          { name: "total", value: "30" },
        ],
        output: "(summing elements...)",
      },
      {
        stepNumber: "03",
        title: "Finish a[2] and a[3]",
        detail: "Adding 30 and 40 brings total to 100. Then i reaches 4 and stops (4 < 4 is false).",
        highlightLines: [5, 6],
        variables: [
          { name: "i", value: "4", note: "Loop exits" },
          { name: "total", value: "100" },
        ],
        output: "(done summing)",
      },
      {
        stepNumber: "04",
        title: "Display Final Sum",
        detail: "printf outputs Total = 100 using %d.",
        highlightLines: [8],
        variables: [{ name: "total", value: "100" }],
        output: "Total = 100",
      },
    ],
    fullProgramTitle: "max_in_array.c",
    fullProgram: `#include <stdio.h>

int main() {
    int marks[5] = {78, 85, 92, 64, 88};
    int max = marks[0];

    for (int i = 1; i < 5; i++) {
        if (marks[i] > max) {
            max = marks[i];
        }
    }

    printf("Highest mark: %d\\n", max);
    return 0;
}`,
    fullOutput: "Highest mark: 92",
    quickCheck: [
      {
        id: "ar-1",
        question: "For int nums[6]; what is the valid index range in C?",
        options: ["1 to 6", "0 to 6", "0 to 5", "1 to 5"],
        correctIndex: 2,
        explanation:
          "C arrays are zero-indexed, so an array of size N has valid indices from 0 up to N - 1 (0 to 5).",
      },
      {
        id: "ar-2",
        question: "If int arr[4] starts at address 0x1000 and sizeof(int) is 4, what is the address of arr[3]?",
        options: ["0x1003", "0x1008", "0x100C", "0x1010"],
        correctIndex: 2,
        explanation:
          "0x1000 + (3 * 4 bytes) = 0x1000 + 12 = 0x100C in hexadecimal.",
      },
      {
        id: "ar-3",
        question: "What happens if you declare int a[5] = {10, 20}; without filling all 5 elements?",
        options: [
          "Compile error",
          "Remaining elements a[2..4] are automatically 0",
          "Remaining elements contain random garbage",
          "Array shrinks to size 2",
        ],
        correctIndex: 1,
        explanation:
          "When an array has a partial initializer list in C, all unspecified trailing elements are automatically zero-initialized.",
      },
    ],
  },
  {
    id: "functions",
    number: "04",
    title: "Functions & Call Stack",
    shortTitle: "Functions",
    category: "MODULAR CODE",
    tagline: "Break large programs into reusable blocks with clear inputs, stack frames, and return values.",
    analogyTitle: "Delegating Work to a Specialist",
    analogy:
      "Calling a function is like main() handing a photocopy of numbers to an assistant (Pass by Value). To let the assistant edit your original notebook, you pass your address (Pass by Reference).",
    syntaxTitle: "Prototype → Definition → Call",
    syntaxSummary:
      "Declare return_type name(params) above main() (or define it above main), pass arguments when calling, and send back a result with return.",
    syntaxSnippet: `int add(int a, int b) {\n    return a + b;\n}\nint sum = add(4, 6); // sum = 10`,
    rememberTitle: "Each Call Gets a Stack Frame",
    rememberBody:
      "Every function call pushes a temporary stack frame holding its local parameters. When return executes, that frame is popped and control returns to the caller.",
    trapTitle: "Modifying Copies in Pass by Value",
    trapBody:
      "In void swap(int a, int b), a and b are local copies! Swapping them inside swap() does NOT change the original variables in main() unless you pass pointers.",
    examTip:
      "Always write a function prototype (e.g., int square(int n);) before main() if the full function body is written below main().",
    traceTitle: "call_stack.c — Function Call Trace",
    traceCode: [
      "#include <stdio.h>",
      "int square(int n) {",
      "    int res = n * n;",
      "    return res;",
      "}",
      "int main() {",
      "    int x = 5;",
      "    int ans = square(x);",
      '    printf("Square = %d\\n", ans);',
      "    return 0;",
      "}",
    ],
    traceSteps: [
      {
        stepNumber: "01",
        title: "Start inside main() Frame",
        detail: "main() creates local variable x = 5 on the call stack and prepares to call square(5).",
        highlightLines: [7, 8],
        variables: [
          { name: "main::x", value: "5" },
          { name: "Call Stack", value: "[ main ]" },
        ],
        output: "(calling square...)",
      },
      {
        stepNumber: "02",
        title: "Push square(n) Stack Frame",
        detail: "A copy of 5 is placed into parameter n. Line 3 computes res = 5 * 5 = 25.",
        highlightLines: [2, 3],
        variables: [
          { name: "square::n", value: "5" },
          { name: "square::res", value: "25" },
          { name: "Call Stack", value: "[ main → square ]" },
        ],
        output: "(inside square)",
      },
      {
        stepNumber: "03",
        title: "Return Value & Pop Frame",
        detail: "return res; sends 25 back to main(), destroys square's frame, and assigns ans = 25.",
        highlightLines: [4, 8],
        variables: [
          { name: "main::ans", value: "25" },
          { name: "Call Stack", value: "[ main ]" },
        ],
        output: "(returned 25)",
      },
      {
        stepNumber: "04",
        title: "Print Final Output",
        detail: "main() prints Square = 25 and returns 0 to the OS.",
        highlightLines: [9, 10],
        variables: [{ name: "main::ans", value: "25" }],
        output: "Square = 25",
      },
    ],
    fullProgramTitle: "pass_by_value_vs_ref.c",
    fullProgram: `#include <stdio.h>

void swapByRef(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int x = 10, y = 25;
    swapByRef(&x, &y);
    printf("After swap: x = %d, y = %d\\n", x, y);
    return 0;
}`,
    fullOutput: "After swap: x = 25, y = 10",
    quickCheck: [
      {
        id: "fn-1",
        question: "What does void as a function return type mean in C?",
        options: [
          "The function returns 0 automatically",
          "The function returns no value",
          "The function takes no parameters",
          "The function cannot be called from main()",
        ],
        correctIndex: 1,
        explanation:
          "void before a function name means the function does not return any value to the caller.",
      },
      {
        id: "fn-2",
        question: "What is printed when Pass by Value is used here?",
        code: `void addTen(int a) { a += 10; }\nint main() {\n    int x = 5;\n    addTen(x);\n    printf("%d", x);\n}`,
        options: ["15", "10", "5", "0"],
        correctIndex: 2,
        explanation:
          "Because x is passed by value, addTen modifies only its local copy a. Original x in main remains 5.",
      },
      {
        id: "fn-3",
        question: "Which memory region stores local variables and active function calls?",
        options: ["ROM", "Call Stack", "Hard Disk", "Code Segment"],
        correctIndex: 1,
        explanation:
          "Each active function call allocates a frame on the Call Stack for its parameters and local variables.",
      },
    ],
  },
  {
    id: "pointers",
    number: "05",
    title: "Pointers (& and *)",
    shortTitle: "Pointers",
    category: "MEMORY ADDRESSING",
    tagline: "Store and follow exact RAM addresses directly using & (address-of) and * (dereference).",
    analogyTitle: "Locker Key with Room Number",
    analogy:
      "A normal variable x is a locker holding a number (25). A pointer p is a sticky note holding that locker's address (0x1004). Dereferencing *p means walking to 0x1004 and opening the locker.",
    syntaxTitle: "Address-of (&) vs Dereference (*)",
    syntaxSummary:
      "int *p declares a pointer to an int. p = &x stores x's RAM address inside p. *p reads or updates the value stored at that address.",
    syntaxSnippet: `int x = 25;\nint *p = &x;  // p stores address of x\n*p = 99;      // x becomes 99!`,
    rememberTitle: "Two Steps: Point, Then Dereference",
    rememberBody:
      "Always point a pointer to a valid variable (&x) or NULL before dereferencing (*p). Printing addresses safely uses %p with (void *)p.",
    trapTitle: "Wild / Uninitialized Pointer",
    trapBody:
      "Doing int *p; *p = 10; writes 10 to a random garbage address and causes a Segmentation Fault (crash)! Always initialize pointers to &var or NULL.",
    examTip:
      "Remember the symmetry: & gives the address of a variable, while * reads the value AT an address. So *(&x) is always equal to x!",
    traceTitle: "pointer_demo.c — RAM & Pointer Trace",
    traceCode: [
      "#include <stdio.h>",
      "int main() {",
      "    int x = 25;",
      "    int *p = &x;",
      '    printf("Via *p: %d\\n", *p);',
      "    *p = 99;",
      '    printf("New x: %d\\n", x);',
      "    return 0;",
      "}",
    ],
    traceSteps: [
      {
        stepNumber: "01",
        title: "Create Variable x at 0x1004",
        detail: "Integer x = 25 is stored in RAM at address 0x1004.",
        highlightLines: [3],
        variables: [{ name: "x (0x1004)", value: "25" }],
        output: "(waiting...)",
      },
      {
        stepNumber: "02",
        title: "Point p to Address of x",
        detail: "Pointer p stores 0x1004 (the address returned by &x).",
        highlightLines: [4],
        variables: [
          { name: "x (0x1004)", value: "25" },
          { name: "p (0x1008)", value: "→ 0x1004" },
        ],
        output: "(p linked to x)",
      },
      {
        stepNumber: "03",
        title: "Read & Modify via *p",
        detail: "Line 5 reads *p (25). Line 6 writes *p = 99, directly changing x at 0x1004 to 99!",
        highlightLines: [5, 6],
        variables: [
          { name: "x (0x1004)", value: "99", note: "Updated via *p!" },
          { name: "p (0x1008)", value: "→ 0x1004" },
        ],
        output: "Via *p: 25",
      },
      {
        stepNumber: "04",
        title: "Verify Updated x",
        detail: "Line 7 prints x directly and confirms x is now 99.",
        highlightLines: [7],
        variables: [{ name: "x (0x1004)", value: "99" }],
        output: "Via *p: 25\nNew x: 99",
      },
    ],
    fullProgramTitle: "pointer_basics.c",
    fullProgram: `#include <stdio.h>

int main() {
    int x = 25;
    int *p = &x;

    printf("Value of x   = %d\\n", x);
    printf("Address &x   = %p\\n", (void *)&x);
    printf("Pointer p    = %p\\n", (void *)p);
    printf("Value via *p = %d\\n", *p);

    *p = 99;
    printf("Updated x    = %d\\n", x);
    return 0;
}`,
    fullOutput: "Value of x   = 25\nAddress &x   = 0x7ffee408\nPointer p    = 0x7ffee408\nValue via *p = 25\nUpdated x    = 99",
    quickCheck: [
      {
        id: "pt-1",
        question: "Which operator returns the memory address of a variable?",
        options: ["*", "&", "->", "%p"],
        correctIndex: 1,
        explanation:
          "The & (address-of) operator yields the RAM address of a variable, whereas * dereferences an address.",
      },
      {
        id: "pt-2",
        question: "What is the output of this code?",
        code: `int a = 12;\nint *ptr = &a;\n*ptr = *ptr + 8;\nprintf("%d", a);`,
        options: ["12", "8", "20", "Address of a"],
        correctIndex: 2,
        explanation:
          "*ptr accesses a directly, adding 8 to 12 and storing 20 back into a.",
      },
      {
        id: "pt-3",
        question: "Why should you assign NULL to a pointer that does not point anywhere yet?",
        options: [
          "To make it an integer",
          "To avoid dangling/wild pointer crashes when checking before use",
          "To double its memory size",
          "Because C forbids uninitialized ints",
        ],
        correctIndex: 1,
        explanation:
          "Initializing unused pointers to NULL lets you safely check if (p != NULL) instead of risking a wild-pointer crash.",
      },
    ],
  },
  {
    id: "structs",
    number: "06",
    title: "Structures (struct)",
    shortTitle: "Structures",
    category: "USER-DEFINED TYPES",
    tagline: "Bundle variables of different data types under one unified student or record blueprint.",
    analogyTitle: "College Student ID Card",
    analogy:
      "An array holds only same-type items (all ints). A struct is like a Student ID Card that packs an int roll number, a char grade, and a float CGPA together into one record.",
    syntaxTitle: "Dot (.) vs Arrow (->) Operator",
    syntaxSummary:
      "Define fields inside struct Name { ... }; (note the trailing semicolon!). Access fields with s1.cgpa on a struct variable, or ptr->cgpa on a struct pointer.",
    syntaxSnippet: `struct Student {\n    int roll;\n    float cgpa;\n};\nstruct Student s1 = {101, 8.9f};`,
    rememberTitle: "Trailing Semicolon Matters",
    rememberBody:
      "Every struct definition MUST end with a closing brace and semicolon };. Members are stored together in one grouped block per struct variable.",
    trapTitle: "Using Dot (.) on a Pointer",
    trapBody:
      "If ptr is struct Student *ptr = &s1;, writing ptr.roll fails to compile! Use ptr->roll (or (*ptr).roll) when accessing via a pointer.",
    examTip:
      "For cleaner code in B.Tech labs, combine typedef struct { ... } Student; so you can write Student s1; without repeating struct every time.",
    traceTitle: "student_struct.c — Record Trace",
    traceCode: [
      "#include <stdio.h>",
      "struct Student {",
      "    int roll;",
      "    char grade;",
      "    float cgpa;",
      "};",
      "int main() {",
      "    struct Student s1 = {101, 'A', 8.9f};",
      "    struct Student *ptr = &s1;",
      "    ptr->cgpa = 9.2f;",
      '    printf("Roll %d: %.1f\\n", s1.roll, s1.cgpa);',
      "    return 0;",
      "}",
    ],
    traceSteps: [
      {
        stepNumber: "01",
        title: "Declare Blueprint (No RAM Yet)",
        detail: "struct Student only defines the record layout; no memory is allocated until a variable is created.",
        highlightLines: [2, 3, 4, 5, 6],
        variables: [{ name: "Blueprint", value: "{roll, grade, cgpa}" }],
        output: "(type defined)",
      },
      {
        stepNumber: "02",
        title: "Create Record s1 in Memory",
        detail: "s1 allocates contiguous slots for roll=101, grade='A', and cgpa=8.9.",
        highlightLines: [8],
        variables: [
          { name: "s1.roll", value: "101" },
          { name: "s1.grade", value: "'A'" },
          { name: "s1.cgpa", value: "8.9" },
        ],
        output: "(s1 initialized)",
      },
      {
        stepNumber: "03",
        title: "Update Field via Arrow (->)",
        detail: "ptr points to &s1. Using ptr->cgpa = 9.2f updates s1's cgpa directly.",
        highlightLines: [9, 10],
        variables: [
          { name: "ptr", value: "→ &s1" },
          { name: "s1.cgpa", value: "9.2", note: "Updated via ->" },
        ],
        output: "(field updated)",
      },
      {
        stepNumber: "04",
        title: "Print Record Fields",
        detail: "Line 11 reads s1.roll and s1.cgpa with the dot operator and prints the record.",
        highlightLines: [11],
        variables: [{ name: "s1", value: "{101, 'A', 9.2}" }],
        output: "Roll 101: 9.2",
      },
    ],
    fullProgramTitle: "student_record.c",
    fullProgram: `#include <stdio.h>

struct Student {
    int roll;
    char name[20];
    float cgpa;
};

int main() {
    struct Student s1 = {101, "Ananya", 9.1f};
    struct Student *ptr = &s1;

    printf("ID: %d | Name: %s\\n", s1.roll, s1.name);
    printf("CGPA via pointer: %.1f\\n", ptr->cgpa);
    return 0;
}`,
    fullOutput: "ID: 101 | Name: Ananya\nCGPA via pointer: 9.1",
    quickCheck: [
      {
        id: "st-1",
        question: "How is a struct different from an array in C?",
        options: [
          "Arrays hold mixed types; structs hold one type",
          "Structs can group variables of different data types together",
          "Structs cannot be passed to functions",
          "Structs do not use RAM",
        ],
        correctIndex: 1,
        explanation:
          "Arrays require all elements to share the same type, whereas a struct combines heterogeneous members like int, char, and float.",
      },
      {
        id: "st-2",
        question: "Which operator accesses a struct member through a struct pointer?",
        options: ["& (ampersand)", ". (dot)", "-> (arrow)", ":: (scope)"],
        correctIndex: 2,
        explanation:
          "Use dot (.) on a struct variable (s1.roll) and arrow (->) on a struct pointer (ptr->roll).",
      },
      {
        id: "st-3",
        question: "What syntax detail is mandatory right after the closing brace } of a struct definition?",
        options: ["A colon :", "A semicolon ;", "The keyword end", "Parentheses ()"],
        correctIndex: 1,
        explanation:
          "Missing the trailing semicolon after struct Student { ... }; is one of the most common 1st-year compile errors.",
      },
    ],
  },
  {
    id: "file-handling",
    number: "07",
    title: "File Handling (FILE *fp)",
    shortTitle: "File Handling",
    category: "PERSISTENT STORAGE",
    tagline: "Save and read permanent disk files beyond program shutdown using FILE streams.",
    analogyTitle: "Opening, Writing, and Closing a Register",
    analogy:
      "RAM vanishes when your program closes. File handling is like opening a physical register book (fopen), writing or reading entries (fprintf / fscanf), and closing the cover (fclose) so nothing is lost.",
    syntaxTitle: "Open → Check NULL → Read/Write → Close",
    syntaxSummary:
      "Use FILE *fp = fopen(\"notes.txt\", \"w\"); with mode \"w\" (write/overwrite), \"a\" (append), or \"r\" (read). Always check fp != NULL and finish with fclose(fp).",
    syntaxSnippet: `FILE *fp = fopen("data.txt", "w");\nif (fp != NULL) {\n    fprintf(fp, "CGPA: 9.2\\n");\n    fclose(fp);\n}`,
    rememberTitle: "Know Your Modes: r, w, a",
    rememberBody:
      "\"w\" creates a new file or erases existing content; \"a\" adds to the end without erasing; \"r\" opens an existing file and returns NULL if missing.",
    trapTitle: "Forgetting NULL Check & fclose()",
    trapBody:
      "Opening a missing file in \"r\" mode returns NULL—reading from NULL crashes your program! Also, omitting fclose(fp) can leave buffered text unwritten on disk.",
    examTip:
      "EOF (End Of File) is a constant in <stdio.h> (typically -1). Loops like while ((ch = fgetc(fp)) != EOF) read text cleanly character by character.",
    traceTitle: "file_write.c — Stream Trace",
    traceCode: [
      "#include <stdio.h>",
      "int main() {",
      '    FILE *fp = fopen("log.txt", "w");',
      "    if (fp == NULL) {",
      "        return 1;",
      "    }",
      '    fprintf(fp, "Marks: 95\\n");',
      "    fclose(fp);",
      '    printf("Saved to log.txt\\n");',
      "    return 0;",
      "}",
    ],
    traceSteps: [
      {
        stepNumber: "01",
        title: "Open File Stream in Write Mode",
        detail: "fopen(\"log.txt\", \"w\") creates log.txt on disk and returns a FILE* stream handle.",
        highlightLines: [3],
        variables: [
          { name: "fp", value: "0x24A0 (open)" },
          { name: "Mode", value: '"w" (Write)' },
        ],
        output: "(stream opened)",
      },
      {
        stepNumber: "02",
        title: "Verify Stream is Not NULL",
        detail: "if (fp == NULL) checks for permission/path failure. Since fp is valid, line 5 is skipped.",
        highlightLines: [4],
        variables: [{ name: "fp != NULL", value: "TRUE" }],
        output: "(stream verified)",
      },
      {
        stepNumber: "03",
        title: "Write Text to Stream Buffer",
        detail: "fprintf writes \"Marks: 95\\n\" into the file stream buffer bound to log.txt.",
        highlightLines: [7],
        variables: [{ name: "log.txt buffer", value: '"Marks: 95\\n"' }],
        output: "(buffered to disk)",
      },
      {
        stepNumber: "04",
        title: "Flush & Close with fclose()",
        detail: "fclose(fp) flushes buffered bytes permanently to log.txt and frees the FILE handle.",
        highlightLines: [8, 9],
        variables: [
          { name: "fp", value: "Closed safely" },
          { name: "Disk log.txt", value: "Marks: 95" },
        ],
        output: "Saved to log.txt",
      },
    ],
    fullProgramTitle: "save_and_read_file.c",
    fullProgram: `#include <stdio.h>

int main() {
    FILE *fp = fopen("student.txt", "w");
    if (fp == NULL) {
        printf("Could not open file!\\n");
        return 1;
    }

    fprintf(fp, "B.Tech C Lab Score: 98\\n");
    fclose(fp);

    printf("Record saved permanently.\\n");
    return 0;
}`,
    fullOutput: "Record saved permanently.",
    quickCheck: [
      {
        id: "fh-1",
        question: "What does fopen(\"notes.txt\", \"r\") return if notes.txt does NOT exist?",
        options: [
          "It creates a new empty file",
          "It returns NULL",
          "It returns 0 as an integer",
          "It opens in append mode",
        ],
        correctIndex: 1,
        explanation:
          "Read mode (\"r\") only opens existing files. If the file cannot be found, fopen() returns NULL.",
      },
      {
        id: "fh-2",
        question: "Which fopen() mode adds new text to the END of an existing file without erasing old content?",
        options: ['"w"', '"r"', '"a"', '"x"'],
        correctIndex: 2,
        explanation:
          "\"a\" stands for append mode—it preserves existing data and writes new output at the end of the file.",
      },
      {
        id: "fh-3",
        question: "Why is calling fclose(fp) essential after writing to a file?",
        options: [
          "It deletes the temporary file",
          "It flushes buffered data to disk and releases the file handle",
          "It converts text to binary automatically",
          "It restarts main()",
        ],
        correctIndex: 1,
        explanation:
          "C buffers file output in RAM for speed. fclose(fp) guarantees all buffered bytes are flushed to disk and OS resources are freed.",
      },
    ],
  },
];

export function getTopicById(id: string | null | undefined): CTopic {
  return C_TOPICS.find((t) => t.id === id) ?? C_TOPICS[0];
}
