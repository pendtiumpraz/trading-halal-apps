'use client'

import { useState, useEffect } from 'react'

interface Position {
  symbol: string
  name: string
  quantity: number
  avgPrice: number
  currentPrice: number
  totalValue: number
  unrealizedPnL: number
  unrealizedPnLPercent: number
  dayChange: number
  dayChangePercent: number
}

interface PortfolioProps {
  userBalance: number
  onBalanceUpdate: (newBalance: number) => void
}

export default function Portfolio({ userBalance, onBalanceUpdate }: PortfolioProps) {
  const [positions, setPositions] = useState<Position[]>([
    {
      symbol: 'BBCA',
      name: 'Bank Central Asia',
      quantity: 100,
      avgPrice: 8500,
      currentPrice: 8750,
      totalValue: 875000,
      unrealizedPnL: 25000,
      unrealizedPnLPercent: 2.94,
      dayChange: 12500,
      dayChangePercent: 1.45
    },
    {
      symbol: 'UNVR',
      name: 'Unilever Indonesia',
      quantity: 50,
      avgPrice: 4200,
      currentPrice: 4320,
      totalValue: 216000,
      unrealizedPnL: 6000,
      unrealizedPnLPercent: 2.86,
      dayChange: 2400,
      dayChangePercent: 1.12
    },
    {
      symbol: 'TLKM',
      name: 'Telkom Indonesia',
      quantity: 200,
      avgPrice: 3500,
      currentPrice: 3450,
      totalValue: 690000,
      unrealizedPnL: -10000,
      unrealizedPnLPercent: -1.43,
      dayChange: -3450,
      dayChangePercent: -0.50
    }
  ])

  const [orders, setOrders] = useState([
    {
      id: '1',
      symbol: 'BBCA',
      type: 'buy',
      orderType: 'market',
      quantity: 100,
      price: 8750,
      status: 'filled',
      timestamp: '2024-10-22T10:30:00Z',
      total: 875000
    },
    {
      id: '2',
      symbol: 'UNVR',
      type: 'buy',
      orderType: 'limit',
      quantity: 50,
      price: 4200,
      status: 'filled',
      timestamp: '2024-10-22T09:15:00Z',
      total: 210000
    },
    {
      id: '3',
      symbol: 'TLKM',
      type: 'sell',
      orderType: 'limit',
      quantity: 100,
      price: 3600,
      status: 'pending',
      timestamp: '2024-10-22T14:00:00Z',
      total: 360000
    }
  ])

  // Simulate real-time price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setPositions(prev => prev.map(position => ({
        ...position,
        currentPrice: position.currentPrice + (Math.random() - 0.5) * 50,
        totalValue: position.quantity * (position.currentPrice + (Math.random() - 0.5) * 50),
        dayChange: position.dayChange + (Math.random() - 0.5) * 1000,
        unrealizedPnL: (position.currentPrice + (Math.random() - 0.5) * 50 - position.avgPrice) * position.quantity
      })))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const totalPortfolioValue = positions.reduce((sum, pos) => sum + pos.totalValue, 0)
  const totalUnrealizedPnL = positions.reduce((sum, pos) => sum + pos.unrealizedPnL, 0)
  const totalAccountValue = userBalance + totalPortfolioValue

  const handleSellPosition = (symbol: string, quantity: number, currentPrice: number) => {
    const sellValue = quantity * currentPrice
    const fee = sellValue * 0.001
    const netValue = sellValue - fee

    // Update positions
    setPositions(prev => prev.map(pos => {
      if (pos.symbol === symbol) {
        const newQuantity = pos.quantity - quantity
        if (newQuantity <= 0) {
          return null
        }
        return { ...pos, quantity: newQuantity, totalValue: newQuantity * pos.currentPrice }
      }
      return pos
    }).filter(Boolean) as Position[])

    // Update balance
    onBalanceUpdate(userBalance + netValue)

    // Add to orders
    const newOrder = {
      id: Date.now().toString(),
      symbol,
      type: 'sell',
      orderType: 'market',
      quantity,
      price: currentPrice,
      status: 'filled',
      timestamp: new Date().toISOString(),
      total: sellValue
    }
    setOrders(prev => [newOrder, ...prev])
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'filled': return 'text-green-600 bg-green-100'
      case 'pending': return 'text-yellow-600 bg-yellow-100'
      case 'cancelled': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="space-y-6">
      {/* Portfolio Summary */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-islamic-green mb-4">Portfolio Summary</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="text-center">
            <p className="text-sm text-gray-600">Total Nilai Portfolio</p>
            <p className="text-2xl font-bold text-islamic-green">
              Rp {totalPortfolioValue.toLocaleString('id-ID')}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600">Saldo Cash</p>
            <p className="text-2xl font-bold text-blue-600">
              Rp {userBalance.toLocaleString('id-ID')}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600">Total Akun</p>
            <p className="text-2xl font-bold text-islamic-green">
              Rp {totalAccountValue.toLocaleString('id-ID')}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600">P&L Terealisasi</p>
            <p className={`text-2xl font-bold ${totalUnrealizedPnL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {totalUnrealizedPnL >= 0 ? '+' : ''}Rp {totalUnrealizedPnL.toLocaleString('id-ID')}
            </p>
          </div>
        </div>

        {/* Asset Allocation Chart Placeholder */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h4 className="font-semibold mb-2">Alokasi Aset</h4>
          <div className="space-y-2">
            {positions.map((position) => {
              const percentage = (position.totalValue / totalPortfolioValue) * 100
              return (
                <div key={position.symbol} className="flex items-center space-x-2">
                  <span className="text-sm w-16">{position.symbol}</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-4 relative">
                    <div
                      className="bg-islamic-green h-4 rounded-full"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm w-12 text-right">{percentage.toFixed(1)}%</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Positions */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-islamic-green mb-4">Posisi Saham</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">Symbol</th>
                <th className="text-right py-2">Quantity</th>
                <th className="text-right py-2">Avg Price</th>
                <th className="text-right py-2">Current Price</th>
                <th className="text-right py-2">Market Value</th>
                <th className="text-right py-2">P&L</th>
                <th className="text-right py-2">P&L %</th>
                <th className="text-center py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {positions.map((position) => (
                <tr key={position.symbol} className="border-b hover:bg-gray-50">
                  <td className="py-3">
                    <div>
                      <p className="font-semibold">{position.symbol}</p>
                      <p className="text-sm text-gray-600">{position.name}</p>
                    </div>
                  </td>
                  <td className="text-right py-3">{position.quantity.toLocaleString('id-ID')}</td>
                  <td className="text-right py-3">Rp {position.avgPrice.toLocaleString('id-ID')}</td>
                  <td className="text-right py-3">Rp {position.currentPrice.toLocaleString('id-ID')}</td>
                  <td className="text-right py-3">Rp {position.totalValue.toLocaleString('id-ID')}</td>
                  <td className={`text-right py-3 font-semibold ${position.unrealizedPnL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {position.unrealizedPnL >= 0 ? '+' : ''}Rp {position.unrealizedPnL.toLocaleString('id-ID')}
                  </td>
                  <td className={`text-right py-3 font-semibold ${position.unrealizedPnLPercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {position.unrealizedPnLPercent >= 0 ? '+' : ''}{position.unrealizedPnLPercent.toFixed(2)}%
                  </td>
                  <td className="text-center py-3">
                    <button
                      onClick={() => handleSellPosition(position.symbol, position.quantity, position.currentPrice)}
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                    >
                      Jual
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order History */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-islamic-green mb-4">Riwayat Transaksi</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">Time</th>
                <th className="text-left py-2">Symbol</th>
                <th className="text-left py-2">Type</th>
                <th className="text-right py-2">Quantity</th>
                <th className="text-right py-2">Price</th>
                <th className="text-right py-2">Total</th>
                <th className="text-center py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 text-sm">
                    {new Date(order.timestamp).toLocaleString('id-ID')}
                  </td>
                  <td className="py-3 font-semibold">{order.symbol}</td>
                  <td className="py-3">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      order.type === 'buy' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {order.type.toUpperCase()}
                    </span>
                  </td>
                  <td className="text-right py-3">{order.quantity.toLocaleString('id-ID')}</td>
                  <td className="text-right py-3">Rp {order.price.toLocaleString('id-ID')}</td>
                  <td className="text-right py-3">Rp {order.total.toLocaleString('id-ID')}</td>
                  <td className="text-center py-3">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(order.status)}`}>
                      {order.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Performance Chart Placeholder */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-islamic-green mb-4">Portfolio Performance</h3>
        <div className="bg-gray-100 h-64 rounded-lg flex items-center justify-center">
          <p className="text-gray-500">Performance Chart akan ditampilkan di sini</p>
        </div>
      </div>
    </div>
  )
}