const WebSocket = require('ws');

const port = process.env.PORT || 8080;

const wss = new WebSocket.Server({ port });

wss.on('connection', (ws) => {
  console.log('Клиент подключился');

  ws.on('message', (message) => {
    console.log(`Получено сообщение: ${message}`);
    ws.send('Сообщение получено');
  });

  ws.on('close', () => {
    console.log('Клиент отключился');
  });
});

console.log(`Сервер запущен на порту ${port}`);