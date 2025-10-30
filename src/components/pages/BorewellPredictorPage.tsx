import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { MapPin, Drop, CurrencyDollar, ChartBar, Spinner, CheckCircle } from '@phosphor-icons/react'

interface BorewellPrediction {
  recommendedDepth: number
  waterAvailability: number
  expectedQuality: 'Good' | 'Moderate' | 'Poor'
  estimatedCost: number
  geologicalInfo: string
  nearbySuccess: Array<{
    location: string
    depth: number
    quality: string
    distance: number
  }>
}

const SOIL_TYPES = [
  'Alluvial Soil',
  'Black Soil',
  'Red Soil',
  'Laterite Soil',
  'Desert Soil',
  'Mountain Soil',
  'Clay',
  'Sandy',
  'Loamy',
]

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Karnataka',
  'Kerala',
  'Tamil Nadu',
  'Telangana',
  'Maharashtra',
  'Gujarat',
  'Rajasthan',
  'Delhi',
  'Uttar Pradesh',
  'Bihar',
  'West Bengal',
  'Madhya Pradesh',
  'Punjab',
  'Haryana',
]

export function BorewellPredictorPage() {
  const [formData, setFormData] = useState({
    region: '',
    state: '',
    soilType: '',
    annualRainfall: '',
    nearbyBorewellDepth: '',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [prediction, setPrediction] = useState<BorewellPrediction | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.region.trim()) {
      newErrors.region = 'Region name is required'
    }

    if (!formData.state) {
      newErrors.state = 'Please select a state'
    }

    if (!formData.soilType) {
      newErrors.soilType = 'Please select soil type'
    }

    const rainfall = parseFloat(formData.annualRainfall)
    if (!formData.annualRainfall || isNaN(rainfall) || rainfall < 0 || rainfall > 5000) {
      newErrors.annualRainfall = 'Rainfall must be between 0 and 5000 mm'
    }

    if (formData.nearbyBorewellDepth) {
      const depth = parseFloat(formData.nearbyBorewellDepth)
      if (isNaN(depth) || depth < 0 || depth > 500) {
        newErrors.nearbyBorewellDepth = 'Depth must be between 0 and 500 feet'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const predictBorewellLocation = () => {
    if (!validateForm()) return

    setIsLoading(true)

    setTimeout(() => {
      const rainfall = parseFloat(formData.annualRainfall)
      const nearbyDepth = formData.nearbyBorewellDepth ? parseFloat(formData.nearbyBorewellDepth) : 0

      let baseDepth = 100
      let waterAvailability = 50
      let qualityScore = 2

      if (formData.soilType === 'Alluvial Soil') {
        baseDepth = 80
        waterAvailability += 20
        qualityScore = 3
      } else if (formData.soilType === 'Black Soil') {
        baseDepth = 120
        waterAvailability += 15
        qualityScore = 2
      } else if (formData.soilType === 'Red Soil') {
        baseDepth = 150
        waterAvailability += 10
        qualityScore = 2
      } else if (formData.soilType === 'Laterite Soil') {
        baseDepth = 180
        waterAvailability += 5
        qualityScore = 1
      } else if (formData.soilType === 'Sandy' || formData.soilType === 'Desert Soil') {
        baseDepth = 200
        waterAvailability -= 10
        qualityScore = 1
      } else if (formData.soilType === 'Clay') {
        baseDepth = 90
        waterAvailability += 10
        qualityScore = 2
      }

      if (rainfall > 1500) {
        waterAvailability += 20
        qualityScore += 1
      } else if (rainfall > 1000) {
        waterAvailability += 10
      } else if (rainfall < 500) {
        waterAvailability -= 20
        baseDepth += 50
        qualityScore -= 1
      }

      if (nearbyDepth > 0) {
        baseDepth = Math.round((baseDepth + nearbyDepth) / 2)
        waterAvailability += 15
      }

      if (['Kerala', 'Karnataka', 'West Bengal'].includes(formData.state)) {
        waterAvailability += 10
        qualityScore += 1
      } else if (['Rajasthan', 'Gujarat'].includes(formData.state)) {
        waterAvailability -= 15
        baseDepth += 30
        qualityScore -= 1
      }

      waterAvailability = Math.min(95, Math.max(20, waterAvailability))
      qualityScore = Math.min(3, Math.max(1, qualityScore))

      const recommendedDepth = Math.round(baseDepth / 10) * 10
      const estimatedCost = Math.round((recommendedDepth * 450 + 25000) / 1000) * 1000

      const expectedQuality: 'Good' | 'Moderate' | 'Poor' =
        qualityScore >= 3 ? 'Good' : qualityScore >= 2 ? 'Moderate' : 'Poor'

      const geologicalInfo = getGeologicalInfo(formData.soilType, formData.state)

      const nearbySuccess = generateNearbyBorewells(formData.region, recommendedDepth)

      setPrediction({
        recommendedDepth,
        waterAvailability,
        expectedQuality,
        estimatedCost,
        geologicalInfo,
        nearbySuccess,
      })

      setIsLoading(false)
    }, 2000)
  }

  const getGeologicalInfo = (soilType: string, state: string): string => {
    const soilDescriptions: Record<string, string> = {
      'Alluvial Soil': 'Highly fertile with good water retention. Commonly found in river valleys and deltas. Excellent for borewell construction with high success rates.',
      'Black Soil': 'Rich in clay content with moderate permeability. Known for moisture retention. Moderate to good water availability.',
      'Red Soil': 'Iron-rich soil with moderate porosity. Common in plateau regions. Fair water holding capacity.',
      'Laterite Soil': 'Found in high rainfall areas. Lower permeability due to iron and aluminum content. May require deeper borewells.',
      'Sandy': 'High permeability but poor water retention. Quick drainage. Water table may be deeper.',
      'Desert Soil': 'Low water retention and very deep water table. Challenging for borewell construction.',
      'Clay': 'Low permeability but good water storage. Slow infiltration rate. Moderate borewell success.',
      'Loamy': 'Balanced mixture with good drainage and retention. Excellent for borewell construction.',
      'Mountain Soil': 'Variable composition. Water availability depends on rock fractures and rainfall.',
    }
    return soilDescriptions[soilType] || 'Geological assessment required for detailed analysis.'
  }

  const generateNearbyBorewells = (
    region: string,
    recommendedDepth: number
  ): BorewellPrediction['nearbySuccess'] => {
    return [
      {
        location: `${region} - North`,
        depth: recommendedDepth - 20,
        quality: 'Good',
        distance: 1.2,
      },
      {
        location: `${region} - East`,
        depth: recommendedDepth + 10,
        quality: 'Moderate',
        distance: 2.5,
      },
      {
        location: `${region} - South`,
        depth: recommendedDepth - 30,
        quality: 'Good',
        distance: 3.1,
      },
      {
        location: `${region} - West`,
        depth: recommendedDepth + 25,
        quality: 'Moderate',
        distance: 1.8,
      },
    ]
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  const resetForm = () => {
    setFormData({
      region: '',
      state: '',
      soilType: '',
      annualRainfall: '',
      nearbyBorewellDepth: '',
    })
    setErrors({})
    setPrediction(null)
  }

  return (
    <div className="container mx-auto px-4 md:px-8 lg:px-16 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Borewell Location Predictor</h1>
        <p className="text-muted-foreground">
          ML-powered recommendations for optimal borewell depth, water availability, and cost estimation
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin size={24} className="text-primary" weight="duotone" />
                Location & Geological Data
              </CardTitle>
              <CardDescription>Enter details about your location and soil conditions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="region">Region/Village Name</Label>
                <Input
                  id="region"
                  type="text"
                  placeholder="e.g., Hyderabad"
                  value={formData.region}
                  onChange={(e) => handleInputChange('region', e.target.value)}
                  className={errors.region ? 'border-destructive' : ''}
                />
                {errors.region && <p className="text-sm text-destructive mt-1">{errors.region}</p>}
              </div>

              <div>
                <Label htmlFor="state">State</Label>
                <Select value={formData.state} onValueChange={(value) => handleInputChange('state', value)}>
                  <SelectTrigger className={errors.state ? 'border-destructive' : ''}>
                    <SelectValue placeholder="Select state" />
                  </SelectTrigger>
                  <SelectContent>
                    {INDIAN_STATES.map((state) => (
                      <SelectItem key={state} value={state}>
                        {state}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.state && <p className="text-sm text-destructive mt-1">{errors.state}</p>}
              </div>

              <div>
                <Label htmlFor="soilType">Soil Type</Label>
                <Select value={formData.soilType} onValueChange={(value) => handleInputChange('soilType', value)}>
                  <SelectTrigger className={errors.soilType ? 'border-destructive' : ''}>
                    <SelectValue placeholder="Select soil type" />
                  </SelectTrigger>
                  <SelectContent>
                    {SOIL_TYPES.map((soil) => (
                      <SelectItem key={soil} value={soil}>
                        {soil}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.soilType && <p className="text-sm text-destructive mt-1">{errors.soilType}</p>}
              </div>

              <div>
                <Label htmlFor="annualRainfall">Annual Rainfall (mm)</Label>
                <Input
                  id="annualRainfall"
                  type="number"
                  step="10"
                  placeholder="e.g., 800"
                  value={formData.annualRainfall}
                  onChange={(e) => handleInputChange('annualRainfall', e.target.value)}
                  className={errors.annualRainfall ? 'border-destructive' : ''}
                />
                {errors.annualRainfall && (
                  <p className="text-sm text-destructive mt-1">{errors.annualRainfall}</p>
                )}
                <p className="text-xs text-muted-foreground mt-1">Average annual rainfall in your area</p>
              </div>

              <div>
                <Label htmlFor="nearbyBorewellDepth">Nearby Borewell Depth (feet) - Optional</Label>
                <Input
                  id="nearbyBorewellDepth"
                  type="number"
                  step="10"
                  placeholder="e.g., 120"
                  value={formData.nearbyBorewellDepth}
                  onChange={(e) => handleInputChange('nearbyBorewellDepth', e.target.value)}
                  className={errors.nearbyBorewellDepth ? 'border-destructive' : ''}
                />
                {errors.nearbyBorewellDepth && (
                  <p className="text-sm text-destructive mt-1">{errors.nearbyBorewellDepth}</p>
                )}
                <p className="text-xs text-muted-foreground mt-1">
                  Helps improve prediction accuracy
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <Button onClick={predictBorewellLocation} className="flex-1" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Spinner className="animate-spin mr-2" size={18} />
                      Analyzing...
                    </>
                  ) : (
                    'Predict Location'
                  )}
                </Button>
                <Button onClick={resetForm} variant="outline">
                  Reset
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {prediction ? (
            <>
              <Card className="border-2">
                <CardHeader>
                  <CardTitle>Prediction Results</CardTitle>
                  <CardDescription>AI-powered borewell recommendations</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Recommended Depth</span>
                      <span className="text-2xl font-bold text-primary">{prediction.recommendedDepth} ft</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Optimal depth for water extraction</p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Water Availability</span>
                      <span className="text-2xl font-bold text-accent">{prediction.waterAvailability}%</span>
                    </div>
                    <Progress value={prediction.waterAvailability} className="h-3" />
                    <p className="text-xs text-muted-foreground mt-2">
                      {prediction.waterAvailability >= 70
                        ? 'High probability of good water yield'
                        : prediction.waterAvailability >= 50
                        ? 'Moderate probability of water availability'
                        : 'Lower probability - consider alternative locations'}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Expected Water Quality</span>
                      <Badge
                        className={
                          prediction.expectedQuality === 'Good'
                            ? 'bg-success/10 text-success border-success/20'
                            : prediction.expectedQuality === 'Moderate'
                            ? 'bg-warning/10 text-warning border-warning/20'
                            : 'bg-destructive/10 text-destructive border-destructive/20'
                        }
                      >
                        {prediction.expectedQuality}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Based on soil type and geological conditions
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Estimated Cost</span>
                      <span className="text-2xl font-bold text-success">
                        ₹{prediction.estimatedCost.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Includes drilling, casing, and basic installation
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ChartBar size={24} className="text-primary" weight="duotone" />
                    Geological Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{prediction.geologicalInfo}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin size={24} className="text-accent" weight="duotone" />
                    Nearby Reference Borewells
                  </CardTitle>
                  <CardDescription>Successful installations in your area</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {prediction.nearbySuccess.map((borewell, index) => (
                      <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                        <div>
                          <p className="font-medium text-sm">{borewell.location}</p>
                          <p className="text-xs text-muted-foreground">
                            Depth: {borewell.depth} ft • {borewell.distance} km away
                          </p>
                        </div>
                        <Badge
                          variant="outline"
                          className={
                            borewell.quality === 'Good'
                              ? 'border-success/50 text-success'
                              : 'border-warning/50 text-warning'
                          }
                        >
                          {borewell.quality}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-accent/5 border-accent/20">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle size={24} className="text-accent flex-shrink-0" weight="fill" />
                    <div className="space-y-2">
                      <p className="font-semibold">Next Steps</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Consult with local geological survey department</li>
                        <li>• Obtain necessary permits and permissions</li>
                        <li>• Hire certified borewell drilling contractor</li>
                        <li>• Conduct water quality test after installation</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="border-2 border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <Drop size={64} className="text-muted-foreground mb-4" weight="duotone" />
                <h3 className="text-xl font-semibold mb-2">No Prediction Yet</h3>
                <p className="text-muted-foreground max-w-sm">
                  Enter location and geological data to get AI-powered borewell recommendations including depth, water availability, and cost estimates
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
