#include <stdio.h>

int is_even(int n) {
    if (n % 2 == 1) {
        return 1;
    }
    return 0;
}

int main(void) {
    int num = 4;
    if (is_even(num)) {
        printf("%d is even\n", num);
    } else {
        printf("%d is odd\n", num);
    }
    return 0;
}
