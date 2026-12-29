#!/usr/bin/python3
"""Return the last n items of a list."""


def get_last_n(items, n):
    result = []
    for i in range(len(items) - n + 1, len(items)):
        result.append(items[i])
    return result


if __name__ == "__main__":
    nums = [10, 20, 30, 40, 50]
    print(get_last_n(nums, 3))
