class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const count = {}
        for (const num of nums) {
            count[num] = (count[num] || 0) + 1
        }
        const sorted = Object.entries(count)
            .sort((a, b) => b[1] - a[1]);
        const result = sorted.slice(0, k).map(([key]) => Number(key))
        return result
    }
}
