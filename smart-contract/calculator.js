"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculator = exports.Calculator = void 0;
// Sadə toplama smart contract (FHEVM simulyasiyası)
var Calculator = /** @class */ (function () {
    function Calculator() {
    }
    Calculator.prototype.add = function (a, b) {
        // Burada FHE əməliyyatı simulyasiya olunur
        return a + b;
    };
    return Calculator;
}());
exports.Calculator = Calculator;
// Demo üçün instance yarat
exports.calculator = new Calculator();
