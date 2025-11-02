let num = 3;
let factorial = factorialCalculator(num);
let resultMsg = "Factorial of " + num + " is " + factorial;

function factorialCalculator(num) {
  let result =1;
  for(let i = 1; i <=num; i++) {
    result*=i;
  }
  return result;
}

console.log(resultMsg);