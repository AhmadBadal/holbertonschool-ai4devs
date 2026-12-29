#!/usr/bin/python3
"""Return the last n items of a list."""


def get_last_n(items, n):
    """Return the last n elements safely."""
    if n <= 0:
        return []
    start = max(0, len(items) - n)
    result = []
    for i in range(start, len(items)):
        result.append(items[i])
    return result


if __name__ == "__main__":
    nums = [10, 20, 30, 40, 50]
    assert get_last_n(nums, 3) == [30, 40, 50]
    assert get_last_n(nums, 5) == [10, 20, 30, 40, 50]
    assert get_last_n(nums, 0) == []
    print("get_last_n([10, 20, 30, 40, 50], 3):", get_last_n(nums, 3))
