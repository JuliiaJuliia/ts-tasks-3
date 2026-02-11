// Обобщенная функция, принимает три аргумента одного типа и возвращает массив
function makeTriple<T>(a: T, b: T, c: T): T[] {
    return [a, b, c];
}

// Тесты
console.log(makeTriple(1, 2, 3));         // [1, 2, 3]
console.log(makeTriple("a", "b", "c"));   // ["a", "b", "c"]
console.log(makeTriple(true, false, true)); // [true, false, true]

