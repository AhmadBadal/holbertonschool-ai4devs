#!/usr/bin/python3
"""Compute the average of a list of numbers."""


def calculate_average(numbers):
    total = 0
    for num in numbers:
        total += num
    return total / len(numbers)


if __name__ == "__main__":
    scores = []
    print("Average:", calculate_average(scores))
