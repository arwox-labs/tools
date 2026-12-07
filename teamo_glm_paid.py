def triangular(n):
    if n < 0:
        raise ValueError("n must be a nonnegative integer")
    return n * (n + 1) // 2
