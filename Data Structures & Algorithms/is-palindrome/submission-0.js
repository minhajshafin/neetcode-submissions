class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const cleaned = s.replace(/[^a-zA-Z0-9]/g, "")
        const reverse = cleaned.split("").reverse().join("")
        return cleaned.toLowerCase() === reverse.toLowerCase()
    }
}
