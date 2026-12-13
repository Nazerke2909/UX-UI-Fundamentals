import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthPage } from './pages/AuthPage'
import { DeliveryCompletedPage } from './pages/DeliveryCompletedPage'
import { HomePage } from './pages/HomePage'
import { LiveTrackingPage } from './pages/LiveTrackingPage'
import { OrderHistoryPage } from './pages/OrderHistoryPage'
import { ProfilePage } from './pages/ProfilePage'
import { RoutePlaceholder } from './pages/RoutePlaceholder'
import { SettingsPage } from './pages/SettingsPage'
import { SplashPage } from './pages/SplashPage'
import { CreateDeliveryPage } from './pages/delivery/CreateDeliveryPage'
import { DeliveryAddressPage } from './pages/delivery/DeliveryAddressPage'
import { DeliveryTimePage } from './pages/delivery/DeliveryTimePage'
import { OrderConfirmationPage } from './pages/delivery/OrderConfirmationPage'
import { ParcelDetailsPage } from './pages/delivery/ParcelDetailsPage'
import { PaymentPage } from './pages/delivery/PaymentPage'
import { PickupAddressPage } from './pages/delivery/PickupAddressPage'
import { PriceEstimatePage } from './pages/delivery/PriceEstimatePage'
import { DeliveryProvider } from './state/DeliveryContext'

function App() {
  return (
    <DeliveryProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SplashPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/delivery/new" element={<CreateDeliveryPage />} />
          <Route path="/delivery/pickup" element={<PickupAddressPage />} />
          <Route path="/delivery/dropoff" element={<DeliveryAddressPage />} />
          <Route path="/delivery/parcel" element={<ParcelDetailsPage />} />
          <Route path="/delivery/time" element={<DeliveryTimePage />} />
          <Route path="/delivery/estimate" element={<PriceEstimatePage />} />
          <Route path="/delivery/payment" element={<PaymentPage />} />
          <Route path="/delivery/confirmed" element={<OrderConfirmationPage />} />
          <Route path="/delivery/:id/tracking" element={<LiveTrackingPage />} />
          <Route path="/delivery/:id/completed" element={<DeliveryCompletedPage />} />
          <Route path="/orders" element={<OrderHistoryPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<RoutePlaceholder label="Page not found" topBar />} />
        </Routes>
      </BrowserRouter>
    </DeliveryProvider>
  )
}

export default App
