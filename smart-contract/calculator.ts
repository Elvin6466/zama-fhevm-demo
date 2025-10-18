// Sadə toplama smart contract (FHEVM simulyasiyası)
export class Calculator {
  add(a: number, b: number): number {
    // Burada FHE əməliyyatı simulyasiya olunur
    return a + b;
  }
}

// Demo üçün instance yarat
export const calculator = new Calculator();
