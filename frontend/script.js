// Smart contract-dan import (simulyasiya)
import { calculator } from '../smart-contract/calculator.ts';

window.calculate = function() {
  const num1 = parseInt(document.getElementById('num1').value);
  const num2 = parseInt(document.getElementById('num2').value);
  const result = calculator.add(num1, num2); // smart contract funksiyasını istifadə edirik
  document.getElementById('result').innerText = result;
}
