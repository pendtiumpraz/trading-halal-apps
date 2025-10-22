import { NextResponse } from 'next/server'

// Mock data for halal stocks
const halalStocks = [
  {
    symbol: 'BBCA',
    name: 'Bank Central Asia Tbk',
    price: 8750,
    change: 2.3,
    volume: 1500000,
    marketCap: 'Rp 950 Triliun',
    sector: 'Perbankan',
    peRatio: 18.5,
    dividend: '2.8%',
    roe: '22.3%',
    debtToEquity: 0.85,
    halalScore: 95,
    lastUpdate: new Date().toISOString()
  },
  {
    symbol: 'UNVR',
    name: 'Unilever Indonesia Tbk',
    price: 4320,
    change: 1.2,
    volume: 800000,
    marketCap: 'Rp 420 Triliun',
    sector: 'Consumer Goods',
    peRatio: 25.2,
    dividend: '3.2%',
    roe: '45.6%',
    debtToEquity: 0.42,
    halalScore: 98,
    lastUpdate: new Date().toISOString()
  },
  {
    symbol: 'TLKM',
    name: 'Telkom Indonesia Tbk',
    price: 3450,
    change: -0.5,
    volume: 1200000,
    marketCap: 'Rp 380 Triliun',
    sector: 'Telekomunikasi',
    peRatio: 12.8,
    dividend: '4.1%',
    roe: '15.2%',
    debtToEquity: 0.68,
    halalScore: 92,
    lastUpdate: new Date().toISOString()
  },
  {
    symbol: 'BBRI',
    name: 'Bank BRI Tbk',
    price: 5420,
    change: 1.8,
    volume: 2000000,
    marketCap: 'Rp 580 Triliun',
    sector: 'Perbankan',
    peRatio: 14.3,
    dividend: '3.5%',
    roe: '20.1%',
    debtToEquity: 0.92,
    halalScore: 94,
    lastUpdate: new Date().toISOString()
  },
  {
    symbol: 'INDF',
    name: 'Indofood Sukses Makmur Tbk',
    price: 6780,
    change: 0.9,
    volume: 600000,
    marketCap: 'Rp 180 Triliun',
    sector: 'Food & Beverage',
    peRatio: 16.3,
    dividend: '2.5%',
    roe: '18.9%',
    debtToEquity: 0.75,
    halalScore: 88,
    lastUpdate: new Date().toISOString()
  }
]

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const symbol = searchParams.get('symbol')
    const sector = searchParams.get('sector')

    let filteredStocks = halalStocks

    if (symbol) {
      filteredStocks = filteredStocks.filter(stock => 
        stock.symbol.toLowerCase() === symbol.toLowerCase()
      )
    }

    if (sector) {
      filteredStocks = filteredStocks.filter(stock => 
        stock.sector.toLowerCase() === sector.toLowerCase()
      )
    }

    // Simulate real-time price updates
    const stocksWithLivePrices = filteredStocks.map(stock => ({
      ...stock,
      price: stock.price + (Math.random() - 0.5) * 100,
      change: stock.change + (Math.random() - 0.5) * 2,
      volume: stock.volume + Math.floor(Math.random() * 100000),
      lastUpdate: new Date().toISOString()
    }))

    return NextResponse.json({
      success: true,
      data: stocksWithLivePrices,
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch stocks data' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { symbol, action, quantity, price } = body

    // Validate the request body
    if (!symbol || !action || !quantity || !price) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Simulate order processing
    const order = {
      id: Math.random().toString(36).substr(2, 9),
      symbol,
      action,
      quantity,
      price,
      timestamp: new Date().toISOString(),
      status: 'processed',
      total: quantity * price
    }

    return NextResponse.json({
      success: true,
      data: order,
      message: `${action === 'buy' ? 'Pembelian' : 'Penjualan'} ${symbol} berhasil diproses`
    })

  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to process order' },
      { status: 500 }
    )
  }
}