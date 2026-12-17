class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const count = {}
        for(let i = 0; i < nums.length; i++){
            let needed = target - nums[i]
            if(count[needed] !== undefined) return [count[needed], i]
            count[nums[i]] = i
        } return -1
    }
}
