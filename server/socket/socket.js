import { Server } from 'socket.io';

let io;

export const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL || 'http://localhost:5173',
      methods: ['GET', 'POST'],
      credentials: true,
    },
  });

  io.on('connection', (socket) => {
    console.log(`[Socket] New client connected: ${socket.id}`);

    // कुछ डमी स्टॉक्स और ETFs जिनका हम रियल-टाइम प्राइस सिमुलेट करेंगे
    const stockSymbols = ['RELIANCE', 'TCS', 'HDFCBANK', 'TATAGOLD', 'NIFTYBEES'];

    // हर 2 सेकंड में रैंडम प्राइस अपडेट भेजना (मार्केट फ्लक्चुएशन सिमुलेशन)
    const priceInterval = setInterval(() => {
      const liveUpdates = stockSymbols.map((symbol) => ({
        symbol,
        price: (Math.random() * (2000 - 100) + 100).toFixed(2), // 100 से 2000 के बीच रैंडम प्राइस
        change: (Math.random() * 10 - 5).toFixed(2), // -5 से +5 के बीच चेंज
        timestamp: new Date(),
      }));

      // 'price-update' इवेंट नाम से डेटा फ्रंटएंड पर भेजना
      socket.emit('price-update', liveUpdates);
    }, 2000);

    socket.on('disconnect', () => {
      console.log(`[Socket] Client disconnected: ${socket.id}`);
      clearInterval(priceInterval); // मेमोरी लीक से बचने के लिए इंटरवल क्लियर करें
    });
  });

  return io;
};

export const getIo = () => {
  if (!io) {
    throw new Error('Socket.io not initialized!');
  }
  return io;
};