const calculateTotal = require('./task');

test('calculates the total price correctly', () => {
    expect(calculateTotal(10, 2)).toBe(20);
});