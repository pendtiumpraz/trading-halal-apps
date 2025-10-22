'use client'

import { useState } from 'react'

interface Company {
  id: string
  symbol: string
  name: string
  sector: string
  marketCap: string
  peRatio: string
  dividend: string
  roe: string
  debtToEquity: string
  halalScore: number
  businessActivities: string[]
  complianceStatus: 'Fully Compliant' | 'Partially Compliant' | 'Under Review'
}

export default function HalalCompanyList() {
  const [selectedSector, setSelectedSector] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const sectors = [
    'all',
    'Perbankan',
    'Consumer Goods',
    'Telekomunikasi',
    'Food & Beverage',
    'Pharmaceutical',
    'Infrastructure',
    'Technology',
    'Energy'
  ]

  const halalCompanies: Company[] = [
    {
      id: '1',
      symbol: 'BBCA',
      name: 'Bank Central Asia Tbk',
      sector: 'Perbankan',
      marketCap: 'Rp 950 Triliun',
      peRatio: '18.5',
      dividend: '2.8%',
      roe: '22.3%',
      debtToEquity: '0.85',
      halalScore: 95,
      businessActivities: ['Banking Services', 'Financing', 'Investment Services'],
      complianceStatus: 'Fully Compliant'
    },
    {
      id: '2',
      symbol: 'UNVR',
      name: 'Unilever Indonesia Tbk',
      sector: 'Consumer Goods',
      marketCap: 'Rp 420 Triliun',
      peRatio: '25.2',
      dividend: '3.2%',
      roe: '45.6%',
      debtToEquity: '0.42',
      halalScore: 98,
      businessActivities: ['Personal Care', 'Food Products', 'Home Care'],
      complianceStatus: 'Fully Compliant'
    },
    {
      id: '3',
      symbol: 'TLKM',
      name: 'Telkom Indonesia Tbk',
      sector: 'Telekomunikasi',
      marketCap: 'Rp 380 Triliun',
      peRatio: '12.8',
      dividend: '4.1%',
      roe: '15.2%',
      debtToEquity: '0.68',
      halalScore: 92,
      businessActivities: ['Telecommunication Services', 'Digital Services', 'Infrastructure'],
      complianceStatus: 'Fully Compliant'
    },
    {
      id: '4',
      symbol: 'INDF',
      name: 'Indofood Sukses Makmur Tbk',
      sector: 'Food & Beverage',
      marketCap: 'Rp 180 Triliun',
      peRatio: '16.3',
      dividend: '2.5%',
      roe: '18.9%',
      debtToEquity: '0.75',
      halalScore: 88,
      businessActivities: ['Food Production', 'Packaging', 'Distribution'],
      complianceStatus: 'Fully Compliant'
    },
    {
      id: '5',
      symbol: 'KLBF',
      name: 'Kalbe Farma Tbk',
      sector: 'Pharmaceutical',
      marketCap: 'Rp 95 Triliun',
      peRatio: '22.1',
      dividend: '2.1%',
      roe: '19.8%',
      debtToEquity: '0.35',
      halalScore: 96,
      businessActivities: ['Pharmaceutical Products', 'Medical Devices', 'Health Services'],
      complianceStatus: 'Fully Compliant'
    }
  ]

  const filteredCompanies = halalCompanies.filter(company => {
    const matchesSector = selectedSector === 'all' || company.sector === selectedSector
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         company.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesSector && matchesSearch
  })

  const getHalalScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-100'
    if (score >= 80) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const getComplianceBadgeColor = (status: string) => {
    switch (status) {
      case 'Fully Compliant': return 'bg-green-100 text-green-800'
      case 'Partially Compliant': return 'bg-yellow-100 text-yellow-800'
      case 'Under Review': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-islamic-green mb-2">Database Perusahaan Halal</h2>
        <p className="text-gray-600">Perusahaan yang telah diverifikasi sesuai kriteria syariah Ahlus Sunnah wal Jamaah</p>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cari Perusahaan
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Nama atau simbol perusahaan..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-islamic-green focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter Sektor
            </label>
            <select
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-islamic-green focus:border-transparent"
            >
              {sectors.map(sector => (
                <option key={sector} value={sector}>
                  {sector === 'all' ? 'Semua Sektor' : sector}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Companies List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredCompanies.map((company) => (
          <div key={company.id} className="card-islamic p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-islamic-green">{company.symbol}</h3>
                <p className="text-gray-700">{company.name}</p>
                <p className="text-sm text-gray-600">{company.sector}</p>
              </div>
              <div className="text-right">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getHalalScoreColor(company.halalScore)}`}>
                  Score: {company.halalScore}
                </span>
                <div className="mt-2">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getComplianceBadgeColor(company.complianceStatus)}`}>
                    {company.complianceStatus}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-600">Market Cap</p>
                <p className="font-semibold">{company.marketCap}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">P/E Ratio</p>
                <p className="font-semibold">{company.peRatio}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Dividend Yield</p>
                <p className="font-semibold">{company.dividend}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">ROE</p>
                <p className="font-semibold">{company.roe}</p>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">Aktivitas Bisnis:</p>
              <div className="flex flex-wrap gap-2">
                {company.businessActivities.map((activity, index) => (
                  <span key={index} className="px-2 py-1 bg-islamic-green/10 text-islamic-green text-xs rounded">
                    {activity}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">Debt to Equity</p>
                <p className="font-semibold">{company.debtToEquity}</p>
              </div>
              <button className="btn-primary text-sm">
                Lihat Detail
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Halal Compliance Info */}
      <div className="bg-islamic-green/10 border-l-4 border-islamic-green p-6 rounded-lg">
        <h3 className="text-lg font-bold text-islamic-green mb-2">📋 Kriteria Halal Compliance</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
          <div>
            <h4 className="font-semibold mb-2">Kriteria Finansial:</h4>
            <ul className="list-disc list-inside space-y-1">
              <li>Rasio utang < 45% dari total aset</li>
              <li>Bunga < 10% dari total pendapatan</li>
              <li>Tidak terlibat dalam aktivitas ribawi</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Kriteria Bisnis:</h4>
            <ul className="list-disc list-inside space-y-1">
              <li>Bebas dari produk haram (alkohol, babi, perjudian)</li>
              <li>Tidak terlibat dalam aktivitas maisir (judi)</li>
              <li>Tidak mengandung unsur gharar (ketidakpastian)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}