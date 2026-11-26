class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
       const n = prices.length;
       let MaxProfit = 0;
       for(let i=0;i<n;i++) {
        for(let j=i+1;j<n;j++) {
            if(prices[i] < prices[j]) {
                MaxProfit =  Math.max(MaxProfit,prices[j]-prices[i])
            }
        }
       }
       return MaxProfit

    }
}
