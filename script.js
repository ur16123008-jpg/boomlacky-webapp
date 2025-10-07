// Подключаем Telegram WebApp
const tg = window.Telegram.WebApp;
tg.expand(); // развернуть окно WebApp

function startGame(gameType) {
    // создаём объект с данными
    const data = {
        action: "start_game",
        game: gameType,
    };

    // отправляем боту
    tg.sendData(JSON.stringify(data));

    alert("Игра " + gameType + " запущена! Данные отправлены боту.");
}