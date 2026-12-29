## Bug 1 – bug1.py
**Intended Behavior**: Return the last `n` items of a list.  
**Issue Type**: Off-by-one error.  
**Notes**: The `range()` start index uses `len(items) - n + 1`, so it skips the first required item and returns only `n - 1` elements.

## Bug 2 – bug2.js
**Intended Behavior**: Calculate the discounted price when `price` is positive and `percent` is non-negative.  
**Issue Type**: Syntax error.  
**Notes**: The `if` block is missing its closing curly brace `}`, causing a `SyntaxError` when running the script.

## Bug 3 – bug3.py
**Intended Behavior**: Compute and return the average of a list of numbers, even if the list is empty.  
**Issue Type**: Runtime exception.  
**Notes**: Calling `calculate_average([])` raises a `ZeroDivisionError` because the function divides by `len(numbers)` without checking for zero.

## Bug 4 – bug4.c
**Intended Behavior**: Check whether an integer is even (`is_even` should return `1` for even numbers and `0` for odd numbers).  
**Issue Type**: Logical error.  
**Notes**: The condition checks `n % 2 == 1` instead of `n % 2 == 0`, so the function returns the opposite result.

## Bug 5 – bug5.js
**Intended Behavior**: Add two numeric values (`price` and `tax`) and print the total numeric price (`60`).  
**Issue Type**: Misuse of data types.  
**Notes**: Because `itemPrice` is a string (`"50"`), the `+` operator performs string concatenation instead of addition, producing `"5010"`.

## Bug 6 – bug6.js
**Intended Behavior**: Process e-commerce payments reliably within the 30-second timeout limit without failing valid transactions.  
**Issue Type**: Logical error / Runtime exception (performance bottleneck causing `transaction_timeout`).  
**Notes**: All operations—including non-critical notifications (`sendNotifications`) and fraud rule evaluations (`checkFraudRules`)—run sequentially with `await`. Total average execution time reaches ~31.2s, exceeding the 30s timeout and failing ~15% of payments.
