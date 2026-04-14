'use client'

import { useState, useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { Search, ChevronLeft, ChevronRight, Trophy, MapPin, Building2, TrendingUp, CheckCircle2, Globe2 } from 'lucide-react'
import profileData from '../data/profile.json'
import propertiesData from '../data/properties.json'
import { Property } from '../lib/types'

const properties: Property[] = propertiesData as Property[]

const countryFlags: Record<string, string> = {
  CO: '🇨🇴', KM: '🇰�мор', RW: '🇷🇼', AE: '🇦🇪', SR: '🇸🇡', AS: '🇦🇸', BT: '🇧🇹', NU: '🇳🇺', AM: '🇦🇲',
  QA: '🇶🇦', IL: '🇮🇱', SL: '🇸🇱', CR: '🇨🇰', AF: '🇦🇫', AD: '🇦🇩', BG: '🇧🇬', SM: '🇸🇲', LK: '🇱🇰',
  US: '🇺🇸', GB: '🇬🇧', FR: '🇫🇷', JP: '🇯🇵', AU: '🇦🇺', SG: '🇸🇬', HK: '🇭🇰', IN: '🇮🇳', DE: '🇩🇪',
  IT: '🇮🇹', ES: '🇪🇸', NL: '🇳🇱', CA: '🇨🇦', MX: '🇲🇽', BR: '🇧🇷', AR: '🇦🇷', KR: '🇰🇷', TH: '🇹🇭',
  MY: '🇲🇾', ID: '🇮🇩', PH: '🇵🇭', VN: '🇻🇳', EG: '🇪🇬', NG: '🇳🇬', KE: '🇰🇪', ZA: '🇿🇦', RU: '🇷🇺',
  TR: '🇹🇷', GR: '🇬🇷', AT: '🇦🇹', CZ: '🇨🇿', HU: '🇭🇺', PL: '🇵🇱', IE: '🇮🇪', PT: '🇵🇹', BE: '🇧🇪',
  CH: '🇨🇭', SE: '🇸🇪', NO: '🇳🇴', DK: '🇩🇰', FI: '🇫🇮', IS: '🇮🇸', NZ: '🇳🇿', HR: '🇭🇷', SI: '🇸🇮',
  SK: '🇸🇰', EE: '🇪🇪', LV: '🇱🇻', LT: '🇱🇹', BY: '🇧🇾', UA: '🇺🇦', RO: '🇷🇴', RS: '🇷🇸', BA: '🇧🇦',
  MK: '🇲🇰', AL: '🇦🇱', ME: '🇲🇪', XK: '🇽🇰', GE: '🇬🇪', AZ: '🇦🇿', IR: '🇮🇷', IQ: '🇮🇶', JO: '🇯🇴',
  LB: '🇱🇧', SY: '🇸🇾', KW: '🇰🇼', BH: '🇧🇭', OM: '🇴🇲', SA: '🇸🇦', CY: '🇨🇾', MA: '🇲🇦', TN: '🇹🇳',
  DZ: '🇩🇿', LY: '🇱🇾', SN: '🇸🇳', ML: '🇲🇱', CI: '🇨🇮', GH: '🇬🇭', CD: '🇨🇩', TZ: '🇹🇿', UG: '🇺🇬',
  ET: '🇪🇹', DJ: '🇩🇯', SO: '🇸🇴', MG: '🇲🇬', MU: '🇲🇺', SC: '🇸🇨', RE: '🇷🇪', MZ: '🇲🇿', ZW: '🇿🇼',
  ZM: '🇿🇲', MW: '🇲🇼', BW: '🇧🇼', NA: '🇳🇦', CL: '🇨🇱', PE: '🇵🇪', EC: '🇪🇨', BO: '🇧🇴', UY: '🇺🇾',
  PY: '🇵🇾', VE: '🇻🇪', PA: '🇵🇦', DO: '🇩🇴', PR: '🇵🇷', CU: '🇨🇺', BS: '🇧🇸', JM: '🇯🇲', HT: '🇭🇹',
  GT: '🇬🇹', SV: '🇸🇻', HN: '🇭🇳', NI: '🇳🇮', BZ: '🇧🇿', MC: '🇲🇨', VA: '🇻🇦', LU: '🇱🇺', LI: '🇱🇮',
  MT: '🇲🇹', TW: '🇹🇼', CN: '🇨🇳', KH: '🇰🇭', LA: '🇱🇦', MM: '🇲🇲', NP: '🇳🇵', TL: '🇹🇱', BN: '🇧🇳',
  MV: '🇲🇻', BD: '🇧🇩', PK: '🇵🇰', FJ: '🇫🇯', PG: '🇵🇬', WS: '🇼🇸', TO: '🇹🇴', TV: '🇹🇻', KI: '🇰🇮',
  MH: '🇲🇭', FM: '🇫🇲', PW: '🇵🇼', SB: '🇸🇧', VU: '🇻🇺', NC: '🇳🇨', PF: '🇵🇫', CK: '🇨🇰'
}

export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState('')
  const [tierFilter, setTierFilter] = useState<'all' | 'T1' | 'T2'>('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [sortConfig, setSortConfig] = useState<{ key: keyof Property; direction: 'asc' | 'desc' } | null>(null)
  const itemsPerPage = 20

  const user = profileData

  const gain = user.userNetworth.networth - user.userNetworth.spent
  const gainPercent = ((gain / user.userNetworth.spent) * 100).toFixed(2)

  const filteredAndSortedProperties = useMemo(() => {
    let result = [...properties]

    if (searchTerm) {
      const lower = searchTerm.toLowerCase()
      result = result.filter(
        (p) =>
          p.country.toLowerCase().includes(lower) ||
          p.location.toLowerCase().includes(lower) ||
          p.name.toLowerCase().includes(lower)
      )
    }

    if (tierFilter !== 'all') {
      result = result.filter((p) => p.tier === tierFilter)
    }

    if (sortConfig) {
      result.sort((a, b) => {
        const aVal = a[sortConfig.key]
        const bVal = b[sortConfig.key]
        if (typeof aVal === 'number' && typeof bVal === 'number') {
          return sortConfig.direction === 'asc' ? aVal - bVal : bVal - aVal
        }
        if (typeof aVal === 'string' && typeof bVal === 'string') {
          return sortConfig.direction === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal)
        }
        return 0
      })
    }

    return result
  }, [searchTerm, tierFilter, sortConfig])

  const totalPages = Math.ceil(filteredAndSortedProperties.length / itemsPerPage)
  const paginatedProperties = filteredAndSortedProperties.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const handleSort = (key: keyof Property) => {
    setSortConfig((prev) =>
      prev && prev.key === key
        ? { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' }
        : { key, direction: 'asc' }
    )
  }

  const countryData = useMemo(() => {
    const counts: Record<string, number> = {}
    properties.forEach((p) => {
      counts[p.country] = (counts[p.country] || 0) + 1
    })
    return Object.entries(counts)
      .map(([country, count]) => ({ country, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 15)
  }, [])

  const tierData = useMemo(() => {
    const t1Count = properties.filter((p) => p.tier === 'T1').length
    const t2Count = properties.filter((p) => p.tier === 'T2').length
    return [
      { name: 'T1', value: t1Count, color: '#00D26A' },
      { name: 'T2', value: t2Count, color: '#3b82f6' },
    ]
  }, [])

  const totalTiles = useMemo(() => properties.reduce((sum, p) => sum + p.tiles, 0), [])

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#00D26A]/5 via-transparent to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#00D26A]/10 rounded-full blur-[120px]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center gap-6 stagger-children">
            {/* Avatar */}
            <div className="relative">
              <div className="w-28 h-28 rounded-full border-4 border-[#00D26A] overflow-hidden glow-green">
                <img
                  src={user.picture}
                  alt={user.username}
                  className="w-full h-full object-cover"
                />
              </div>
              {user.isKycApproved && (
                <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-[#00D26A] rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-black" />
                </div>
              )}
            </div>

            {/* User Info */}
            <div className="text-center md:text-left">
              <div className="flex items-center gap-3 justify-center md:justify-start">
                <h1 className="text-3xl font-bold text-white">{user.username}</h1>
                {user.is_t1_owner && (
                  <span className="px-3 py-1 text-xs font-semibold rounded-full badge-t1 flex items-center gap-1">
                    <Trophy className="w-3 h-3" /> T1 Owner
                  </span>
                )}
              </div>
              <p className="text-gray-400 mt-1">{user.description}</p>
              <div className="flex items-center gap-4 mt-3 justify-center md:justify-start">
                <span className="flex items-center gap-2 text-gray-300">
                  <span className="text-xl">🇮🇹</span>
                  <span>Italy</span>
                </span>
                <span className="flex items-center gap-2 text-gray-300">
                  <Globe2 className="w-4 h-4" />
                  <span>{user.timezone}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Net Worth Hero Section */}
      <section className="relative py-16">
        <div className="absolute inset-0 bg-gradient-to-b from-[#00D26A]/5 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 text-sm uppercase tracking-wider mb-2">Net Worth</p>
          <div className="networth-large">E${user.userNetworth.networth.toLocaleString('en-US', { minimumFractionDigits: 2 })}</div>
          
          <div className="flex items-center justify-center gap-3 mt-4">
            <span className="text-xl font-semibold gain-positive flex items-center gap-1">
              <TrendingUp className="w-5 h-5" />
              +E${gain.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
            <span className="px-3 py-1 bg-[#00D26A]/20 text-[#00D26A] rounded-full text-sm font-semibold">
              +{gainPercent}%
            </span>
          </div>

          {/* Stats Row */}
          <div className="flex flex-wrap justify-center gap-8 mt-10">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-[#00D26A] mb-1">
                <Building2 className="w-5 h-5" />
                <span className="text-2xl font-bold">{user.userLandfieldCount}</span>
              </div>
              <p className="text-gray-400 text-sm">Properties</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-blue-400 mb-1">
                <MapPin className="w-5 h-5" />
                <span className="text-2xl font-bold">{totalTiles.toLocaleString()}</span>
              </div>
              <p className="text-gray-400 text-sm">Total Tiles</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-gray-300 mb-1">
                <span className="text-2xl font-bold">E${user.userNetworth.spent.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
              <p className="text-gray-400 text-sm">Total Spent</p>
            </div>
          </div>
        </div>
      </section>

      {/* Charts Row */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Properties by Country */}
            <div className="chart-container">
              <h3 className="text-lg font-semibold text-white mb-6">Properties by Country</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={countryData} layout="vertical" margin={{ left: 20 }}>
                  <XAxis type="number" stroke="#666" fontSize={12} />
                  <YAxis 
                    type="category" 
                    dataKey="country" 
                    stroke="#666" 
                    fontSize={11}
                    width={100}
                    tickFormatter={(value) => {
                      const flag = countryFlags[properties.find(p => p.country === value)?.countryCode || '']
                      return `${flag || ''} ${value}`
                    }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#141414',
                      border: '1px solid #333',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                    formatter={(value: number) => [`${value} properties`, 'Count']}
                  />
                  <Bar 
                    dataKey="count" 
                    fill="#00D26A" 
                    radius={[0, 4, 4, 0]}
                    barSize={20}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Tier Distribution */}
            <div className="chart-container">
              <h3 className="text-lg font-semibold text-white mb-6">Tier Distribution</h3>
              <div className="flex items-center justify-center">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={tierData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={120}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {tierData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#141414',
                        border: '1px solid #333',
                        borderRadius: '8px',
                        color: '#fff'
                      }}
                      formatter={(value: number, name: string) => [
                        `${value} (${((value / properties.length) * 100).toFixed(1)}%)`,
                        name
                      ]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-8 mt-4">
                {tierData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div 
                      className="w-4 h-4 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-gray-300">
                      {item.name}: {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Properties Table */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <h3 className="text-lg font-semibold text-white">All Properties</h3>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  placeholder="Search country or location..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value)
                    setCurrentPage(1)
                  }}
                  className="pl-10 w-full sm:w-64"
                />
              </div>
              {/* Tier Filter */}
              <select
                value={tierFilter}
                onChange={(e) => {
                  setTierFilter(e.target.value as 'all' | 'T1' | 'T2')
                  setCurrentPage(1)
                }}
              >
                <option value="all">All Tiers</option>
                <option value="T1">T1 Only</option>
                <option value="T2">T2 Only</option>
              </select>
            </div>
          </div>

          <div className="table-container overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#2a2a2a]">
                  <th className="text-left py-4 px-6 text-gray-400 font-medium">Country</th>
                  <th className="text-left py-4 px-6 text-gray-400 font-medium">Location</th>
                  <th 
                    className="text-right py-4 px-6 text-gray-400 font-medium cursor-pointer hover:text-white"
                    onClick={() => handleSort('tiles')}
                  >
                    Tiles {sortConfig?.key === 'tiles' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                  </th>
                  <th className="text-center py-4 px-6 text-gray-400 font-medium">Tier</th>
                  <th 
                    className="text-right py-4 px-6 text-gray-400 font-medium cursor-pointer hover:text-white"
                    onClick={() => handleSort('value')}
                  >
                    Value {sortConfig?.key === 'value' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                  </th>
                  <th 
                    className="text-right py-4 px-6 text-gray-400 font-medium cursor-pointer hover:text-white"
                    onClick={() => handleSort('epl')}
                  >
                    EPL {sortConfig?.key === 'epl' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedProperties.map((property) => (
                  <tr key={property.id} className="table-row border-b border-[#1a1a1a]">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{countryFlags[property.countryCode] || '🌍'}</span>
                        <span className="text-white font-medium">{property.country}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-400">{property.location}</td>
                    <td className="py-4 px-6 text-right text-gray-300">{property.tiles}</td>
                    <td className="py-4 px-6 text-center">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          property.tier === 'T1' ? 'badge-t1' : 'badge-t2'
                        }`}
                      >
                        {property.tier}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right text-white font-medium">
                      E${property.value.toFixed(2)}
                    </td>
                    <td className="py-4 px-6 text-right text-gray-400">
                      E${property.epl.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-6">
            <p className="text-gray-400 text-sm">
              Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
              {Math.min(currentPage * itemsPerPage, filteredAndSortedProperties.length)} of{' '}
              {filteredAndSortedProperties.length} properties
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg bg-[#141414] text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum: number
                if (totalPages <= 5) {
                  pageNum = i + 1
                } else if (currentPage <= 3) {
                  pageNum = i + 1
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i
                } else {
                  pageNum = currentPage - 2 + i
                }
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                      currentPage === pageNum
                        ? 'bg-[#00D26A] text-black'
                        : 'bg-[#141414] text-gray-400 hover:text-white'
                    }`}
                  >
                    {pageNum}
                  </button>
                )
              })}
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg bg-[#141414] text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-500 text-sm">
            Earth2 Portfolio Dashboard • Built for CacaoMeraviglia
          </p>
          <p className="text-gray-600 text-xs mt-2">
            Data sourced from Earth2.io API
          </p>
        </div>
      </footer>
    </div>
  )
}
