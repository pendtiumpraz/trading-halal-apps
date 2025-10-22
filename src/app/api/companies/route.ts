import { NextResponse } from 'next/server'

// Mock data for halal companies with detailed screening
const halalCompanies = [
  {
    id: '1',
    symbol: 'BBCA',
    name: 'Bank Central Asia Tbk',
    sector: 'Perbankan',
    marketCap: 'Rp 950 Triliun',
    peRatio: 18.5,
    dividend: '2.8%',
    roe: '22.3%',
    debtToEquity: 0.85,
    halalScore: 95,
    businessActivities: ['Banking Services', 'Financing', 'Investment Services'],
    complianceStatus: 'Fully Compliant',
    screeningDetails: {
      debtRatio: 35.2, // % of total assets
      interestIncome: 8.5, // % of total income
      haramActivities: 0, // % of revenue from haram activities
      liquidityRatio: 18.5,
      complianceLevel: 'Fully Compliant',
      lastScreeningDate: '2024-10-15',
      nextScreeningDate: '2025-01-15'
    },
    financialMetrics: {
      revenue: 'Rp 85.2 Triliun',
      netIncome: 'Rp 24.1 Triliun',
      totalAssets: 'Rp 1,234 Triliun',
      totalDebt: 'Rp 434 Triliun',
      bookValue: 'Rp 7,850',
      marketPrice: 'Rp 8,750'
    }
  },
  {
    id: '2',
    symbol: 'UNVR',
    name: 'Unilever Indonesia Tbk',
    sector: 'Consumer Goods',
    marketCap: 'Rp 420 Triliun',
    peRatio: 25.2,
    dividend: '3.2%',
    roe: '45.6%',
    debtToEquity: 0.42,
    halalScore: 98,
    businessActivities: ['Personal Care', 'Food Products', 'Home Care'],
    complianceStatus: 'Fully Compliant',
    screeningDetails: {
      debtRatio: 28.5,
      interestIncome: 2.1,
      haramActivities: 0,
      liquidityRatio: 25.8,
      complianceLevel: 'Fully Compliant',
      lastScreeningDate: '2024-10-10',
      nextScreeningDate: '2025-01-10'
    },
    financialMetrics: {
      revenue: 'Rp 48.5 Triliun',
      netIncome: 'Rp 8.9 Triliun',
      totalAssets: 'Rp 65.2 Triliun',
      totalDebt: 'Rp 27.4 Triliun',
      bookValue: 'Rp 3,420',
      marketPrice: 'Rp 4,320'
    }
  },
  {
    id: '3',
    symbol: 'TLKM',
    name: 'Telkom Indonesia Tbk',
    sector: 'Telekomunikasi',
    marketCap: 'Rp 380 Triliun',
    peRatio: 12.8,
    dividend: '4.1%',
    roe: '15.2%',
    debtToEquity: 0.68,
    halalScore: 92,
    businessActivities: ['Telecommunication Services', 'Digital Services', 'Infrastructure'],
    complianceStatus: 'Fully Compliant',
    screeningDetails: {
      debtRatio: 38.2,
      interestIncome: 5.8,
      haramActivities: 0,
      liquidityRatio: 15.2,
      complianceLevel: 'Fully Compliant',
      lastScreeningDate: '2024-10-12',
      nextScreeningDate: '2025-01-12'
    },
    financialMetrics: {
      revenue: 'Rp 135.8 Triliun',
      netIncome: 'Rp 18.2 Triliun',
      totalAssets: 'Rp 285.4 Triliun',
      totalDebt: 'Rp 194.1 Triliun',
      bookValue: 'Rp 2,850',
      marketPrice: 'Rp 3,450'
    }
  },
  {
    id: '4',
    symbol: 'INDF',
    name: 'Indofood Sukses Makmur Tbk',
    sector: 'Food & Beverage',
    marketCap: 'Rp 180 Triliun',
    peRatio: 16.3,
    dividend: '2.5%',
    roe: '18.9%',
    debtToEquity: 0.75,
    halalScore: 88,
    businessActivities: ['Food Production', 'Packaging', 'Distribution'],
    complianceStatus: 'Fully Compliant',
    screeningDetails: {
      debtRatio: 42.8,
      interestIncome: 7.2,
      haramActivities: 0,
      liquidityRatio: 12.5,
      complianceLevel: 'Fully Compliant',
      lastScreeningDate: '2024-10-08',
      nextScreeningDate: '2025-01-08'
    },
    financialMetrics: {
      revenue: 'Rp 92.4 Triliun',
      netIncome: 'Rp 7.8 Triliun',
      totalAssets: 'Rp 105.2 Triliun',
      totalDebt: 'Rp 78.9 Triliun',
      bookValue: 'Rp 5,680',
      marketPrice: 'Rp 6,780'
    }
  },
  {
    id: '5',
    symbol: 'KLBF',
    name: 'Kalbe Farma Tbk',
    sector: 'Pharmaceutical',
    marketCap: 'Rp 95 Triliun',
    peRatio: 22.1,
    dividend: '2.1%',
    roe: '19.8%',
    debtToEquity: 0.35,
    halalScore: 96,
    businessActivities: ['Pharmaceutical Products', 'Medical Devices', 'Health Services'],
    complianceStatus: 'Fully Compliant',
    screeningDetails: {
      debtRatio: 25.8,
      interestIncome: 3.2,
      haramActivities: 0,
      liquidityRatio: 28.5,
      complianceLevel: 'Fully Compliant',
      lastScreeningDate: '2024-10-14',
      nextScreeningDate: '2025-01-14'
    },
    financialMetrics: {
      revenue: 'Rp 28.5 Triliun',
      netIncome: 'Rp 3.2 Triliun',
      totalAssets: 'Rp 42.8 Triliun',
      totalDebt: 'Rp 15.0 Triliun',
      bookValue: 'Rp 1,850',
      marketPrice: 'Rp 2,100'
    }
  }
]

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const symbol = searchParams.get('symbol')
    const sector = searchParams.get('sector')
    const minScore = searchParams.get('minScore')

    let filteredCompanies = halalCompanies

    if (symbol) {
      filteredCompanies = filteredCompanies.filter(company => 
        company.symbol.toLowerCase() === symbol.toLowerCase()
      )
    }

    if (sector) {
      filteredCompanies = filteredCompanies.filter(company => 
        company.sector.toLowerCase() === sector.toLowerCase()
      )
    }

    if (minScore) {
      const score = parseInt(minScore)
      filteredCompanies = filteredCompanies.filter(company => 
        company.halalScore >= score
      )
    }

    return NextResponse.json({
      success: true,
      data: filteredCompanies,
      total: filteredCompanies.length,
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch companies data' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { action, companyId, screeningData } = body

    if (action === 'screen') {
      // Simulate company screening process
      const screeningResult = {
        companyId,
        screeningDate: new Date().toISOString(),
        halalScore: Math.floor(Math.random() * 20) + 80, // Random score between 80-100
        complianceStatus: 'Fully Compliant',
        screeningDetails: {
          debtRatio: Math.random() * 40 + 10, // 10-50%
          interestIncome: Math.random() * 8, // 0-8%
          haramActivities: 0, // Always 0 for halal companies
          liquidityRatio: Math.random() * 20 + 10, // 10-30%
          complianceLevel: 'Fully Compliant'
        }
      }

      return NextResponse.json({
        success: true,
        data: screeningResult,
        message: 'Company screening completed successfully'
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