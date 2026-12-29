## Bug 1 – bug1_fixed.py
**Status**: PASS ✅  
**Test Case 1**: Input: `items = [10, 20, 30, 40, 50], n = 3`  
- **Expected Output**: `[30, 40, 50]`  
- **Actual Output**: `[30, 40, 50]` (assertion passed)  
**Test Case 2**: Input: `items = [10, 20, 30, 40, 50], n = 5`  
- **Expected Output**: `[10, 20, 30, 40, 50]`  
- **Actual Output**: `[10, 20, 30, 40, 50]` (assertion passed)  
**Test Case 3**: Input: `items = [10, 20, 30, 40, 50], n = 0`  
- **Expected Output**: `[]`  
- **Actual Output**: `[]` (assertion passed)  
**Notes**: Changed the loop start index to `max(0, len(items) - n)` and added a guard for `n <= 0` to eliminate the off-by-one bug and handle edge cases.

## Bug 2 – bug2_fixed.js
**Status**: PASS ✅  
**Test Case 1**: Input: `calculateDiscount(100, 20)`  
- **Expected Output**: `Final price: 80`  
- **Actual Output**: `Final price: 80`  
**Test Case 2**: Input: `calculateDiscount(50, 0)`  
- **Expected Output**: `50`  
- **Actual Output**: `50`  
**Test Case 3**: Input: `calculateDiscount(-10, 20)`  
- **Expected Output**: `-10` (no discount applied for non-positive price)  
- **Actual Output**: `-10`  
**Notes**: Added the missing closing curly brace `}` for the `if` block, resolving the `SyntaxError`.

## Bug 3 – bug3_fixed.py
**Status**: PASS ✅  
**Test Case 1**: Input: `numbers = []`  
- **Expected Output**: `0` (no `ZeroDivisionError`)  
- **Actual Output**: `0` (assertion passed)  
**Test Case 2**: Input: `numbers = [10, 20, 30]`  
- **Expected Output**: `20.0`  
- **Actual Output**: `20.0` (assertion passed)  
**Notes**: Added `if not numbers: return 0` before dividing by `len(numbers)` to prevent the runtime exception.

## Bug 4 – bug4_fixed.c
**Status**: PASS ✅  
**Test Case 1**: Input: `num = 4` (even number)  
- **Expected Output**: `is_even(4) == 1` and stdout: `4 is even`  
- **Actual Output**: `4 is even`  
**Test Case 2**: Input: `num = 7` (odd number)  
- **Expected Output**: `is_even(7) == 0` and stdout: `7 is odd`  
- **Actual Output**: `7 is odd`  
**Test Case 3**: Input: `num = 0` (zero)  
- **Expected Output**: `is_even(0) == 1` and stdout: `0 is even`  
- **Actual Output**: `0 is even`  
**Notes**: Compiled with `gcc bug4_fixed.c -o bug4_fixed && ./bug4_fixed`. Changed the condition from `n % 2 == 1` to `n % 2 == 0` to fix the inverted logic.

## Bug 5 – bug5_fixed.js
**Status**: PASS ✅  
**Test Case 1**: Input: `itemPrice = "50", taxAmount = 10`  
- **Expected Output**: `Total price: 60`  
- **Actual Output**: `Total price: 60`  
**Test Case 2**: Input: `itemPrice = 50, taxAmount = 10`  
- **Expected Output**: `60`  
- **Actual Output**: `60`  
**Notes**: Converted both arguments using `Number()` inside `addTax` so numeric addition is performed instead of string concatenation (`"5010"`).

## Bug 6 – bug6_fixed.js
**Status**: PASS ✅  
**Test Case 1 (Simulated normal payment)**: Input: `{ email: "user@example.com", amount: 100 }` with mocked delays (`validatePayment`: 200ms, `checkFraudRules`: 5000ms, `callPaymentGateway`: 10000ms, `updateTransactionRecord`: 500ms, `sendNotifications`: 15000ms)  
- **Expected Output**: Resolves payment result `{ status: "approved", id: "tx_123" }` in ~10.7s (under the 25s `criticalTimeout`) without waiting for `sendNotifications`.  
- **Actual Output**: Returned `{ status: "approved", id: "tx_123" }` in ~10.7s; notifications ran asynchronously via `processNonCriticalPath` with no timeout error.  
**Test Case 2 (Simulated fraud block)**: Input: payment matching a blocked fraud rule (`isBlocked: true`)  
- **Expected Output**: Rejects with `Error('fraud_detected')`.  
- **Actual Output**: Rejected with `Error('fraud_detected')`.  
**Notes**: Separated critical and non-critical paths using `Promise.all` / `Promise.allSettled` and enforced a `Promise.race` timeout guard of `25000ms`.
