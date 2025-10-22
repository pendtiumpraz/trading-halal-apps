import { NextResponse } from 'next/server'

// Mock data for technical indicators
const generateIndicators = (symbol: string, basePrice: number) => {
  const indicators = [
    {
      name: 'RSI',
      value: Math.floor(Math.random() * 40) + 30, // 30-70
      signal: Math.random() > 0.5 ? 'buy' : Math.random() > 0.5 ? 'sell' : 'hold',
      description: 'Relative Strength Index',
      timeframe: '14',
      calculation: 'RSI = 100 - (100 / (1 + RS))',
      interpretation: 'RSI > 70 = Overbought, RSI < 30 = Oversold'
    },
    {
      name: 'MACD',
      value: Math.floor(Math.random() * 200) - 100, // -100 to 100
      signal: Math.random() > 0.5 ? 'buy' : Math.random() > 0.5 ? 'sell' : 'hold',
      description: 'Moving Average Convergence Divergence',
      timeframe: '12,26,9',
      calculation: 'MACD = EMA12 - EMA26',
      interpretation: 'MACD > Signal = Buy, MACD < Signal = Sell'
    },
    {
      name: 'SMA 20',
      value: basePrice + (Math.random() - 0.5) * 500,
      signal: basePrice > (basePrice + (Math.random() - 0.5) * 500) ? 'buy' : 'sell',
      description: 'Simple Moving Average 20 hari',
      timeframe: '20',
      calculation: 'SMA = Sum of closing prices / Number of periods',
      interpretation: 'Price > SMA = Uptrend, Price < SMA = Downtrend'
    },
    {
      name: 'EMA 50',
      value: basePrice + (Math.random() - 0.5) * 600,
      signal: basePrice > (basePrice + (Math.random() - 0.5) * 600) ? 'buy' : 'sell',
      description: 'Exponential Moving Average 50 hari',
      timeframe: '50',
      calculation: 'EMA = (Close × Multiplier) + EMA(previous) × (1 - Multiplier)',
      interpretation: 'Price > EMA = Bullish, Price < EMA = Bearish'
    },
    {
      name: 'Bollinger Bands',
      value: basePrice + Math.random() * 300,
      signal: 'hold',
      description: 'Bollinger Bands Upper',
      timeframe: '20,2',
      calculation: 'Upper Band = SMA + (2 × Standard Deviation)',
      interpretation: 'Price near upper band = Overbought, near lower band = Oversold'
    },
    {
      name: 'Volume',
      value: Math.floor(Math.random() * 2000000) + 500000,
      signal: Math.random() > 0.6 ? 'buy' : 'hold',
      description: 'Volume Analysis',
      timeframe: '1D',
      calculation: 'Volume = Number of shares traded',
      interpretation: 'High volume + Price up = Strong buying pressure'
    },
    {
      name: 'Stochastic',
      value: Math.floor(Math.random() * 40) + 30, // 30-70
      signal: Math.random() > 0.5 ? 'buy' : Math.random() > 0.5 ? 'sell' : 'hold',
      description: 'Stochastic Oscillator',
      timeframe: '14,3,3',
      calculation: '%K = 100 × (Current Close - Lowest Low) / (Highest High - Lowest Low)',
      interpretation: '%K > 80 = Overbought, %K < 20 = Oversold'
    },
    {
      name: 'ADX',
      value: Math.floor(Math.random() * 30) + 15, // 15-45
      signal: 'hold',
      description: 'Average Directional Index',
      timeframe: '14',
      calculation: 'ADX = 100 × Smoothed ADX / Smoothed TR',
      interpretation: 'ADX > 25 = Strong trend, ADX < 20 = Weak trend'
    }
  ]

  return indicators
}

const stockData = [
  { symbol: 'BBCA', name: 'Bank Central Asia', basePrice: 8750 },
  { symbol: 'UNVR', name: 'Unilever Indonesia', basePrice: 4320 },
  { symbol: 'TLKM', name: 'Telkom Indonesia', basePrice: 3450 },
  { symbol: 'BBRI', name: 'Bank BRI', basePrice: 5420 },
  { symbol: 'INDF', name: 'Indofood Sukses Makmur', basePrice: 6780 }
]

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const symbol = searchParams.get('symbol')
    const timeframe = searchParams.get('timeframe') || '1D'

    if (symbol) {
      // Get indicators for specific stock
      const stock = stockData.find(s => s.symbol === symbol)
      if (!stock) {
        return NextResponse.json(
          { success: false, error: 'Stock not found' },
          { status: 404 }
        )
      }

      const indicators = generateIndicators(symbol, stock.basePrice)
      
      // Calculate overall signal
      const buySignals = indicators.filter(i => i.signal === 'buy').length
      const sellSignals = indicators.filter(i => i.signal === 'sell').length
      const holdSignals = indicators.filter(i => i.signal === 'hold').length

      let overallSignal = 'hold'
      if (buySignals > sellSignals && buySignals > holdSignals) {
        overallSignal = 'buy'
      } else if (sellSignals > buySignals && sellSignals > holdSignals) {
        overallSignal = 'sell'
      }

      return NextResponse.json({
        success: true,
        data: {
          symbol,
          name: stock.name,
          currentPrice: stock.basePrice + (Math.random() - 0.5) * 100,
          change: (Math.random() - 0.5) * 5,
          indicators,
          overallSignal,
          signalSummary: {
            buy: buySignals,
            sell: sellSignals,
            hold: holdSignals
          },
          timeframe,
          timestamp: new Date().toISOString()
        }
      })
    }

    // Get all stocks with basic indicators
    const allStocksIndicators = stockData.map(stock => {
      const indicators = generateIndicators(stock.symbol, stock.basePrice)
      const buySignals = indicators.filter(i => i.signal === 'buy').length
      const sellSignals = indicators.filter(i => i.signal === 'sell').length
      
      let overallSignal = 'hold'
      if (buySignals > sellSignals) {
        overallSignal = 'buy'
      } else if (sellSignals > buySignals) {
        overallSignal = 'sell'
      }

      return {
        symbol: stock.symbol,
        name: stock.name,
        currentPrice: stock.basePrice + (Math.random() - 0.5) * 100,
        change: (Math.random() - 0.5) * 5,
        overallSignal,
        keyIndicators: indicators.slice(0, 3) // Return only top 3 indicators for list view
      }
    })

    return NextResponse.json({
      success: true,
      data: allStocksIndicators,
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch indicators data' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { action, symbol, indicatorType, parameters } = body

    if (action === 'calculate') {
      // Simulate custom indicator calculation
      const stock = stockData.find(s => s.symbol === symbol)
      if (!stock) {
        return NextResponse.json(
          { success: false, error: 'Stock not found' },
          { status: 404 }
        )
      }

      const customIndicator = {
        name: indicatorType || 'Custom Indicator',
        value: Math.floor(Math.random() * 100),
        signal: Math.random() > 0.5 ? 'buy' : Math.random() > 0.5 ? 'sell' : 'hold',
        parameters: parameters || {},
        calculatedAt: new Date().toISOString()
      }

      return NextResponse.json({
        success: true,
        data: customIndicator,
        message: 'Custom indicator calculated successfully'
      })
    }

    if (action === 'backtest') {
      // Simulate backtesting results
      const backtestResults = {
        symbol,
        period: parameters?.period || '1Y',
        totalReturn: (Math.random() - 0.3) * 50, // -30% to 20%
        winRate: Math.random() * 40 + 40, // 40-80%
        maxDrawdown: Math.random() * 20 + 5, // 5-25%
        sharpeRatio: Math.random() * 2 + 0.5, // 0.5-2.5
        totalTrades: Math.floor(Math.random() * 100) + 50,
        profitableTrades: Math.floor(Math.random() * 60) + 20
      }

      return NextResponse.json({
        success: true,
        data: backtestResults,
        message: 'Backtest completed successfully'
      })
    }

    return NextResponse.json(
      { success: false, error: 'Invalid action' },
      { status: 400 }
    )

  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to process request' },
      { status: 500 }
    )
  }
}