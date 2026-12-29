class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
      s = s.toLowerCase().replaceAll(/[^a-z0-9]/g,""); 
      let r = 0;
      let l =  s.length - 1 ;
      while( r <  l ){
        if(s[r] !== s[l]){
            return false;
        }else{
             r++;
            l--;
        }
      }
      return true
    }
}
