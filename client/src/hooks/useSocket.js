import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const useSocket = (url) => {
  const [socket, setSocket] = useState(null);
  const [liveData, setLiveData] = useState([]);

  useEffect(() => {
    // बैकएंड सॉकेट सर्वर से कनेक्ट करें
    const socketInstance = io(url);
    setSocket(socketInstance);

    // 'price-update' इवेंट को लिसन करें (जो हमने बैकएंड में बनाया था)
    socketInstance.on('price-update', (data) => {
      setLiveData(data);
    });

    // जब कंपोनेंट अनमाउंट हो, तो कनेक्शन क्लोज कर दें (मेमोरी लीक से बचने के लिए)
    return () => {
      socketInstance.disconnect();
    };
  }, [url]);

  return { socket, liveData };
};

export default useSocket;