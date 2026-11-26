class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        const n = prices.length;
        let i = 0;
        let j = 1;
        let maxProfit = 0;
        while(j < n) {
            if(prices[i] < prices[j]) {
                maxProfit = Math.max(maxProfit, prices[j] - prices[i])
            }
            else if(prices[j] <= prices[i]) {
                i = j

            }
            
            j++
        }
        return maxProfit
        
    }
}
