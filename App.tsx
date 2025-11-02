import React, { useState } from 'react';
import Header from './components/Header';
import MapComponent from './components/MapComponent';
import SellLandModal from './components/SellLandModal';
import PurchaseLandModal, { PurchaseSubmission } from './components/PurchaseLandModal';
import PropertyDetailsSidebar from './components/PropertyDetailsSidebar';
import RecordListSidebar from './components/RecordListSidebar';
import Login from './components/Login';
import ProfilePage from './components/ProfilePage';
import DeveloperDashboard from './components/DeveloperDashboard';
import LandingPage from './components/LandingPage';
import { Property, LatLng, VerificationStatus, PurchaseRequest } from './types';
import { EyeSlashIcon } from './components/icons';
import WatsonChat from './components/WatsonChat'; // ✅ Import Watson Assistant

// Some initial dummy data for demonstration with real LatLng for Narhe, Pune
const initialProperties: Property[] = [
  {
    id: 'prop1',
    ownerName: 'Ramesh Kumar',
    ownerContact: 'ramesh.k@example.gov.in',
    marketValue: 12000000,
    surveyNumber: 'SN-45/B',
    description: 'Prime agricultural land located in Narhe, Pune. Features excellent soil quality and access to irrigation facilities. Fully documented and free of any encumbrances.',
    area: [
      { lat: 18.465, lng: 73.818 },
      { lat: 18.466, lng: 73.82 },
      { lat: 18.464, lng: 73.821 },
      { lat: 18.463, lng: 73.819 }
    ],
    isForSale: true,
    transactionStatus: 'available',
    saleDeed: { fileName: 'SaleDeed_SN45B.pdf', status: 'verified' },
    taxReceipt: { fileName: 'TaxReceipt_2024_SN45B.pdf', status: 'verified' },
    encumbranceCertificate: { fileName: 'EC_SN45B.pdf', status: 'verified' },
    verificationStatus: 'verified'
  },
  {
    id: 'prop2',
    ownerName: 'Sunita Sharma',
    ownerContact: 'sunita.s@example.gov.in',
    marketValue: 18500000,
    surveyNumber: 'SN-102/A-1',
    description: 'Residential plot in a rapidly developing area. Approved for multi-story construction. Close proximity to main highway and local market.',
    area: [
      { lat: 18.46, lng: 73.815 },
      { lat: 18.461, lng: 73.816 },
      { lat: 18.46, lng: 73.817 },
      { lat: 18.459, lng: 73.816 }
    ],
    isForSale: false,
    saleDeed: { fileName: 'SaleDeed_SN102A1.pdf', status: 'verified' },
    taxReceipt: { fileName: 'TaxReceipt_2024_SN102A1.pdf', status: 'verified' },
    encumbranceCertificate: { fileName: 'EC_SN102A1.pdf', status: 'verified' },
    verificationStatus: 'verified'
  }
];

type NewPropertySubmission = {
  ownerContact: string;
  marketValue: number;
  surveyNumber: string;
  description: string;
  area: LatLng[];
  saleDeedFile: string;
  taxReceiptFile: string;
  encumbranceCertificateFile: string;
  isForSale: boolean;
};

const App: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>(initialProperties);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isSellModalOpen, setSellModalOpen] = useState(false);
  const [isPurchaseModalOpen, setPurchaseModalOpen] = useState(false);
  const [propertyToPurchase, setPropertyToPurchase] = useState<Property | null>(null);
  const [isMapVisible, setMapVisible] = useState(true);
  const [isRecordListOpen, setRecordListOpen] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [userLocation, setUserLocation] = useState<LatLng | null>(null);
  const [flyToCoords, setFlyToCoords] = useState<LatLng | undefined>(undefined);

  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [currentUserRole, setCurrentUserRole] = useState<'user' | 'admin' | null>(null);
  const [currentView, setCurrentView] = useState<'map' | 'profile' | 'dashboard'>('map');

  const handleLogin = (username: string) => {
    const userRole = username.toLowerCase() === 'admin' ? 'admin' : 'user';
    setCurrentUser(username);
    setCurrentUserRole(userRole);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentUserRole(null);
    setCurrentView('map');
    setMapVisible(true);
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const newCoords = { lat: position.coords.latitude, lng: position.coords.longitude };
        setUserLocation(newCoords);
        setFlyToCoords(newCoords);
        setIsLocating(false);
      },
      () => {
        alert("Could not retrieve your location.");
        setIsLocating(false);
      }
    );
  };

  const handleAddProperty = (newPropertyData: NewPropertySubmission) => {
    if (!currentUser) return;
    const newProperty: Property = {
      id: `prop${Date.now()}`,
      ownerName: currentUser,
      isForSale: newPropertyData.isForSale,
      transactionStatus: newPropertyData.isForSale ? 'available' : undefined,
      verificationStatus: 'pending',
      ownerContact: newPropertyData.ownerContact,
      marketValue: newPropertyData.marketValue,
      surveyNumber: newPropertyData.surveyNumber,
      description: newPropertyData.description,
      area: newPropertyData.area,
      saleDeed: { fileName: newPropertyData.saleDeedFile, status: 'pending' },
      taxReceipt: { fileName: newPropertyData.taxReceiptFile, status: 'pending' },
      encumbranceCertificate: { fileName: newPropertyData.encumbranceCertificateFile, status: 'pending' }
    };
    setProperties(prev => [...prev, newProperty]);
    setSellModalOpen(false);
    setMapVisible(true);
  };

  const handleSelectProperty = (property: Property) => {
    setRecordListOpen(false);
    setCurrentView('map');
    setMapVisible(true);
    setSelectedProperty(property);
  };

  const handleCloseSidebar = () => setSelectedProperty(null);

  const handleOpenSellModal = () => {
    setSellModalOpen(true);
    setMapVisible(false);
  };

  const handleCloseModal = () => {
    setSellModalOpen(false);
    setMapVisible(true);
  };

  const handleOpenPurchaseModal = (property: Property) => {
    setPropertyToPurchase(property);
    setPurchaseModalOpen(true);
    setMapVisible(false);
  };

  const handleClosePurchaseModal = () => {
    setPurchaseModalOpen(false);
    setPropertyToPurchase(null);
    setMapVisible(true);
  };

  const handleSubmitPurchaseRequest = (purchaseData: PurchaseSubmission) => {
    if (!currentUser || !propertyToPurchase) return;
    const newPurchaseRequest: PurchaseRequest = {
      buyerName: currentUser,
      buyerContact: purchaseData.buyerContact,
      offerValue: purchaseData.offerValue,
      identityProof: { fileName: purchaseData.identityProofFile, status: 'pending' },
      addressProof: { fileName: purchaseData.addressProofFile, status: 'pending' },
      panCard: { fileName: purchaseData.panCardFile, status: 'pending' }
    };
    setProperties(prev => prev.map(p =>
      p.id === propertyToPurchase.id
        ? { ...p, transactionStatus: 'purchase_pending', purchaseRequest: newPurchaseRequest }
        : p
    ));
    handleClosePurchaseModal();
  };

  if (!currentUser) {
    return (
      <>
        <LandingPage onLogin={handleLogin} />
        {/* 👇 Watson Chat always visible, even before login */}
        <WatsonChat />
      </>
    );
  }

  return (
    <main className="h-screen w-screen bg-[#1B3C53] text-white relative">
      <Header
        currentUser={currentUser}
        currentUserRole={currentUserRole}
        onLogout={handleLogout}
        onSellClick={handleOpenSellModal}
        isMapVisible={isMapVisible}
        onToggleMapView={() => setMapVisible(!isMapVisible)}
        onToggleRecordList={() => setRecordListOpen(!isRecordListOpen)}
        onGetLocationClick={handleGetLocation}
        isLocating={isLocating}
        onProfileClick={() => { setCurrentView('profile'); setMapVisible(false); }}
        onDashboardClick={() => { setCurrentView('dashboard'); setMapVisible(false); }}
      />

      {currentView === 'profile' && (
        <ProfilePage
          currentUser={currentUser}
          properties={properties.filter(p => p.ownerName === currentUser)}
          onBackToMap={() => setCurrentView('map')}
        />
      )}

      {currentView === 'dashboard' && currentUserRole === 'admin' && (
        <DeveloperDashboard
          properties={properties}
          onBackToMap={() => setCurrentView('map')}
        />
      )}

      {isMapVisible && (
        <MapComponent properties={properties} onPropertySelect={handleSelectProperty} flyToCoords={flyToCoords} userLocation={userLocation} />
      )}

      <RecordListSidebar
        properties={properties}
        isOpen={isRecordListOpen}
        onClose={() => setRecordListOpen(false)}
        onPropertySelect={handleSelectProperty}
      />

      <PropertyDetailsSidebar
        property={selectedProperty}
        onClose={handleCloseSidebar}
        currentUser={currentUser}
        onInitiatePurchase={handleOpenPurchaseModal}
      />

      <SellLandModal
        isOpen={isSellModalOpen}
        onClose={handleCloseModal}
        onAddProperty={handleAddProperty}
        currentUser={currentUser}
      />

      <PurchaseLandModal
        isOpen={isPurchaseModalOpen}
        onClose={handleClosePurchaseModal}
        onSubmitPurchase={handleSubmitPurchaseRequest}
        currentUser={currentUser}
        property={propertyToPurchase}
      />

      
      <WatsonChat />
    </main>
  );
};

export default App;
