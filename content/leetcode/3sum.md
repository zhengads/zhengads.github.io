---
title: 三数之和
date: 2026-12-07
description: 给定一个整数数组，从三个不同下标取数，使它们的和为零。列出所有按数值去重的三元组，顺序不限。
recall: 固定第一个数后，如果当前和偏小，为什么可以丢掉左端？为什么此时要保留右端？
---

## 从三数之和变成两数之和

先将数组升序排列。固定第一个数 `nums[i]`，剩下的问题就是在它右侧找两个数，使它们的和等于 `-nums[i]`。让 `left` 从 `i + 1` 出发，让 `right` 从数组末尾出发。

- **和偏小，只动左端。** 当前右端已经是区间里最大的数。即便与它配对，当前左端仍然太小，所以可以排除这个左端。右端还可能与下一个更大的左端配成答案。
- **和偏大，只动右端。** 当前左端已经是区间里最小的数，与它配对尚且超出目标，所以可以排除这个右端。
- **和为零，记录后两端都动。** 固定第一个数和左端的值后，能配对的右端值也就确定了。跳过两端的相同值，可以继续寻找下一组不同的答案。外层同样跳过重复的第一个数。

## 初稿在哪里漏了解

初稿已经写出了「固定一个数，再用双指针」的主体，也对第一个数做了去重。命中后的两次移动和去重循环与 `if` 平级，导致三个分支走完都会执行它们。

用 `[-4, 0, 1, 3]` 手推。固定 `-4`，第一次计算是 `-4 + 0 + 3 = -1`。此时只把左端从 `0` 移到 `1`，下一次就是 `-4 + 1 + 3 = 0`。初稿在这一轮又把两端各移一次，指针交错，直接漏掉了 `[-4, 1, 3]`。

## Python 实现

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
