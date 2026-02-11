// Функция принимает массив чисел и возвращает сумму четных
const sumEvenNumbers = (numbers: number[]): number => {
    return numbers
        .filter(num => num % 2 === 0)
        .reduce((sum, num) => sum + num, 0);
};

// Тест
const nums = [1, 2, 3, 4, 5, 6];
console.log(sumEvenNumbers(nums)); // 2 + 4 + 6 = 12
 
