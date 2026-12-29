#!/usr/bin/python3
"""Compute the average of a list of numbers."""


def calculate_average(numbers):
    """Return average or 0 if list is empty."""
    if not numbers:
        return 0
    total = 0
    for num in numbers:
        total += num
    return total / len(numbers)


if __name__ == "__main__":
    assert calculate_average([]) == 0
    assert calculate_average([10, 20, 30]) == 20.0
    print("Average ([]):", calculate_average([]))
    print("Average ([10, 20, 30]):", calculate_average([10, 20, 30]))
