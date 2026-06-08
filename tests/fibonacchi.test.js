// import {test, expect, describe} from "@jest/globals";
//
// test('5 numbers of Fibonacchi', () => {
//     const result = [...new FibonacciRange(5)];
//     expect(result).toEqual([0, 1, 1, 2, 3]);
// });
//
// test('8 numbers of Fibonacchi', () => {
//     const result = [...new FibonacciRange(8)];
//     expect(result).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
// });
//
// // Тестируем граничные значения (0 и 1)
// test('return empty array if 0 ', () => {
//     const result = [...new FibonacciRange(0)];
//     expect(result).toEqual([]);
// });
//
// test('return 1 element if limit 1', () => {
//     const result = [...new FibonacciRange(1)];
//     expect(result).toEqual([0]);
// });
//
// test('return an empty array if the limit is negative ', () => {
//     const result = [...new FibonacciRange(-5)];
//     expect(result).toEqual([]);
// });

import { FibonacciRange } from '../iterator/fibonacchi.js';

test('5 numbers of Fibonacchi', () => {
    const result = [...new FibonacciRange(5)];
    expect(result).toEqual([0, 1, 1, 2, 3]);
});

test('8 numbers of Fibonacchi', () => {
    const result = [...new FibonacciRange(8)];
    expect(result).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
});

test('return empty array if 0 ', () => {
    const result = [...new FibonacciRange(0)];
    expect(result).toEqual([]);
});

test('return 1 element if limit 1', () => {
    const result = [...new FibonacciRange(1)];
    expect(result).toEqual([0]);
});

test('return an empty array if the limit is negative ', () => {
    const result = [...new FibonacciRange(-5)];
    expect(result).toEqual([]);
});