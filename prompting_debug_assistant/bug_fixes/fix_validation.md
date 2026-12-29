## Bug 1 – bug1_fixed.py
**Input**: `[10, 20, 30, 40, 50], n=3` (also tested `n=5` and `n=0`)  
**Expected Output**: `[30, 40, 50]`  
**Actual Output**: `[30, 40, 50]` ✅  
**Notes**: Added a guard for `n <= 0` and used `max(0, len(items) - n)` to handle edge cases cleanly.

## Bug 2 – bug2_fixed.js
**Input**: `calculateDiscount(100, 20)`  
**Expected Output**: `Final price: 80`  
**Actual Output**: `Final price: 80` ✅  
**Notes**: Added the missing closing curly brace `}` for the `if` statement.

## Bug 3 – bug3_fixed.py
**Input**: `[]` and `[10, 20, 30]`  
**Expected Output**: `0` and `20.0`  
**Actual Output**: `0` and `20.0` ✅  
**Notes**: Added `if not numbers: return 0` before dividing by `len(numbers)` to prevent `ZeroDivisionError`.

## Bug 4 – bug4_fixed.c
**Input**: `num = 4`  
**Expected Output**: `4 is even`  
**Actual Output**: `4 is even` ✅  
**Notes**: Changed the condition from `n % 2 == 1` to `n % 2 == 0`.

## Bug 5 – bug5_fixed.js
**Input**: `itemPrice = "50", taxAmount = 10`  
**Expected Output**: `Total price: 60`  
**Actual Output**: `Total price: 60` ✅  
**Notes**: Converted both arguments using `Number()` inside `addTax` so numeric addition is performed instead of string concatenation.

## Bug 6 – bug6_fixed.js
**Input**: Payment transaction with simulated fraud checks and notification services  
**Expected Output**: Payment completes on the critical path within timeout while notifications run asynchronously  
**Actual Output**: Critical path completes in parallel without blocking on notifications ✅  
**Notes**: Separated critical and non-critical operations using `Promise.all` / `Promise.allSettled` and added a `Promise.race` timeout guard.
