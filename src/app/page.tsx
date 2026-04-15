'use client'
import React, { useState, useEffect } from 'react';
import TradingChart from './componets/TradingChart';
import axios from 'axios';


const Home: React.FC = () => {
  const [symbol, setSymbol] = useState('TCS.BSE');
  const [data, setData] = useState<{ time: string; value: number }[]>([]);


  
  useEffect(() => {
    const fetchStockData = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/market-data?symbol=${symbol}`);
        const timeSeries = response.data['Time Series (5min)'];

        if (timeSeries) {
          const chartData = Object.keys(timeSeries).map((timestamp) => ({
            time: timestamp,
            value: parseFloat(timeSeries[timestamp]['1. open']),
          }));
          setData(chartData.reverse());
        }
      } catch (error) {
        console.error('Error fetching stock data:', error);
      }
    };

    fetchStockData();
  }, [symbol]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Trading Dashboard</h1>
      <input
        type="text"
        value={symbol}
        onChange={(e) => setSymbol(e.target.value)}
        className="border p-2 rounded mb-4"
        placeholder="Enter Stock Symbol (e.g., TCS.BSE)"
      />
      <TradingChart symbol={symbol} data={data} />
    </div>
  );
};

export default Home;
