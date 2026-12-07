---
title: 盛最多水的容器
date: 2026-12-07
description: 数组的下标是竖线的位置，元素值是高度。选两根线与横轴组成容器，求能盛水的最大面积。
recall: 两端分别高 3 和 8 时，如果保留高度为 3 的线，把另一端向内换，面积还有可能变大吗？
---

## 我的原思路

我用两层 `for` 循环枚举左右端点。每选一对，就算 `(right - left) * min(height[left], height[right])`，用 `ans` 保存最大面积。宽度取两根线的下标差，水面高度取两根线中较矮的那个值。

## 题解改了哪一步

**第一步，补全枚举边界。** 初稿的左端写成 `range(n - 2)`，右端写成 `range(left + 1, n - 1)`。Python 的 `range` 不包含终点，所以最后一根线从未参与计算。只改下面两行，就能正确枚举所有组合，时间为 `O(n²)`。

```python
for left in range(n - 1):
    for right in range(left + 1, n):
        area = (right - left) * min(height[left], height[right])
        ans = max(ans, area)
```

**第二步，用面积公式排除整批组合。** 题解沿用同一个公式，从最左和最右开始算。如果左线较矮，保留这根左线，无论右端换成哪一根，水面都高不过左线，宽度还会缩小。这些组合都无法超过刚算过的面积，所以可以一次排除当前左线。右线较矮时同理，两端等高时任选一端移动。全程保留原数组顺序，因为下标差就是宽度。

## 用一个例子检验

取 `[3, 1, 4]`。初稿只检查下标 `(0, 1)`，得到面积 `1`，漏掉了两端组成的面积 `2 × 3 = 6`。

| 写法 | 依次检查的下标对 | 返回值 |
| --- | --- | --- |
| 初稿 | `(0, 1)` | `1` |
| 只修边界 | `(0, 1)`、`(0, 2)`、`(1, 2)` | `6` |
| 双指针 | `(0, 2)`、`(1, 2)` | `6` |

双指针第一步就算到了 `6`。此时左线高 `3`，右线高 `4`。保留左线再改选中间那根，宽度只剩 `1`，即使中间那根再高，面积也至多是 `3`。这就解释了为什么能直接跳过 `(0, 1)`。

## 可直接提交的正确代码

```python
class Solution:
    def maxArea(self, height: list[int]) -> int:
        left, right = 0, len(height) - 1
        ans = 0

        while left < right:
            area = (right - left) * min(height[left], height[right])
            ans = max(ans, area)
            if height[left] <= height[right]:
                left += 1
            else:
                right -= 1

        return ans
```

每轮排除一个端点，最多计算 `n - 1` 次面积，时间为 `O(n)`，额外空间为 `O(1)`。
