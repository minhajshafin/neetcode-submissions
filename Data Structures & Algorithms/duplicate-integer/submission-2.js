class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const seen = {}
        for (let i = 0; i < nums.length; i++) {
            if (seen[nums[i]] !== undefined) return true
            else seen[nums[i]] = true
        }
        return false
    }
}