import { Separator } from '@/components/ui/separator'
import { Drop, EnvelopeSimple, MapPin, Phone } from '@phosphor-icons/react'

export function Footer() {
  return (
    <footer className="border-t border-border bg-card mt-16">
      <div className="container mx-auto px-4 md:px-8 lg:px-16 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Drop className="text-primary-foreground" size={20} weight="fill" />
              </div>
              <span className="text-lg font-bold">ClearWave</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Advanced water quality monitoring system using IoT sensors and machine learning for healthier communities.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact Information</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <EnvelopeSimple size={16} />
                <span>info@clearwave.in</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>+91 1800-WATER-QUALITY</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>Hyderabad, India</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">About the Project</h3>
            <p className="text-sm text-muted-foreground">
              ClearWave is part of India's Smart Cities Mission, leveraging technology to ensure safe drinking water for all citizens through real-time monitoring and predictive analytics.
            </p>
          </div>
        </div>

        <Separator className="my-6" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2025 ClearWave. All rights reserved.</p>
          <p>Powered by Machine Learning & Web technology</p>
        </div>
      </div>
    </footer>
  )
}
