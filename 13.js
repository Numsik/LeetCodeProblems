
const symbols = [
  { symbol: 'I', value: 1 },
  { symbol: 'IV', value: 4 },
  { symbol: 'V', value: 5 },
  { symbol: 'IX', value: 9 },
  { symbol: 'X', value: 10 },
  { symbol: 'XL', value: 40 },
  { symbol: 'L', value: 50 },
  { symbol: 'XC', value: 90 },
  { symbol: 'C', value: 100 },
  { symbol: 'CD', value: 400 },
  { symbol: 'D', value: 500 },
  { symbol: 'CM', value: 900 },
  { symbol: 'M', value: 1000 },
]

var romanToInt = function(s){
    let value = 0;
    for(let i = 0; i < s.length; i++){
        for(let j = symbols.length - 1; j >= 0; j--){
            if(symbols[j].symbol === s.charAt(i) + s.charAt(i + 1)){
                value += symbols[j].value
                i++;
                break
            }else if(symbols[j].symbol === s.charAt(i)){
                value += symbols[j].value
                break
            }
        }    
    }
    return value
}
console.log(romanToInt("MCMXCIV"))
