'use client'

import { useState, useEffect } from 'react'

interface Indicator {
  name: string
  value: number
  signal: 'buy' | 'sell' | 'hold'
  description: string
  timeframe: string
}

interface StockIndicator {
  symbol: string
  name: string
  price: number
  change: number
  indicators: Indicator[]
}

export default function TradingIndicators() {
  const [selectedStock, setSelectedStock] = useState<string>('BBCA')
  const [timeframe, setTimeframe] = useState<string>('1D')
  const [liveData, setLiveData] = useState<any>({})

  const stockIndicators: StockIndicator[] = [
    {
      symbol: 'BBCA',
      name: 'Bank Central Asia',
      price: 8750,
      change: 2.3,
      indicators: [
        { name: 'RSI', value: 65, signal: 'hold', description: 'Relative Strength Index', timeframe: '14' },
        { name: 'MACD', value: 125, signal: 'buy', description: 'Moving Average Convergence Divergence', timeframe: '12,26,9' },
        { name: 'SMA 20', value: 8600, signal: 'buy', description: 'Simple Moving Average 20 hari', timeframe: '20' },
        { name: 'EMA 50', value: 8450, signal: 'buy', description: 'Exponential Moving Average 50 hari', timeframe: '50' },
        { name: 'Bollinger Bands', value: 8900, signal: 'hold', description: 'Upper Band', timeframe: '20,2' },
        { name: 'Volume', value: 1500000, signal: 'buy', description: 'Volume Analysis', timeframe: '1D' },
      ]
    },
    {
      symbol: 'UNVR',
      name: 'Unilever Indonesia',
      price: 4320,
      change: 1.2,
      indicators: [
        { name: 'RSI', value: 58, signal: 'hold', description: 'Relative Strength Index', timeframe: '14' },
        { name: 'MACD', value: 45, signal: 'hold', description: 'Moving Average Convergence Divergence', timeframe: '12,26,9' },
        { name: 'SMA 20', value: 4280, signal: 'buy', description: 'Simple Moving Average 20 hari', timeframe: '20' },
        { name: 'EMA 50', value: 4250, signal: 'buy', description: 'Exponential Moving Average 50 hari', timeframe: '50' },
        { name: 'Bollinger Bands', value: 4400, signal: 'hold', description: 'Upper Band', timeframe: '20,2' },
        { name: 'Volume', value: 800000, signal: 'hold', description: 'Volume Analysis', timeframe: '1D' },
      ]
    },
    {
      symbol: 'TLKM',
      name: 'Telkom Indonesia',
      price: 3450,
      change: -0.5,
      indicators: [
        { name: 'RSI', value: 42, signal: 'sell', description: 'Relative Strength Index', timeframe: '14' },
        { name: 'MACD', value: -25, signal: 'sell', description: 'Moving Average Convergence Divergence', timeframe: '12,26,9' },
        { name: 'SMA 20', value: 3480, signal: 'sell', description: 'Simple Moving Average 20 hari', timeframe: '20' },
        { name: 'EMA 50', value: 3500, signal: 'sell', description: 'Exponential Moving Average 50 hari', timeframe: '50' },
        { name: 'Bollinger Bands', value: 3550, signal: 'hold', description: 'Upper Band', timeframe: '20,2' },
        { name: 'Volume', value: 1200000, signal: 'hold', description: 'Volume Analysis', timeframe: '1D' },
      ]
    }
  ]

  const currentStock = stockIndicators.find(stock => stock.symbol === selectedStock)

  useEffect(() => {
    // Simulate real-time data updates
    const interval = setInterval(() => {
      setLiveData(prev => ({
        ...prev,
        [selectedStock]: {
          price: currentStock?.price + (Math.random() - 0.5) * 50,
          timestamp: new Date().toLocaleTimeString('id-ID')
        }
      }))
    }, 2000)

    return () => clearInterval(interval)
  }, [selectedStock, currentStock])

  const getSignalColor = (signal: string) => {
    switch (signal) {
      case 'buy': return 'bg-green-100 text-green-800 border-green-300'
      case 'sell': return 'bg-red-100 text-red-800 border-red-300'
      case 'hold': return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      default: return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  const getSignalIcon = (signal: string) => {
    switch (signal) {
      case 'buy': return '📈'
      case 'sell': return '📉'
      case 'hold': return '⏸️'
      default: return '➡️'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-islamic-green mb-2">Indikator Trading Real-Time</h2>
        <p className="text-gray-600">Analisis teknikal untuk saham syariah dengan indikator terkini</p>
      </div>

      {/* Stock Selector */}
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Pilih Saham
            </label>
            <select
              value={selectedStock}
              onChange={(e) => setSelectedStock(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-islamic-green focus:border-transparent"
            >
              {stockIndicators.map(stock => (
                <option key={stock.symbol} value={stock.symbol}>
                  {stock.symbol} - {stock.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Timeframe
            </label>
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-islamic-green focus:border-transparent"
            >
              <option value="1D">1 Hari</option>
              <option value="1W">1 Minggu</option>
              <option value="1M">1 Bulan</option>
              <option value="3M">3 Bulan</option>
              <option value="1Y">1 Tahun</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Update Terakhir
            </label>
            <div className="px-4 py-2 bg-gray-100 rounded-lg">
              <p className="font-semibold text-islamic-green">
                {liveData[selectedStock]?.timestamp || new Date().toLocaleTimeString('id-ID')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Current Stock Info */}
      {currentStock && (
        <div className="card-islamic p-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-2xl font-bold text-islamic-green">{currentStock.symbol}</h3>
              <p className="text-gray-700">{currentStock.name}</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold">
                Rp {liveData[selectedStock]?.price?.toFixed(0) || currentStock.price.toLocaleString('id-ID')}
              </p>
              <p className={`text-lg font-semibold ${currentStock.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {currentStock.change > 0 ? '+' : ''}{currentStock.change}%
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Technical Indicators */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {currentStock?.indicators.map((indicator, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-lg">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="text-lg font-semibold text-islamic-green">{indicator.name}</h4>
                <p className="text-sm text-gray-600">{indicator.description}</p>
                <p className="text-xs text-gray-500">Timeframe: {indicator.timeframe}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">{indicator.value}</p>
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getSignalColor(indicator.signal)}`}>
                  {getSignalIcon(indicator.signal)} {indicator.signal.toUpperCase()}
                </span>
              </div>
            </div>
            
            {/* Mini Chart Placeholder */}
            <div className="bg-gray-100 h-24 rounded-lg flex items-center justify-center">
              <p className="text-gray-500 text-sm">Chart {indicator.name}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Signal Summary */}
      <div className="bg-islamic-green/10 border-l-4 border-islamic-green p-6 rounded-lg">
        <h3 className="text-lg font-bold text-islamic-green mb-4">📊 Ringkasan Sinyal Trading</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">
              {currentStock?.indicators.filter(i => i.signal === 'buy').length || 0}
            </div>
            <p className="text-sm text-gray-700">Sinyal Beli</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-600">
              {currentStock?.indicators.filter(i => i.signal === 'hold').length || 0}
            </div>
            <p className="text-sm text-gray-700">Sinyal Tahan</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-red-600">
              {currentStock?.indicators.filter(i => i.signal === 'sell').length || 0}
            </div>
            <p className="text-sm text-gray-700">Sinyal Jual</p>
          </div>
        </div>
        
        <div className="mt-4 p-4 bg-white rounded-lg">
          <h4 className="font-semibold mb-2">Rekomendasi Syariah:</h4>
          <p className="text-gray-700">
            Berdasarkan analisis teknikal dan prinsip syariah, 
            {currentStock?.indicators.filter(i => i.signal === 'buy').length > 
             currentStock?.indicators.filter(i => i.signal === 'sell').length ? 
             ' saham ini menunjukkan potensi kenaikan dengan risiko yang terukur.' : 
             ' disarankan untuk menunggu konfirmasi sinyal yang lebih kuat.'}
          </p>
        </div>
      </div>

      {/* Islamic Trading Guidelines */}
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h3 className="text-lg font-bold text-islamic-green mb-4">🕌 Panduan Trading Syariah</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-700">
          <div>
            <h4 className="font-semibold mb-2">Prinsip Trading:</h4>
            <ul className="list-disc list-inside space-y-1">
              <li>Tidak melakukan spekulasi berlebihan (gharar)</li>
              <li>Menghindari penjualan saham yang tidak dimiliki (short selling)</li>
              <li>Transaksi harus dilakukan dengan tunai atau spot</li>
              <li>Hanya berinvestasi pada perusahaan halal</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Manajemen Risiko:</h4>
            <ul className="list-disc list-inside space-y-1">
              <li>Diversifikasi pada sektor syariah yang berbeda</li>
              <li>Menjaga rasio utang sesuai prinsip syariah</li>
              <li>Menentukan stop loss secara wajar</li>
              <li>Menghindari leverage yang berlebihan</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}