// Обобщенная функция для получения последнего элемента массива
function getLastElement<T>(arr: T[]): T | undefined {
    return arr[arr.length - 1];
}

// Тесты
console.log(getLastElement([1, 2, 3]));      // 3
console.log(getLastElement(["a", "b", "c"])); // "c"
console.log(getLastElement([]));             // undefined

