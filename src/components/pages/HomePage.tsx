import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ChartLine, Drop, Flask, MapTrifold } from '@phosphor-icons/react'

interface HomePageProps {
  onNavigate: (page: string) => void
}

export function HomePage({ onNavigate }: HomePageProps) {
  const features = [
    {
      icon: ChartLine,
      title: 'Real-time Monitoring',
      description: 'Track water quality parameters across multiple regions with IoT sensors providing continuous data updates.',
      color: 'text-accent',
    },
    {
      icon: Flask,
      title: 'Predictive Analytics',
      description: 'ML-powered predictions for health impacts based on water quality parameters and historical data.',
      color: 'text-primary',
    },
    {
      icon: MapTrifold,
      title: 'Borewell Location Prediction',
      description: 'Data-driven recommendations for optimal borewell placement based on geological and hydrological factors.',
      color: 'text-success',
    },
    {
      icon: Drop,
      title: 'Health Impact Analysis',
      description: 'Comprehensive assessment of potential health risks and personalized water treatment recommendations.',
      color: 'text-warning',
    },
  ]

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <section className="hero-gradient py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="flex justify-center mb-6">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary animate-wave">
                <Drop className="text-primary-foreground" size={48} weight="fill" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              ClearWave
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-semibold">
              Water Quality Monitoring System
            </p>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Advanced IoT-based water quality monitoring platform leveraging machine learning to ensure safe drinking water across India. Monitor real-time parameters, predict health impacts, and optimize borewell locations for sustainable water management.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" onClick={() => onNavigate('dashboard')} className="text-base">
                View Dashboard
              </Button>
              <Button size="lg" variant="outline" onClick={() => onNavigate('health')} className="text-base">
                Predict Health Impact
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Key Features</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools for water quality assessment and management
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index} className="transition-all hover:shadow-lg hover:-translate-y-1">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-lg bg-muted ${feature.color}`}>
                        <Icon size={28} weight="duotone" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                        <p className="text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-16 wave-gradient">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2">
              <CardContent className="p-8 md:p-12">
                <h2 className="text-3xl font-bold mb-4 text-center">About the System</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    ClearWave is part of India's Smart Cities Mission, designed to revolutionize water quality management through cutting-edge technology. Our platform integrates IoT sensors deployed across major cities to continuously monitor critical water quality parameters.
                  </p>
                  <p>
                    Using advanced machine learning algorithms, we analyze pH levels, Total Dissolved Solids (TDS), turbidity, temperature, and dissolved oxygen to provide real-time insights into water safety. Our predictive models can forecast potential health risks and recommend appropriate treatment methods.
                  </p>
                  <p>
                    The system also includes specialized tools for borewell location optimization, helping communities and organizations make data-driven decisions about water resource development while ensuring sustainable groundwater management.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
