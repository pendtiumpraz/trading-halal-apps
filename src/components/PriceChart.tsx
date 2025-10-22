'use client'

import { useState, useEffect, useRef } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

interface PriceChartProps {
  symbol: string
  name: string
  currentPrice: number
  change: number
}

export default function PriceChart({ symbol, name, currentPrice, change }: PriceChartProps) {
  const [timeframe, setTimeframe] = useState<'1D' | '1W' | '1M' | '3M' | '1Y'>('1D')
  const [chartData, setChartData] = useState<any>(null)
  const [volumeData, setVolumeData] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const chartRef = useRef<ChartJS<'line'>>(null)

  // Generate mock price data based on timeframe
  const generatePriceData = (timeframe: string) => {
    const now = new Date()
    const dataPoints: { time: string; price: number; volume: number }[] = []
    let points = 0
    let timeInterval = 0

    switch (timeframe) {
      case '1D':
        points = 78 // 1 day, 5-minute intervals
        timeInterval = 5 * 60 * 1000 // 5 minutes
        break
      case '1W':
        points = 7 * 24 // 1 week, hourly intervals
        timeInterval = 60 * 60 * 1000 // 1 hour
        break
      case '1M':
        points = 30 // 1 month, daily intervals
        timeInterval = 24 * 60 * 60 * 1000 // 1 day
        break
      case '3M':
        points = 90 // 3 months, daily intervals
        timeInterval = 24 * 60 * 60 * 1000 // 1 day
        break
      case '1Y':
        points = 52 // 1 year, weekly intervals
        timeInterval = 7 * 24 * 60 * 60 * 1000 // 1 week
        break
    }

    let basePrice = currentPrice
    for (let i = points; i >= 0; i--) {
      const time = new Date(now.getTime() - i * timeInterval)
      const randomChange = (Math.random() - 0.5) * (currentPrice * 0.02) // Max 2% change per interval
      basePrice = Math.max(currentPrice * 0.8, Math.min(currentPrice * 1.2, basePrice + randomChange))
      
      dataPoints.push({
        time: time.toLocaleTimeString('id-ID', { 
          hour: '2-digit', 
          minute: timeframe === '1D' ? '2-digit' : undefined,
          month: timeframe !== '1D' ? 'short' : undefined,
          day: timeframe !== '1D' ? 'numeric' : undefined
        }),
        price: basePrice,
        volume: Math.floor(Math.random() * 1000000) + 100000
      })
    }

    return dataPoints
  }

  useEffect(() => {
    setIsLoading(true)
    
    // Simulate loading delay
    const timeout = setTimeout(() => {
      const data = generatePriceData(timeframe)
      
      const chartData = {
        labels: data.map(d => d.time),
        datasets: [
          {
            label: 'Price',
            data: data.map(d => d.price),
            borderColor: change >= 0 ? '#10b981' : '#ef4444',
            backgroundColor: change >= 0 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
            borderWidth: 2,
            fill: true,
            tension: 0.4,
            pointRadius: 0,
            pointHoverRadius: 4,
            pointHoverBackgroundColor: change >= 0 ? '#10b981' : '#ef4444',
            pointHoverBorderColor: '#ffffff',
            pointHoverBorderWidth: 2
          }
        ]
      }

      const volumeData = {
        labels: data.map(d => d.time),
        datasets: [
          {
            label: 'Volume',
            data: data.map(d => d.volume),
            backgroundColor: 'rgba(45, 80, 22, 0.3)',
            borderColor: '#2d5016',
            borderWidth: 1,
            type: 'bar' as const,
            yAxisID: 'y1'
          }
        ]
      }

      setChartData(chartData)
      setVolumeData(volumeData)
      setIsLoading(false)
    }, 500)

    return () => clearTimeout(timeout)
  }, [timeframe, currentPrice, change])

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#ffffff',
        bodyColor: '#ffffff',
        borderColor: '#2d5016',
        borderWidth: 1,
        padding: 12,
        displayColors: false,
        callbacks: {
          label: (context: any) => {
            return `Rp ${context.parsed.y.toLocaleString('id-ID')}`
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          maxTicksLimit: 8,
          color: '#6b7280'
        }
      },
      y: {
        position: 'right' as const,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        },
        ticks: {
          color: '#6b7280',
          callback: (value: any) => `Rp ${value.toLocaleString('id-ID')}`
        }
      }
    }
  }

  const volumeOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#ffffff',
        bodyColor: '#ffffff',
        callbacks: {
          label: (context: any) => {
            return `Volume: ${context.parsed.y.toLocaleString('id-ID')}`
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          maxTicksLimit: 8,
          color: '#6b7280'
        }
      },
      y1: {
        position: 'right' as const,
        grid: {
          display: false
        },
        ticks: {
          color: '#6b7280',
          callback: (value: any) => {
            if (value >= 1000000) {
              return `${(value / 1000000).toFixed(1)}M`
            }
            return `${(value / 1000).toFixed(0)}K`
          }
        }
      }
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-xl font-bold text-islamic-green">{symbol}</h3>
          <p className="text-gray-600">{name}</p>
          <div className="flex items-center space-x-4 mt-2">
            <span className="text-2xl font-bold">
              Rp {currentPrice.toLocaleString('id-ID')}
            </span>
            <span className={`text-lg font-semibold ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {change >= 0 ? '+' : ''}{change.toFixed(2)}%
            </span>
          </div>
        </div>
        
        {/* Timeframe Selector */}
        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
          {(['1D', '1W', '1M', '3M', '1Y'] as const).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                timeframe === tf
                  ? 'bg-islamic-green text-white'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Price Chart */}
      <div className="mb-6">
        <div className="h-64">
          {isLoading ? (
            <div className="h-full flex items-center justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-islamic-green"></div>
            </div>
          ) : chartData ? (
            <Line ref={chartRef} data={chartData} options={chartOptions} />
          ) : (
            <div className="h-full flex items-center justify-center text-gray-500">
              No data available
            </div>
          )}
        </div>
      </div>

      {/* Volume Chart */}
      <div>
        <h4 className="text-sm font-semibold text-gray-700 mb-2">Volume</h4>
        <div className="h-20">
          {volumeData && (
            <Line data={volumeData} options={volumeOptions} />
          )}
        </div>
      </div>

      {/* Chart Statistics */}
      <div className="grid grid-cols-4 gap-4 mt-6 pt-4 border-t">
        <div>
          <p className="text-xs text-gray-600">Open</p>
          <p className="font-semibold">Rp {currentPrice.toLocaleString('id-ID')}</p>
        </div>
        <div>
          <p className="text-xs text-gray-600">High</p>
          <p className="font-semibold text-green-600">
            Rp {(currentPrice * 1.02).toLocaleString('id-ID')}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-600">Low</p>
          <p className="font-semibold text-red-600">
            Rp {(currentPrice * 0.98).toLocaleString('id-ID')}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-600">Volume</p>
          <p className="font-semibold">1.2M</p>
        </div>
      </div>

      {/* Islamic Trading Info */}
      <div className="mt-4 p-3 bg-islamic-green/10 rounded-lg">
        <p className="text-xs text-islamic-green text-center">
          🕌 Trading syariah - Tanpa riba, tanpa spekulasi berlebihan
        </p>
      </div>
    </div>
  )
}