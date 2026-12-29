## Bug Report – bug1.py
- **File Name**: `prompting_debug_assistant/bug_snippets/bug1.py` (fixed in `bug_fixes/bug1_fixed.py`)
- **Summary**: Off-by-one error in loop range when returning the last `n` elements of a list.
- **Root Cause**: The `range()` start index used `len(items) - n + 1`, skipping the first required item and returning only `n - 1` elements.
- **Resolution**:
  - *AI Suggestion*: Change `range(len(items) - n + 1, len(items))` to `range(len(items) - n, len(items))` (or slice with `items[-n:]`).
  - *Manual Edits*: Added a guard `if n <= 0: return []` and used `max(0, len(items) - n)` to safely handle `n == 0` and `n > len(items)` without negative indexing bugs.
- **Lesson Learned**: Always test loop boundaries and edge cases (`n = 0`, `n = len(items)`, `n > len(items)`) with assertions.

## Bug Report – bug2.js
- **File Name**: `prompting_debug_assistant/bug_snippets/bug2.js` (fixed in `bug_fixes/bug2_fixed.js`)
- **Summary**: Syntax error prevented `calculateDiscount` from executing.
- **Root Cause**: The `if (price > 0 && percent >= 0)` block was missing its closing curly brace `}`, causing a `SyntaxError`.
- **Resolution**:
  - *AI Suggestion*: Add the missing closing brace `}` right after `return price - discount;`.
  - *Manual Edits*: Verified with additional test cases (`percent = 0` and negative `price`).
- **Lesson Learned**: Use consistent indentation and editor/linter syntax checks to catch unclosed blocks immediately.

## Bug Report – bug3.py
- **File Name**: `prompting_debug_assistant/bug_snippets/bug3.py` (fixed in `bug_fixes/bug3_fixed.py`)
- **Summary**: Runtime exception (`ZeroDivisionError`) when computing the average of an empty list.
- **Root Cause**: `calculate_average` divided `total` by `len(numbers)` without checking if `numbers` was empty.
- **Resolution**:
  - *AI Suggestion*: Add a guard clause `if not numbers: return 0` before the division (or use `try/except ZeroDivisionError`).
  - *Manual Edits*: Chose the explicit `if not numbers:` guard for clarity and added assertions for both `[]` and `[10, 20, 30]`.
- **Lesson Learned**: Validate inputs and handle empty collections before performing division or aggregation.

## Bug Report – bug4.c
- **File Name**: `prompting_debug_assistant/bug_snippets/bug4.c` (fixed in `bug_fixes/bug4_fixed.c`)
- **Summary**: Logical error in `is_even` caused even and odd classifications to be inverted.
- **Root Cause**: The condition checked `n % 2 == 1` instead of `n % 2 == 0`, returning `1` (true) for odd numbers and `0` (false) for even numbers.
- **Resolution**:
  - *AI Suggestion*: Update the condition to `if (n % 2 == 0)`.
  - *Manual Edits*: Compiled with `gcc` and verified across even (`4`), odd (`7`), and zero (`0`) inputs.
- **Lesson Learned**: Test boolean predicates with both true and false cases (including `0` and odd values) instead of relying on a single sample input.

## Bug Report – bug5.js
- **File Name**: `prompting_debug_assistant/bug_snippets/bug5.js` (fixed in `bug_fixes/bug5_fixed.js`)
- **Summary**: Misuse of data types caused string concatenation (`"5010"`) instead of numeric addition (`60`).
- **Root Cause**: `itemPrice` was passed as a string (`"50"`), causing JavaScript's `+` operator to concatenate `itemPrice` and `taxAmount` as strings.
- **Resolution**:
  - *AI Suggestion*: Coerce arguments with `Number(price) + Number(tax)` inside `addTax` (or change `itemPrice` to a numeric literal).
  - *Manual Edits*: Kept `Number()` conversion inside `addTax` so the function safely handles both numeric strings and numbers.
- **Lesson Learned**: Explicitly validate or convert input types before arithmetic operations in dynamically typed languages like JavaScript.

## Bug Report – bug6.js
- **File Name**: `prompting_debug_assistant/bug_snippets/bug6.js` (fixed in `bug_fixes/bug6_fixed.js`)
- **Summary**: Sequential async execution caused payment processing to exceed the 30s timeout (~31.2s average), throwing `transaction_timeout`.
- **Root Cause**: Both fraud rule evaluations (`checkFraudRules`) and non-critical notifications (`sendNotifications`) were awaited sequentially inside the critical payment path.
- **Resolution**:
  - *AI Suggestion*: Move `sendNotifications` out of the critical path to run asynchronously, execute fraud checks in parallel using `Promise.allSettled()`, and add a timeout guard with `Promise.race`.
  - *Manual Edits*: Tuned `criticalTimeout` to `25000ms` and streamlined the class structure to stay clean and concise (under 40 lines).
- **Lesson Learned**: Decouple non-critical side effects from critical request paths and parallelize independent I/O operations to prevent cascading timeouts.
