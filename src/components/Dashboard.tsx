'use client'

import { useState, useEffect } from 'react'

interface DashboardProps {
  marketData: any[]
}

export default function Dashboard({ marketData }: DashboardProps) {
  const [selectedStock, setSelectedStock] = useState<any>(null)
  const [portfolioValue, setPortfolioValue] = useState(1000000)
  const [dailyProfit, setDailyProfit] = useState(25000)

  // Sample halal stocks data
  const halalStocks = [
    { symbol: 'BBCA', name: 'Bank Central Asia', price: 8750, change: '+2.3%', volume: 1500000, sector: 'Perbankan' },
    { symbol: 'UNVR', name: 'Unilever Indonesia', price: 4320, change: '+1.2%', volume: 800000, sector: 'Consumer Goods' },
    { symbol: 'TLKM', name: 'Telkom Indonesia', price: 3450, change: '-0.5%', volume: 1200000, sector: 'Telekomunikasi' },
    { symbol: 'BBRI', name: 'Bank BRI', price: 5420, change: '+1.8%', volume: 2000000, sector: 'Perbankan' },
    { symbol: 'INDF', name: 'Indofood Sukses Makmur', price: 6780, change: '+0.9%', volume: 600000, sector: 'Food & Beverage' },
  ]

  useEffect(() => {
    if (marketData.length === 0) {
      setMarketData(halalStocks)
    }
  }, [marketData, halalStocks])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-islamic-green mb-2">Dashboard Trading Halal</h2>
        <p className="text-gray-600">Monitor perusahaan syariah dan indikator trading real-time</p>
      </div>

      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card-islamic p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-600 text-sm">Nilai Portfolio</p>
              <p className="text-2xl font-bold text-islamic-green">
                Rp {portfolioValue.toLocaleString('id-ID')}
              </p>
            </div>
            <div className="text-3xl">💰</div>
          </div>
        </div>

        <div className="card-islamic p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-600 text-sm">Profit Hari Ini</p>
              <p className={`text-2xl font-bold ${dailyProfit > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {dailyProfit > 0 ? '+' : ''}Rp {dailyProfit.toLocaleString('id-ID')}
              </p>
            </div>
            <div className="text-3xl">📈</div>
          </div>
        </div>

        <div className="card-islamic p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-600 text-sm">Saham Halal</p>
              <p className="text-2xl font-bold text-islamic-green">{halalStocks.length}</p>
            </div>
            <div className="text-3xl">☪️</div>
          </div>
        </div>
      </div>

      {/* Market Overview */}
      <div className="card-islamic p-6">
        <h3 className="text-xl font-bold text-islamic-green mb-4">Overview Pasar Syariah</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Stock List */}
          <div>
            <h4 className="font-semibold mb-3">Saham Halal Aktif</h4>
            <div className="space-y-2">
              {halalStocks.map((stock) => (
                <div
                  key={stock.symbol}
                  className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                  onClick={() => setSelectedStock(stock)}
                >
                  <div>
                    <p className="font-semibold">{stock.symbol}</p>
                    <p className="text-sm text-gray-600">{stock.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">Rp {stock.price.toLocaleString('id-ID')}</p>
                    <p className={`text-sm ${stock.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                      {stock.change}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Stock Details */}
          <div>
            <h4 className="font-semibold mb-3">Detail Saham</h4>
            {selectedStock ? (
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600">Simbol</p>
                    <p className="font-semibold">{selectedStock.symbol}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Nama Perusahaan</p>
                    <p className="font-semibold">{selectedStock.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Sektor</p>
                    <p className="font-semibold">{selectedStock.sector}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Harga Saham</p>
                    <p className="font-semibold text-lg">Rp {selectedStock.price.toLocaleString('id-ID')}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Perubahan</p>
                    <p className={`font-semibold text-lg ${selectedStock.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                      {selectedStock.change}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Volume</p>
                    <p className="font-semibold">{selectedStock.volume.toLocaleString('id-ID')}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-gray-50 p-4 rounded-lg text-center text-gray-500">
                <p>Pilih saham untuk melihat detail</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Islamic Finance Info */}
      <div className="bg-islamic-green/10 border-l-4 border-islamic-green p-6 rounded-lg">
        <h3 className="text-lg font-bold text-islamic-green mb-2">🕌 Prinsip Investasi Syariah</h3>
        <p className="text-gray-700">
          Semua perusahaan yang terdaftar telah melalui proses screening berdasarkan kriteria 
          Ahlus Sunnah wal Jamaah: bebas dari riba, maisir, gharar, dan produk haram. 
          Investasi Anda mendukung ekonomi umat dan berkembang sesuai syariat Islam.
        </p>
      </div>
    </div>
  )
}

function setMarketData(stocks: any[]) {
  // This function would normally update the market data state
  // For now, it's a placeholder
}