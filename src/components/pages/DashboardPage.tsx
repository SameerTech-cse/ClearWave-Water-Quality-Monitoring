import { useState, useRef, useCallback, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { regionsData, historicalDataByRegion, whoStandards, getQualityColor, type WaterQualityData } from '@/lib/waterData'
import { indianDistricts } from '@/lib/districtData'
import { Drop, Thermometer, Flask, ChartLine } from '@phosphor-icons/react'

const ITEMS_PER_PAGE = 10

export function DashboardPage() {
  const [selectedRegion, setSelectedRegion] = useState('Delhi')
  const [visibleRows, setVisibleRows] = useState(ITEMS_PER_PAGE)
  const observerTarget = useRef<HTMLTableRowElement>(null)

  const allDistricts = indianDistricts
  const selectedData = allDistricts.find((r) => r.region === selectedRegion) || allDistricts[0]
  const historicalData = historicalDataByRegion[selectedRegion] || []

  const loadMore = useCallback(() => {
    if (visibleRows < allDistricts.length) {
      setVisibleRows(prev => Math.min(prev + ITEMS_PER_PAGE, allDistricts.length))
    }
  }, [visibleRows, allDistricts.length])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && visibleRows < allDistricts.length) {
          loadMore()
        }
      },
      { threshold: 1.0 }
    )

    const currentTarget = observerTarget.current
    if (currentTarget) {
      observer.observe(currentTarget)
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget)
      }
    }
  }, [loadMore, visibleRows, allDistricts.length])

  const qualityDistribution = allDistricts.reduce(
    (acc, region) => {
      acc[region.quality] = (acc[region.quality] || 0) + 1
      return acc
    },
    {} as Record<string, number>
  )

  const pieData = Object.entries(qualityDistribution).map(([name, value]) => ({
    name,
    value,
  }))

  const sampleRegions = allDistricts.filter((_, idx) => idx % 10 === 0).slice(0, 15)
  const barData = sampleRegions.map((region) => ({
    name: region.region,
    pH: region.ph,
    TDS: region.tds / 100,
    Turbidity: region.turbidity,
    DO: region.dissolvedOxygen,
  }))

  const COLORS = {
    Good: 'oklch(0.60 0.15 150)',
    Moderate: 'oklch(0.70 0.15 40)',
    Poor: 'oklch(0.55 0.22 25)',
  }

  const MetricCard = ({ icon: Icon, label, value, unit, status }: {
    icon: any
    label: string
    value: number
    unit: string
    status: 'good' | 'moderate' | 'poor'
  }) => {
    const statusColors = {
      good: 'text-success',
      moderate: 'text-warning',
      poor: 'text-destructive',
    }

    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`${statusColors[status]}`}>
                <Icon size={32} weight="duotone" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="text-2xl font-bold">
                  {value}
                  <span className="text-sm font-normal text-muted-foreground ml-1">{unit}</span>
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  const getParameterStatus = (param: string, value: number): 'good' | 'moderate' | 'poor' => {
    switch (param) {
      case 'ph':
        if (value >= 6.5 && value <= 8.5) return 'good'
        if ((value >= 6.0 && value < 6.5) || (value > 8.5 && value <= 9.0)) return 'moderate'
        return 'poor'
      case 'tds':
        if (value <= 300) return 'good'
        if (value <= 500) return 'moderate'
        return 'poor'
      case 'turbidity':
        if (value <= 3) return 'good'
        if (value <= 5) return 'moderate'
        return 'poor'
      case 'do':
        if (value >= 6) return 'good'
        if (value >= 5) return 'moderate'
        return 'poor'
      case 'temp':
        if (value <= 25) return 'good'
        if (value <= 30) return 'moderate'
        return 'poor'
      default:
        return 'moderate'
    }
  }

  return (
    <div className="container mx-auto px-4 md:px-8 lg:px-16 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Water Quality Dashboard</h1>
        <p className="text-muted-foreground">Real-time monitoring of water quality across Indian cities</p>
      </div>

      <div className="mb-6">
        <label className="text-sm font-medium mb-2 block">Select District</label>
        <Select value={selectedRegion} onValueChange={setSelectedRegion}>
          <SelectTrigger className="w-full md:w-64">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="max-h-80">
            {allDistricts.map((region) => (
              <SelectItem key={`${region.region}-${region.state}`} value={region.region}>
                {region.region}, {region.state}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="mb-6">
        <Card className="border-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl">{selectedData.region}</CardTitle>
                <CardDescription>{selectedData.state}</CardDescription>
              </div>
              <Badge className={getQualityColor(selectedData.quality)}>
                {selectedData.quality} Quality
              </Badge>
            </div>
          </CardHeader>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <MetricCard
          icon={Flask}
          label="pH Level"
          value={selectedData.ph}
          unit=""
          status={getParameterStatus('ph', selectedData.ph)}
        />
        <MetricCard
          icon={Drop}
          label="TDS"
          value={selectedData.tds}
          unit="mg/L"
          status={getParameterStatus('tds', selectedData.tds)}
        />
        <MetricCard
          icon={ChartLine}
          label="Turbidity"
          value={selectedData.turbidity}
          unit="NTU"
          status={getParameterStatus('turbidity', selectedData.turbidity)}
        />
        <MetricCard
          icon={Thermometer}
          label="Temperature"
          value={selectedData.temperature}
          unit="°C"
          status={getParameterStatus('temp', selectedData.temperature)}
        />
        <MetricCard
          icon={Drop}
          label="Dissolved O₂"
          value={selectedData.dissolvedOxygen}
          unit="mg/L"
          status={getParameterStatus('do', selectedData.dissolvedOxygen)}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Regional Comparison</CardTitle>
            <CardDescription>Water quality parameters across all regions</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.88 0.02 240)" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'oklch(1 0 0)',
                    border: '1px solid oklch(0.88 0.02 240)',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar dataKey="pH" fill="oklch(0.45 0.15 240)" />
                <Bar dataKey="TDS" fill="oklch(0.65 0.12 200)" />
                <Bar dataKey="Turbidity" fill="oklch(0.70 0.15 40)" />
                <Bar dataKey="DO" fill="oklch(0.60 0.15 150)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quality Distribution</CardTitle>
            <CardDescription>Overall water quality status</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'oklch(1 0 0)',
                    border: '1px solid oklch(0.88 0.02 240)',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Trend Analysis - {selectedRegion}</CardTitle>
          <CardDescription>7-day water quality parameter trends</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={historicalData}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.88 0.02 240)" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'oklch(1 0 0)',
                  border: '1px solid oklch(0.88 0.02 240)',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="ph" stroke="oklch(0.45 0.15 240)" strokeWidth={2} name="pH" />
              <Line type="monotone" dataKey="tds" stroke="oklch(0.65 0.12 200)" strokeWidth={2} name="TDS" />
              <Line type="monotone" dataKey="turbidity" stroke="oklch(0.70 0.15 40)" strokeWidth={2} name="Turbidity" />
              <Line type="monotone" dataKey="dissolvedOxygen" stroke="oklch(0.60 0.15 150)" strokeWidth={2} name="DO" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Current Data - All Districts</CardTitle>
          <CardDescription>
            Real-time water quality parameters ({visibleRows} of {allDistricts.length} districts shown)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <div className="max-h-[600px] overflow-y-auto">
              <Table>
                <TableHeader className="sticky top-0 bg-card z-10">
                  <TableRow>
                    <TableHead className="bg-card">District</TableHead>
                    <TableHead className="bg-card">State</TableHead>
                    <TableHead className="bg-card">pH</TableHead>
                    <TableHead className="bg-card">TDS (mg/L)</TableHead>
                    <TableHead className="bg-card">Turbidity (NTU)</TableHead>
                    <TableHead className="bg-card">Temp (°C)</TableHead>
                    <TableHead className="bg-card">DO (mg/L)</TableHead>
                    <TableHead className="bg-card">Quality</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {allDistricts.slice(0, visibleRows).map((region, index) => (
                    <TableRow 
                      key={`${region.region}-${region.state}-${index}`} 
                      className="hover:bg-muted/50"
                      ref={index === visibleRows - 1 ? observerTarget : null}
                    >
                      <TableCell className="font-medium">{region.region}</TableCell>
                      <TableCell>{region.state}</TableCell>
                      <TableCell>{region.ph}</TableCell>
                      <TableCell>{region.tds}</TableCell>
                      <TableCell>{region.turbidity}</TableCell>
                      <TableCell>{region.temperature}</TableCell>
                      <TableCell>{region.dissolvedOxygen}</TableCell>
                      <TableCell>
                        <Badge className={getQualityColor(region.quality)}>
                          {region.quality}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                  {visibleRows < allDistricts.length && (
                    <TableRow>
                      <TableCell colSpan={8} className="text-center py-4 text-muted-foreground">
                        Loading more districts...
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
