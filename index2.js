// Имитируем базу данных пользователей
const usersDB = [
    { id: 1, name: "Максим", role: "Developer" },
    { id: 2, name: "Иван", role: "Admin" }
];

// Функция-имитация запроса к серверу (занимает 2 секунды)
function getUserFromServer(id) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const user = usersDB.find(u => u.id === id);
            resolve(user);
        }, 2000); // Задержка 2 секунды
    });
}

// Асинхронная функция для отображения
async function showUserProfile(userId) {
    console.log("Загрузка данных пользователя...");

    // БЕЗ await код бы пошел дальше, не дождавшись юзера
    const user = await getUserFromServer(userId); 

    console.log(`Данные получены: Привет, ${user.name}! Твоя роль: ${user.role}`);
}

showUserProfile(1);
