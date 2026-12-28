class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        nums.sort((a, b) => a - b);  //devido o array não se ordenado, vamos usar essse metodo para isso.

        let resultado = []; // a brir uma array 

        for (let i = 0; i < nums.length - 2; i++) {

            if (i > 0 && nums[i] === nums[i - 1]) {  // 
                continue;
            }

            if (nums[i] > 0) {
                break;
            }

            let l = i + 1;
            let r = nums.length - 1;

            while (l < r) {
                let soma = nums[i] + nums[l] + nums[r];

                if (soma < 0) {
                    l++;
                } else if (soma > 0) {
                    r--;
                } else {
                    resultado.push([nums[i], nums[l], nums[r]]);

                    l++;
                    r--;

                    while (l < r && nums[l] === nums[l - 1]) {
                        l++;
                    }

                    while (l < r && nums[r] === nums[r + 1]) {
                        r--;
                    }
                }
            }
        }

        return resultado;
    }
}