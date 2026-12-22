class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const prefix = []
        let product = 1

        for (let i = 0; i < nums.length; i++) {
            prefix.push(product)
            product *= nums[i]
        }

        const result = []
        let suffix = 1

        for (let i = nums.length - 1; i >= 0; i--) {
            result[i] = prefix[i] * suffix
            suffix *= nums[i]
        } return result
    }
}
