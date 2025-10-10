function calculateNumbers(var1, var2) {
    const sum = var1 + var2;
    const difference = var1 - var2;
    const product = var1 * var2;
    const quotient = var2 !== 0 ? var1 / var2 : null; // Avoid division by zero

    return {
        sum: sum,
        difference: difference,
        product: product,
        quotient: quotient
    };
}

// Example usage:
const result = calculateNumbers(10, 5);
console.log(result); // { sum: 15, difference: 5, product: 50, quotient: 2 }