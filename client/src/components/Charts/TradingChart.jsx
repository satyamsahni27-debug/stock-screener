import { useEffect, useRef } from 'react';
// 1. यहाँ हमने नए तरीके से CandlestickSeries को इंपोर्ट किया है
import { createChart, CandlestickSeries } from 'lightweight-charts';

const TradingChart = () => {
  const chartContainerRef = useRef();

  useEffect(() => {
    // चार्ट की सेटिंग्स (Dark Theme)
    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: 'solid', color: 'transparent' }, 
        textColor: '#94a3b8', 
      },
      grid: {
        vertLines: { color: '#1e293b' }, 
        horzLines: { color: '#1e293b' },
      },
      width: chartContainerRef.current.clientWidth,
      height: 350,
      timeScale: {
        timeVisible: true,
        borderVisible: false,
      },
      rightPriceScale: {
        borderVisible: false,
      },
    });

    // 2. वर्ज़न 5 का नया तरीका: chart.addSeries का इस्तेमाल
    const candlestickSeries = chart.addSeries(CandlestickSeries, {
      upColor: '#4ade80', 
      downColor: '#f87171', 
      borderVisible: false,
      wickUpColor: '#4ade80',
      wickDownColor: '#f87171',
    });

    // 3. डमी ऐतिहासिक डेटा
    candlestickSeries.setData([
      { time: '2026-07-01', open: 150.5, high: 155.2, low: 149.8, close: 154.1 },
      { time: '2026-07-02', open: 154.1, high: 156.5, low: 152.3, close: 152.8 },
      { time: '2026-07-03', open: 152.8, high: 158.1, low: 151.0, close: 157.5 },
      { time: '2026-07-04', open: 157.5, high: 160.0, low: 156.2, close: 159.2 },
      { time: '2026-07-05', open: 159.2, high: 162.5, low: 158.4, close: 161.8 },
      { time: '2026-07-06', open: 161.8, high: 163.0, low: 159.5, close: 160.2 },
      { time: '2026-07-07', open: 160.2, high: 165.5, low: 159.8, close: 164.5 },
      { time: '2026-07-08', open: 164.5, high: 168.2, low: 163.5, close: 167.8 },
      { time: '2026-07-09', open: 167.8, high: 172.0, low: 166.2, close: 171.5 },
    ]);

    // 4. स्क्रीन साइज़ बदलने पर चार्ट को रिस्पॉन्सिव बनाना
    const handleResize = () => {
      if (chartContainerRef.current) {
        chart.applyOptions({ width: chartContainerRef.current.clientWidth });
      }
    };
    window.addEventListener('resize', handleResize);

    // 5. Cleanup function
    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, []);

  return (
    <div className="w-full h-full relative">
      <div ref={chartContainerRef} className="absolute inset-0" />
    </div>
  );
};

export default TradingChart;