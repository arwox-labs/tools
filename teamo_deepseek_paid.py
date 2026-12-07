def triangular(n):
    if n < 0:
        raise ValueError("n must be nonnegative")
    return n * (n + 1) // 2
