import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { whoStandards, determineQuality } from '@/lib/waterData'
import { Warning, CheckCircle, Drop, Flask, Funnel, Spinner } from '@phosphor-icons/react'

interface PredictionResult {
  quality: 'Good' | 'Moderate' | 'Poor'
  healthRisks: string[]
  solutions: string[]
  severity: 'low' | 'medium' | 'high'
}

export function HealthPredictorPage() {
  const [formData, setFormData] = useState({
    ph: '',
    tds: '',
    turbidity: '',
    temperature: '',
    dissolvedOxygen: '',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [prediction, setPrediction] = useState<PredictionResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    const ph = parseFloat(formData.ph)
    if (!formData.ph || isNaN(ph) || ph < 0 || ph > 14) {
      newErrors.ph = 'pH must be between 0 and 14'
    }

    const tds = parseFloat(formData.tds)
    if (!formData.tds || isNaN(tds) || tds < 0 || tds > 10000) {
      newErrors.tds = 'TDS must be between 0 and 10000 mg/L'
    }

    const turbidity = parseFloat(formData.turbidity)
    if (!formData.turbidity || isNaN(turbidity) || turbidity < 0 || turbidity > 100) {
      newErrors.turbidity = 'Turbidity must be between 0 and 100 NTU'
    }

    const temperature = parseFloat(formData.temperature)
    if (!formData.temperature || isNaN(temperature) || temperature < 0 || temperature > 50) {
      newErrors.temperature = 'Temperature must be between 0 and 50°C'
    }

    const dissolvedOxygen = parseFloat(formData.dissolvedOxygen)
    if (!formData.dissolvedOxygen || isNaN(dissolvedOxygen) || dissolvedOxygen < 0 || dissolvedOxygen > 20) {
      newErrors.dissolvedOxygen = 'Dissolved Oxygen must be between 0 and 20 mg/L'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const predictHealthImpact = () => {
    if (!validateForm()) return

    setIsLoading(true)

    setTimeout(() => {
      const ph = parseFloat(formData.ph)
      const tds = parseFloat(formData.tds)
      const turbidity = parseFloat(formData.turbidity)
      const temperature = parseFloat(formData.temperature)
      const dissolvedOxygen = parseFloat(formData.dissolvedOxygen)

      const quality = determineQuality({ ph, tds, turbidity, dissolvedOxygen })
      const healthRisks: string[] = []
      const solutions: string[] = []
      let severity: 'low' | 'medium' | 'high' = 'low'

      if (ph < 6.5 || ph > 8.5) {
        if (ph < 6.5) {
          healthRisks.push('Acidic water may cause metallic taste and corrosion of pipes, leading to metal contamination')
          solutions.push('Use pH neutralization filters or add calcite/alkaline minerals')
        } else {
          healthRisks.push('Alkaline water may cause bitter taste and scale deposits')
          solutions.push('Install acid injection system or reverse osmosis')
        }
        severity = ph < 5.5 || ph > 9.0 ? 'high' : 'medium'
      }

      if (tds > 500) {
        healthRisks.push('High TDS can cause gastrointestinal issues, kidney problems, and unpleasant taste')
        solutions.push('Install RO (Reverse Osmosis) water purifier')
        if (tds > 1000) severity = 'high'
        else if (severity === 'low') severity = 'medium'
      }

      if (turbidity > 5) {
        healthRisks.push('High turbidity indicates presence of suspended particles, bacteria, and pathogens causing waterborne diseases')
        solutions.push('Use multi-stage filtration with sediment filters and UV purification')
        if (turbidity > 10) severity = 'high'
        else if (severity === 'low') severity = 'medium'
      }

      if (dissolvedOxygen < 5) {
        healthRisks.push('Low dissolved oxygen indicates poor water quality and potential anaerobic bacterial growth')
        solutions.push('Aeration treatment and ensure proper water circulation')
        if (dissolvedOxygen < 3) severity = 'high'
        else if (severity === 'low') severity = 'medium'
      }

      if (temperature > 25) {
        healthRisks.push('Elevated temperature promotes bacterial growth and reduces dissolved oxygen')
        solutions.push('Store water in cool places and ensure proper circulation')
        if (temperature > 30 && severity === 'low') severity = 'medium'
      }

      if (tds > 1000 && turbidity > 10) {
        healthRisks.push('Combined high TDS and turbidity significantly increase risk of waterborne diseases including cholera, typhoid, and dysentery')
        severity = 'high'
      }

      if (healthRisks.length === 0) {
        healthRisks.push('No significant health risks detected. Water parameters are within acceptable limits.')
        solutions.push('Continue regular monitoring and maintain current water treatment practices')
      } else {
        solutions.push('Boil water before consumption as an immediate safety measure')
        solutions.push('Regular water quality testing recommended (monthly)')
      }

      setPrediction({ quality, healthRisks, solutions, severity })
      setIsLoading(false)
    }, 1500)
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
      ph: '',
      tds: '',
      turbidity: '',
      temperature: '',
      dissolvedOxygen: '',
    })
    setErrors({})
    setPrediction(null)
  }

  return (
    <div className="container mx-auto px-4 md:px-8 lg:px-16 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Health Impact Prediction</h1>
        <p className="text-muted-foreground">
          Analyze water quality parameters to predict potential health risks and get treatment recommendations
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Flask size={24} className="text-primary" weight="duotone" />
                Enter Water Quality Parameters
              </CardTitle>
              <CardDescription>Input measured values from your water sample</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="ph">pH Level</Label>
                <Input
                  id="ph"
                  type="number"
                  step="0.1"
                  placeholder="e.g., 7.2"
                  value={formData.ph}
                  onChange={(e) => handleInputChange('ph', e.target.value)}
                  className={errors.ph ? 'border-destructive' : ''}
                />
                {errors.ph && (
                  <p className="text-sm text-destructive mt-1">{errors.ph}</p>
                )}
                <p className="text-xs text-muted-foreground mt-1">
                  Normal range: {whoStandards.ph.min} - {whoStandards.ph.max}
                </p>
              </div>

              <div>
                <Label htmlFor="tds">Total Dissolved Solids (TDS)</Label>
                <Input
                  id="tds"
                  type="number"
                  step="1"
                  placeholder="e.g., 350"
                  value={formData.tds}
                  onChange={(e) => handleInputChange('tds', e.target.value)}
                  className={errors.tds ? 'border-destructive' : ''}
                />
                {errors.tds && (
                  <p className="text-sm text-destructive mt-1">{errors.tds}</p>
                )}
                <p className="text-xs text-muted-foreground mt-1">
                  Normal range: ≤ {whoStandards.tds.max} {whoStandards.tds.unit}
                </p>
              </div>

              <div>
                <Label htmlFor="turbidity">Turbidity</Label>
                <Input
                  id="turbidity"
                  type="number"
                  step="0.1"
                  placeholder="e.g., 2.5"
                  value={formData.turbidity}
                  onChange={(e) => handleInputChange('turbidity', e.target.value)}
                  className={errors.turbidity ? 'border-destructive' : ''}
                />
                {errors.turbidity && (
                  <p className="text-sm text-destructive mt-1">{errors.turbidity}</p>
                )}
                <p className="text-xs text-muted-foreground mt-1">
                  Normal range: ≤ {whoStandards.turbidity.max} {whoStandards.turbidity.unit}
                </p>
              </div>

              <div>
                <Label htmlFor="temperature">Temperature</Label>
                <Input
                  id="temperature"
                  type="number"
                  step="0.1"
                  placeholder="e.g., 25"
                  value={formData.temperature}
                  onChange={(e) => handleInputChange('temperature', e.target.value)}
                  className={errors.temperature ? 'border-destructive' : ''}
                />
                {errors.temperature && (
                  <p className="text-sm text-destructive mt-1">{errors.temperature}</p>
                )}
                <p className="text-xs text-muted-foreground mt-1">
                  Normal range: ≤ {whoStandards.temperature.max} {whoStandards.temperature.unit}
                </p>
              </div>

              <div>
                <Label htmlFor="dissolvedOxygen">Dissolved Oxygen (DO)</Label>
                <Input
                  id="dissolvedOxygen"
                  type="number"
                  step="0.1"
                  placeholder="e.g., 6.5"
                  value={formData.dissolvedOxygen}
                  onChange={(e) => handleInputChange('dissolvedOxygen', e.target.value)}
                  className={errors.dissolvedOxygen ? 'border-destructive' : ''}
                />
                {errors.dissolvedOxygen && (
                  <p className="text-sm text-destructive mt-1">{errors.dissolvedOxygen}</p>
                )}
                <p className="text-xs text-muted-foreground mt-1">
                  Normal range: ≥ {whoStandards.dissolvedOxygen.min} {whoStandards.dissolvedOxygen.unit}
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <Button onClick={predictHealthImpact} className="flex-1" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Spinner className="animate-spin mr-2" size={18} />
                      Analyzing...
                    </>
                  ) : (
                    'Predict Health Impact'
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
                  <div className="flex items-center justify-between">
                    <CardTitle>Water Quality Assessment</CardTitle>
                    <Badge
                      className={
                        prediction.quality === 'Good'
                          ? 'bg-success/10 text-success border-success/20'
                          : prediction.quality === 'Moderate'
                          ? 'bg-warning/10 text-warning border-warning/20'
                          : 'bg-destructive/10 text-destructive border-destructive/20'
                      }
                    >
                      {prediction.quality}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <Alert
                    className={
                      prediction.severity === 'high'
                        ? 'border-destructive/50 bg-destructive/5'
                        : prediction.severity === 'medium'
                        ? 'border-warning/50 bg-warning/5'
                        : 'border-success/50 bg-success/5'
                    }
                  >
                    <div className="flex items-start gap-3">
                      {prediction.severity === 'low' ? (
                        <CheckCircle size={24} className="text-success" weight="fill" />
                      ) : (
                        <Warning size={24} className={prediction.severity === 'high' ? 'text-destructive' : 'text-warning'} weight="fill" />
                      )}
                      <AlertDescription>
                        <p className="font-semibold mb-1">
                          Severity: {prediction.severity.charAt(0).toUpperCase() + prediction.severity.slice(1)}
                        </p>
                        <p className="text-sm">
                          {prediction.severity === 'high'
                            ? 'Immediate action required. Water is not safe for consumption.'
                            : prediction.severity === 'medium'
                            ? 'Treatment recommended before consumption.'
                            : 'Water quality is acceptable with regular monitoring.'}
                        </p>
                      </AlertDescription>
                    </div>
                  </Alert>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Warning size={24} className="text-destructive" weight="duotone" />
                    Potential Health Risks
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {prediction.healthRisks.map((risk, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Drop size={20} className="text-primary mt-0.5 flex-shrink-0" weight="fill" />
                        <span className="text-sm">{risk}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Funnel size={24} className="text-success" weight="duotone" />
                    Recommended Solutions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {prediction.solutions.map((solution, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle size={20} className="text-success mt-0.5 flex-shrink-0" weight="fill" />
                        <span className="text-sm">{solution}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="border-2 border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <Flask size={64} className="text-muted-foreground mb-4" weight="duotone" />
                <h3 className="text-xl font-semibold mb-2">No Prediction Yet</h3>
                <p className="text-muted-foreground max-w-sm">
                  Enter water quality parameters and click "Predict Health Impact" to see the analysis and recommendations
                </p>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle>WHO Water Quality Standards</CardTitle>
              <CardDescription>Reference values for drinking water</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-medium">pH Level</span>
                  <span className="text-muted-foreground">
                    {whoStandards.ph.min} - {whoStandards.ph.max}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-medium">TDS</span>
                  <span className="text-muted-foreground">
                    ≤ {whoStandards.tds.max} {whoStandards.tds.unit}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-medium">Turbidity</span>
                  <span className="text-muted-foreground">
                    ≤ {whoStandards.turbidity.max} {whoStandards.turbidity.unit}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-medium">Temperature</span>
                  <span className="text-muted-foreground">
                    ≤ {whoStandards.temperature.max} {whoStandards.temperature.unit}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="font-medium">Dissolved Oxygen</span>
                  <span className="text-muted-foreground">
                    ≥ {whoStandards.dissolvedOxygen.min} {whoStandards.dissolvedOxygen.unit}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
