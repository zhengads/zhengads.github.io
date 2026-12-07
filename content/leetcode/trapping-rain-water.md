---
title: 接雨水
date: 2026-12-07
description: 一排柱子的宽度都是 1，高度由数组 height 给出。求雨停后，这些柱子之间总共能存多少水。
recall: 如果已经知道右边最高的墙是 2，左边至少有一堵高度为 3 的墙，为什么现在就能算出右指针这一格的水量？
---

## 我是怎么想通的

刚看到这题时我没有思路。看完讲解后，我自己写出了下面的双指针解法。对我来说，关键是先写出**第 `i` 格能接多少水**的公式。有了它，再看代码里的两条 `ans += ...`，就知道每个分支在算哪一格了。

## 第 i 格的水量公式

> 其实就是理论高度减去这格占据的高度。

这里的「理论高度」指这一格的水面最多能到多高，从地面量起。「这格占据的高度」就是脚下的柱高。两者之间的空隙才装得下水。

```text
water[i] = min(left_max[i], right_max[i]) - height[i]
```

站在第 `i` 根柱子上，往左看，从下标 `0` 到 `i` 的最高柱子是 `left_max[i]`。往右看，从 `i` 到末尾的最高柱子是 `right_max[i]`。两个范围都算上脚下这根柱子。

左右各找最高墙，是因为能挡水的墙可以隔着好几格。两面墙中较矮的那面决定水面高度，再高的水会从那一侧流走。减去脚下柱子的高度，才是这一格的水深。每格宽度为 1，把各格水深相加，就是总水量。

比如 `height = [3, 0, 1, 0, 2]`，取 `i = 2`。左边最高是 `3`，右边最高是 `2`，所以理论水面高度是 `min(3, 2) = 2`。底下已经被柱子占了 `1` 格，上面只能再装 `2 - 1 = 1` 格水。

## 怎么从公式写出双指针

公式里有 `i`，我的代码里却只有 `left` 和 `right`。**每轮的判断，其实是在决定这次取 `i = left` 还是 `i = right`。**

先把当前两端的柱高算进去。此时，`left_highest` 是从数组开头到 `left` 的最高墙，`right_highest` 是从 `right` 到数组末尾的最高墙。中间还没走完，但有一侧的水面已经能确定了。

| 这一轮的条件 | 为什么能确定水面 | 代入公式 |
| --- | --- | --- |
| `left_highest <= right_highest` | 取 `i = left`。这一格向左的最高墙恰好是 `left_highest`，向右已经见过至少同样高的墙。两边取较矮，结果就是 `left_highest`。 | 加上 `left_highest - height[left]`，再把 `left` 右移一格。 |
| `left_highest > right_highest` | 取 `i = right`。这一格向右的最高墙恰好是 `right_highest`，向左已经见过更高的墙。两边取较矮，结果就是 `right_highest`。 | 加上 `right_highest - height[right]`，再把 `right` 左移一格。 |

如果为每个 `i` 重新扫描左右两侧，时间是 `O(n²)`。也可以预先从左到右和从右到左各扫一次，把公式中的两组最高值存成表，再遍历一次求和。这三次遍历依次执行，时间是 `O(n)`。双指针进一步省下了两张表，只需记住两端到目前为止的最高墙，也不用复制 `height`。

## 用一个例子检验

仍然用 `[3, 0, 1, 0, 2]`。第一轮算最右边的柱子，水量是 `2 - 2 = 0`，于是 `right` 从下标 `4` 退到 `3`。

现在 `right` 脚下的柱高是 `0`，刚走过的右墙高 `2`，最左边已经有一堵高 `3` 的墙。即使中间藏着一堵高 `10` 的墙，这一格的水面仍然只能到 `2`。因此当场加上 `2 - 0 = 2`，就可以继续移动右指针。

| 下标 i | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| 柱高 | 3 | 0 | 1 | 0 | 2 |
| 这一格的水量 | 0 | 2 | 1 | 2 | 0 |

总水量是 `5`。循环用 `while left <= right`，因为两个指针相遇时还有一格待算。这一轮只进一个分支，算完后指针交错，每格恰好算一次。

## 可直接提交的正确代码

```python
class Solution:
    def trap(self, height: list[int]) -> int:
        n = len(height)
        left = 0
        left_highest = 0
        right = n - 1
        right_highest = 0
        ans = 0

        while left <= right:
            left_highest = max(left_highest, height[left])
            right_highest = max(right_highest, height[right])

            if left_highest <= right_highest:
                ans += left_highest - height[left]
                left += 1
            else:
                ans += right_highest - height[right]
                right -= 1

        return ans
```

每轮算完一格，时间为 `O(n)`，额外空间为 `O(1)`。
