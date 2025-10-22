'use client'

import { useState, useEffect } from 'react'

interface TradingPanelProps {
  selectedStock: any
  onTrade: (order: any) => void
  userBalance: number
}

export default function TradingPanel({ selectedStock, onTrade, userBalance }: TradingPanelProps) {
  const [orderType, setOrderType] = useState<'market' | 'limit'>('market')
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy')
  const [quantity, setQuantity] = useState(100)
  const [limitPrice, setLimitPrice] = useState(selectedStock?.price || 0)
  const [stopLoss, setStopLoss] = useState('')
  const [takeProfit, setTakeProfit] = useState('')
  const [estimatedCost, setEstimatedCost] = useState(0)

  useEffect(() => {
    if (selectedStock) {
      setLimitPrice(selectedStock.price)
      const cost = orderType === 'market' 
        ? selectedStock.price * quantity 
        : limitPrice * quantity
      setEstimatedCost(cost)
    }
  }, [selectedStock, quantity, limitPrice, orderType])

  const handleTrade = () => {
    if (!selectedStock) return

    const order = {
      symbol: selectedStock.symbol,
      type: tradeType,
      orderType: orderType,
      quantity: quantity,
      price: orderType === 'market' ? selectedStock.price : limitPrice,
      stopLoss: stopLoss || null,
      takeProfit: takeProfit || null,
      totalCost: estimatedCost,
      timestamp: new Date().toISOString()
    }

    onTrade(order)
  }

  const maxQuantity = tradeType === 'buy' 
    ? Math.floor(userBalance / (orderType === 'market' ? selectedStock?.price || 0 : limitPrice))
    : 1000 // Assume max sell quantity

  if (!selectedStock) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="text-center text-gray-500">
          <p>Pilih saham untuk memulai trading</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-islamic-green mb-2">Trading Panel</h3>
        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-600">Symbol</p>
            <p className="font-semibold">{selectedStock.symbol}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Current Price</p>
            <p className="text-2xl font-bold text-islamic-green">
              Rp {selectedStock.price.toLocaleString('id-ID')}
            </p>
            <p className={`text-sm ${selectedStock.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {selectedStock.change > 0 ? '+' : ''}{selectedStock.change}%
            </p>
          </div>
        </div>
      </div>

      {/* Buy/Sell Tabs */}
      <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
        <button
          onClick={() => setTradeType('buy')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            tradeType === 'buy' 
              ? 'bg-green-500 text-white' 
              : 'text-gray-700 hover:text-gray-900'
          }`}
        >
          BELI
        </button>
        <button
          onClick={() => setTradeType('sell')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            tradeType === 'sell' 
              ? 'bg-red-500 text-white' 
              : 'text-gray-700 hover:text-gray-900'
          }`}
        >
          JUAL
        </button>
      </div>

      {/* Order Type */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Tipe Order
        </label>
        <div className="flex space-x-2">
          <button
            onClick={() => setOrderType('market')}
            className={`flex-1 py-2 px-4 rounded-lg border ${
              orderType === 'market'
                ? 'border-islamic-green bg-islamic-green text-white'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            Market
          </button>
          <button
            onClick={() => setOrderType('limit')}
            className={`flex-1 py-2 px-4 rounded-lg border ${
              orderType === 'limit'
                ? 'border-islamic-green bg-islamic-green text-white'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            Limit
          </button>
        </div>
      </div>

      {/* Limit Price (only for limit orders) */}
      {orderType === 'limit' && (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Harga Limit
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
              Rp
            </span>
            <input
              type="number"
              value={limitPrice}
              onChange={(e) => setLimitPrice(Number(e.target.value))}
              className="w-full pl-12 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-islamic-green focus:border-transparent"
              placeholder="0"
            />
          </div>
        </div>
      )}

      {/* Quantity */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Jumlah Lembar Saham
        </label>
        <div className="flex space-x-2">
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-islamic-green focus:border-transparent"
            placeholder="0"
            max={maxQuantity}
          />
          <button
            onClick={() => setQuantity(maxQuantity)}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium"
          >
            Max
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-1">
          Maksimal: {maxQuantity} lembar
        </p>
      </div>

      {/* Advanced Options */}
      <div className="mb-4">
        <button
          className="text-sm text-islamic-green hover:text-green-700 font-medium"
          onClick={() => {
            // Toggle advanced options
            const advancedOptions = document.getElementById('advanced-options')
            advancedOptions?.classList.toggle('hidden')
          }}
        >
          + Opsi Lanjutan
        </button>
        
        <div id="advanced-options" className="hidden mt-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Stop Loss (Opsional)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                Rp
              </span>
              <input
                type="number"
                value={stopLoss}
                onChange={(e) => setStopLoss(e.target.value)}
                className="w-full pl-12 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-islamic-green focus:border-transparent"
                placeholder="0"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Take Profit (Opsional)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                Rp
              </span>
              <input
                type="number"
                value={takeProfit}
                onChange={(e) => setTakeProfit(e.target.value)}
                className="w-full pl-12 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-islamic-green focus:border-transparent"
                placeholder="0"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Order Summary */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600">Estimasi Total</span>
          <span className="font-semibold text-islamic-green">
            Rp {estimatedCost.toLocaleString('id-ID')}
          </span>
        </div>
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600">Biaya Transaksi (0.1%)</span>
          <span className="font-semibold">
            Rp {(estimatedCost * 0.001).toLocaleString('id-ID')}
          </span>
        </div>
        <div className="flex justify-between items-center pt-2 border-t">
          <span className="text-sm font-medium">Total Pembayaran</span>
          <span className="font-bold text-lg text-islamic-green">
            Rp {(estimatedCost * 1.001).toLocaleString('id-ID')}
          </span>
        </div>
      </div>

      {/* Balance Info */}
      <div className="mb-6 p-4 bg-islamic-green/10 rounded-lg">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-700">Saldo Tersedia</span>
          <span className="font-semibold text-islamic-green">
            Rp {userBalance.toLocaleString('id-ID')}
          </span>
        </div>
        {tradeType === 'buy' && (estimatedCost * 1.001) > userBalance && (
          <p className="text-red-600 text-sm mt-2">
            Saldo tidak mencukupi untuk transaksi ini
          </p>
        )}
      </div>

      {/* Trade Button */}
      <button
        onClick={handleTrade}
        disabled={tradeType === 'buy' && (estimatedCost * 1.001) > userBalance}
        className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition-colors ${
          tradeType === 'buy'
            ? (estimatedCost * 1.001) > userBalance
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-green-500 hover:bg-green-600'
            : 'bg-red-500 hover:bg-red-600'
        }`}
      >
        {tradeType === 'buy' ? 'BELI SAHAM' : 'JUAL SAHAM'}
      </button>

      {/* Islamic Trading Notice */}
      <div className="mt-4 p-3 bg-islamic-green/10 rounded-lg">
        <p className="text-xs text-islamic-green text-center">
          🕌 Transaksi sesuai prinsip syariah - Tanpa riba, tanpa spekulasi berlebihan
        </p>
      </div>
    </div>
  )
}