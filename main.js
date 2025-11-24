function printerError(s) {
    // your code
    //given string of color code
    //return error rate
    //letters w/o error are  a to m
    //   s="aaabbbbhaijjjm"
    // printer_error(s) => "0/14"
    //deter string length
    //check each to determine error.
    //check if string includes errors, return how many errors out the string
    
  let errorChars = 'nopqrstuvwxyz'.split('')
  
  let result = s.split('').filter((x) => errorChars.some((a)=> a === x))

    return `${result.length}/${s.length}`
}

// function printerError(s) {
//   let charError = "nopqrstuvwxyz".split("");
//   let arrayError = s.split("").filter((x) => charError.some((a) => a === x));
  
//   return `${arrayError.length}/${s.length}`
// }

console.log(printerError('aaabbbbhaijjjm')) //0/14