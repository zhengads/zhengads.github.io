---
title: 最小栈
date: 2026-12-08
description: 设计一个支持入栈、出栈和查看栈顶的栈，并能在常数时间内取出当前最小值。
recall: 依次放入 3、5、2，再弹出 2。为什么栈顶的值是 5，却能直接读出最小值 3？
---

## 为什么每层要存两个数

依次放入 `3、5、2`，最小值是 `2`。弹出 `2` 后，栈回到了刚放完 `5` 的状态。如果放入 `5` 时就把当时的最小值 `3` 也记下来，现在就能直接读回它。

所以，每次 `append` 都把 `(val, current_min)` 这一对数作为一层存进去。**`val` 是 `value` 的缩写，就是这次传给 `push` 的值。** `current_min` 是从栈底到这一层的所有值中最小的那个。比如 `(5, 3)` 表示这一层放的是 `5`，放完以后整个栈的最小值是 `3`。

## 入栈时的两种情况

1. **栈是空的。** 第一个放进来的数就是最小值，所以 `current_min = val`。例如第一次调用 `push(3)`，存入 `(3, 3)`。
2. **栈里已经有数。** 先从栈顶那一对数中取出上一层的最小值 `previous_min`，再算 `current_min = min(val, previous_min)`。例如旧最小值是 `3`，放入 `5` 时存 `(5, 3)`，最小值沿用 `3`。接着放入 `2` 时存 `(2, 2)`，最小值更新为 `2`。

两种情况只在计算第二个数时不同。算好以后，都执行同一行 `self.stack.append((val, current_min))`。

## 我怎么理解后面的 [0] 和 [1]

弹出 `(2, 2)` 后，栈里剩下 `[(3, 3), (5, 3)]`。代码里的两次取值可以拆成下面几行。

```python
pair = self.stack[-1]  # 先选栈顶这一层，得到 (5, 3)
value = pair[0]        # 取这对数的第一个，得到 5
current_min = pair[1]  # 取这对数的第二个，得到 3
```

**`[-1]` 选哪一层，后面的 `[0]` 或 `[1]` 选这一层里的哪个数。** 因此 `top()` 返回 `self.stack[-1][0]`，`getMin()` 返回 `self.stack[-1][1]`。弹出一层时，值和这一层记录的最小值一起离开，上一层的记录仍然有效。

## 可直接提交的正确代码

```python
class MinStack:
    def __init__(self):
        self.stack = []

    def push(self, val: int) -> None:
        # val 是 value 的缩写，表示本次入栈的值
        if not self.stack:
            current_min = val
        else:
            previous_min = self.stack[-1][1]
            current_min = min(val, previous_min)

        self.stack.append((val, current_min))

    def pop(self) -> None:
        self.stack.pop()

    def top(self) -> int:
        return self.stack[-1][0]

    def getMin(self) -> int:
        return self.stack[-1][1]
```

`top()` 和 `getMin()` 都只读一次栈顶，耗时 `O(1)`。用 Python 列表在末尾入栈、出栈均摊耗时 `O(1)`。栈中有 `n` 个元素时保存 `n` 对数，空间为 `O(n)`。
