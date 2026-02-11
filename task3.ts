// Тип функции для сравнения двух строк
type CompareStrings = (a: string, b: string) => boolean;

// Реализация функции
const areEqual: CompareStrings = (a, b) => a === b;

// Тест
console.log(areEqual("hello", "hello")); // true
console.log(areEqual("hello", "world")); // false

