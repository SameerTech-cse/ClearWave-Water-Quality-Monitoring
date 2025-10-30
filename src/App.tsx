import { useKV } from '@github/spark/hooks'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { HomePage } from '@/components/pages/HomePage'
import { DashboardPage } from '@/components/pages/DashboardPage'
import { HealthPredictorPage } from '@/components/pages/HealthPredictorPage'
import { BorewellPredictorPage } from '@/components/pages/BorewellPredictorPage'
import { Toaster } from '@/components/ui/sonner'

type Page = 'home' | 'dashboard' | 'health' | 'borewell'

function App() {
  const [currentPage, setCurrentPage] = useKV<Page>('currentPage', 'home')

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page)
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />
      case 'dashboard':
        return <DashboardPage />
      case 'health':
        return <HealthPredictorPage />
      case 'borewell':
        return <BorewellPredictorPage />
      default:
        return <HomePage onNavigate={handleNavigate} />
    }
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <Header currentPage={currentPage || 'home'} onNavigate={handleNavigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <Toaster />
    </div>
  )
}

export default App