// Интерфейс для функции, которая принимает строку и возвращает boolean
interface StringToBooleanFunction {
    (input: string): boolean;
}

// Реализация функции: проверка, пустая ли строка
const isEmpty: StringToBooleanFunction = (input) => input.trim().length === 0;

// Тест
console.log(isEmpty(""));       // true
console.log(isEmpty("Hello"));  // false

