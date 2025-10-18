// Sadə smart contract simulyasiyası frontend-də
const calculator = {
  add: (a, b) => a + b
};

window.calculate = function() {
  const num1 = parseInt(document.getElementById('num1').value);
  const num2 = parseInt(document.getElementById('num2').value);
  const result = calculator.add(num1, num2);
  document.getElementById('result').innerText = result;
};
