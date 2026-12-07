---
title: 三数之和
date: 2026-12-07
description: 给定一个整数数组，从三个不同下标取数，使它们的和为零。列出所有按数值去重的三元组，顺序不限。
recall: 固定第一个数后，如果当前和偏小，为什么可以丢掉左端？为什么此时要保留右端？
---

## 我的原思路

我用 `i` 固定第一个数，在它右边放一对指针找另外两个数。三个数的和偏小就把左指针右移，偏大就把右指针左移，等于零就记下答案。为了去重，我跳过了重复的 `nums[i]`，也写了跳过左右重复值的循环。

## 题解改了哪一步

**双指针的思路可以保留。要改的是命中后的代码缩进。** 初稿里只有 `ans.append(...)` 在 `else` 内，同时移动两端和跳过重复值的代码在 `else` 外。这样每轮都会多走这几步。

| 当前和 | 初稿实际执行 | 修正后执行 |
| --- | --- | --- |
| 小于零 | 左指针向右一步，然后再收缩两端、去重 | 只让 `left += 1` |
| 大于零 | 右指针向左一步，然后再收缩两端、去重 | 只让 `right -= 1` |
| 等于零 | 记录答案，收缩两端、去重 | 保留这组操作，全部放进 `else` |

移动方向依赖数组已经升序。固定 `i` 后，若当前和偏小，连最大的右端都配不上当前左端，左端就可以排除。右端还可能配上下一个更大的左端。和偏大时，同理可以排除右端。找到答案后，固定的第一个数与任一端的值已经决定了第三个值，两端相同的值都可以跳过。

## 用一个例子检验

取 `[-4, 0, 1, 3]`，固定 `-4`。第一次得到 `-4 + 0 + 3 = -1`，两种写法都会先把左端从 `0` 移到 `1`。

- **初稿**接着执行分支外的移动，左端走到 `3`，右端退到 `1`。指针交错，循环结束，返回 `[]`。
- **修正后**保留右端的 `3`，下一轮得到 `-4 + 1 + 3 = 0`，记录 `[-4, 1, 3]`。

## 可直接提交的正确代码

```python
class Solution:
    def threeSum(self, nums: list[int]) -> list[list[int]]:
        nums.sort()
        ans = []
        n = len(nums)

        for i in range(n - 2):
            if i > 0 and nums[i] == nums[i - 1]:
                continue
            left, right = i + 1, n - 1

            while left < right:
                total = nums[i] + nums[left] + nums[right]
                if total < 0:
                    left += 1
                elif total > 0:
                    right -= 1
                else:
                    ans.append([nums[i], nums[left], nums[right]])
                    left += 1
                    right -= 1
                    while left < right and nums[left] == nums[left - 1]:
                        left += 1
                    while left < right and nums[right] == nums[right + 1]:
                        right -= 1

        return ans
```

排序后，每个固定位置对应一次线性扫描，总时间为 `O(n²)`。双指针扫描只需 `O(1)` 辅助空间。计入 Python 排序的临时空间，最坏为 `O(n)`，另计输出。
