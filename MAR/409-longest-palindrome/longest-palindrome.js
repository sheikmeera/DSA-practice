/**
 * @param {string} s
 * @return {number}
 */
var longestPalindrome = function(s) {
    let freq = {};

    for (let char of s) {
        freq[char] = (freq[char] || 0) + 1;
    }

    let length = 0;
    let hasOdd = false;

    for (let char in freq) {
        if (freq[char] % 2 === 0) {
            length += freq[char];
        } else {
            length += freq[char] - 1;
            hasOdd = true;
        }
    }

    return hasOdd ? length + 1 : length;
};