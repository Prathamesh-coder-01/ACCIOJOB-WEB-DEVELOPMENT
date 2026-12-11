/*




1. Time Complexity

Time complexity measures the number of operations an algorithm performs relative to the input size (\(n\)).
• \(O(1)\) — Constant Time: Takes the same amount of time regardless of input size (e.g., accessing an array element by index).
• \(O(\log n)\) — Logarithmic Time: Cuts the problem size in half each step (e.g., Binary Search).
• \(O(n)\) — Linear Time: Runtime grows directly in proportion to input size (e.g., looping through an array once).
• \(O(n \log n)\) — Linearithmic Time: Common in efficient sorting algorithms (e.g., Merge Sort, Quick Sort).
• \(O(n^2)\) — Quadratic Time: Runtime grows by the square of the input size, usually from nested loops (e.g., Bubble Sort).
• \(O(2^n)\) — Exponential Time: Runtime doubles with each addition to the input (e.g., naive recursive Fibonacci).

2. Space Complexity

Space complexity measures the total memory an algorithm needs to run, including both the input data and any auxiliary space (extra variables, data structures, or recursion call stacks) created during execution.


Complexity	Description	Common Example
\(O(1)\)	Uses a fixed amount of extra memory.	Swapping two variables using a temporary variable.
\(O(n)\)	Extra memory grows linearly with input size.	Creating a copy of an array or a hash map of \(n\) items.
\(O(n^2)\)	Extra memory grows quadratically.	Creating a 2D matrix of size \(n \times n\).

*/
