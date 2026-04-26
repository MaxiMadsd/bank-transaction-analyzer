/**
 * Project: Bank Transaction Analyzer
 * Author: MaxiMadsd
 * Description: Script for filtering and analyzing financial data.
 */

// Тестовые данные (имитация ответа от API)
const transactions = [
  { id: 1, category: 'Food', amount: -1500, date: '2024-04-01' },
  { id: 2, category: 'Salary', amount: 50000, date: '2024-04-05' },
  { id: 3, category: 'Transport', amount: -500, date: '2024-04-07' },
  { id: 4, category: 'Entertainment', amount: -3000, date: '2024-04-10' },
  { id: 5, category: 'Food', amount: -1200, date: '2024-04-12' },
];

/**
 * Функция для анализа расходов
 * Использует современные методы массивов (filter, map, reduce)
 */
function analyzeSpends(data) {
  console.log("--- Отчет по операциям ---");

  // Фильтруем только расходы
  const onlySpends = data.filter(item => item.amount < 0);

  // Форматируем вывод каждой транзакции
  const report = onlySpends.map(item => {
    return `[${item.date}] ${item.category}: ${Math.abs(item.amount)} руб.`;
  });

  // Считаем общую сумму расходов
  const total = onlySpends.reduce((acc, curr) => acc + curr.amount, 0);

  // Вывод в консоль
  report.forEach(line => console.log(line));
  
  console.log("--------------------------");
  console.log(`Итого потрачено: ${Math.abs(total)} руб.`);
  console.log(`Количество покупок: ${onlySpends.length}`);
}

// Запуск приложения
analyzeSpends(transactions);
