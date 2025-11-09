import React, { useState, useEffect } from 'react';
import { SignedIn, SignedOut, useUser, Protect } from '@clerk/clerk-react';
import Header from './components/Header';
import MapComponent from './components/MapComponent';
import SellLandModal from './components/SellLandModal';
import PurchaseLandModal, { PurchaseSubmission } from './components/PurchaseLandModal';
import PropertyDetailsSidebar from './components/PropertyDetailsSidebar';
import RecordListSidebar from './components/RecordListSidebar';

import ProfilePage from './components/ProfilePage';
import DeveloperDashboard from './components/DeveloperDashboard';
import LandingPage from './components/LandingPage';
import { Property, LatLng, VerificationStatus, Document, PurchaseRequest } from './types';
import { EyeSlashIcon, MapPinIcon } from './components/icons';

// Some initial dummy data for demonstration with real LatLng for Narhe, Pune
const initialProperties: Property[] = [
  {
    id: 'prop1',
    ownerName: 'Ramesh Kumar',
    ownerContact: 'ramesh.k@example.gov.in',
    marketValue: 12000000, // in INR
    surveyNumber: 'SN-45/B',
    description: 'Prime agricultural land located in Narhe, Pune. Features excellent soil quality and access to irrigation facilities. Fully documented and free of any encumbrances.',
    area: [{lat: 18.465, lng: 73.818}, {lat: 18.466, lng: 73.820}, {lat: 18.464, lng: 73.821}, {lat: 18.463, lng: 73.819}],
    isForSale: true,
    transactionStatus: 'available',
    saleDeed: { fileName: 'SaleDeed_SN45B.pdf', status: 'verified' },
    taxReceipt: { fileName: 'TaxReceipt_2024_SN45B.pdf', status: 'verified' },
    encumbranceCertificate: { fileName: 'EC_SN45B.pdf', status: 'verified' },
    verificationStatus: 'verified',
  },
  {
    id: 'prop2',
    ownerName: 'Sunita Sharma',
    ownerContact: 'sunita.s@example.gov.in',
    marketValue: 18500000, // in INR
    surveyNumber: 'SN-102/A-1',
    description: 'Residential plot in a rapidly developing area. Approved for multi-story construction. Close proximity to main highway and local market.',
    area: [{lat: 18.460, lng: 73.815}, {lat: 18.461, lng: 73.816}, {lat: 18.460, lng: 73.817}, {lat: 18.459, lng: 73.816}],
    isForSale: false,
    saleDeed: { fileName: 'SaleDeed_SN102A1.pdf', status: 'verified' },
    taxReceipt: { fileName: 'TaxReceipt_2024_SN102A1.pdf', status: 'verified' },
    encumbranceCertificate: { fileName: 'EC_SN102A1.pdf', status: 'verified' },
    verificationStatus: 'verified',
  },
  {
    id: 'prop3',
    ownerName: 'Vikram Singh',
    ownerContact: 'vikram.s@example.gov.in',
    marketValue: 8500000, // in INR
    surveyNumber: 'SN-78/C',
    description: 'Secluded, wooded area perfect for a small farmhouse or nature retreat. Rich in local flora and fauna.',
    area: [{lat: 18.468, lng: 73.814}, {lat: 18.469, lng: 73.815}, {lat: 18.468, lng: 73.816}],
    isForSale: false,
    saleDeed: { fileName: 'SaleDeed_SN78C.pdf', status: 'rejected', remark: 'Signature does not match records.' },
    taxReceipt: { fileName: 'TaxReceipt_2024_SN78C.pdf', status: 'verified' },
    encumbranceCertificate: { fileName: 'EC_SN78C.pdf', status: 'verified' },
    verificationStatus: 'rejected',
    rejectionReason: 'Boundary mismatch with official survey records.'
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
  const [currentView, setCurrentView] = useState<'map' | 'profile' | 'dashboard' | 'records'>('map');
  
  const { isSignedIn, user } = useUser();
  const currentUser = isSignedIn ? user?.username : null;
  const currentUserRole = user?.publicMetadata.role as 'user' | 'admin' | null;

  console.log('currentView:', currentView);
  console.log('currentUserRole:', currentUserRole);
  console.log('isMapVisible:', isMapVisible);

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }
    setIsLocating(true);
    setUserLocation(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const newCoords = { lat: position.coords.latitude, lng: position.coords.longitude };
        setUserLocation(newCoords);
        setFlyToCoords(newCoords);
        if (!isMapVisible) setMapVisible(true);
        setCurrentView('map');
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
      encumbranceCertificate: { fileName: newPropertyData.encumbranceCertificateFile, status: 'pending' },
    };
    setProperties(prev => [...prev, newProperty]);
    setSellModalOpen(false);
    setMapVisible(true);
    setCurrentView('map');
    setTimeout(() => { setSelectedProperty(newProperty); }, 300);
  };

  const handleSelectProperty = (property: Property) => {
    setRecordListOpen(false);
    setCurrentView('map');
    setMapVisible(true);
    setSelectedProperty(property);
  };

  const handleCloseSidebar = () => setSelectedProperty(null);
  
  const handleOpenSellModal = () => {
    setSelectedProperty(null);
    setRecordListOpen(false);
    setSellModalOpen(true);
    setMapVisible(false);
  }

  const handleCloseModal = () => {
    setSellModalOpen(false);
    setMapVisible(true);
  }

  const handleOpenPurchaseModal = (property: Property) => {
      setPropertyToPurchase(property);
      setPurchaseModalOpen(true);
      setMapVisible(false);
      setSelectedProperty(null);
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
          panCard: { fileName: purchaseData.panCardFile, status: 'pending' },
      };

      setProperties(prev => prev.map(p => 
          p.id === propertyToPurchase.id 
          ? { ...p, transactionStatus: 'purchase_pending', purchaseRequest: newPurchaseRequest } 
          : p
      ));
      
      handleClosePurchaseModal();
      // Re-select property to show updated status
      setTimeout(() => {
          const updatedProperty = properties.find(p => p.id === propertyToPurchase.id);
          if (updatedProperty) {
              setSelectedProperty({ ...updatedProperty, transactionStatus: 'purchase_pending', purchaseRequest: newPurchaseRequest });
          }
      }, 300);
  };
  
  const handleCloseRecordList = () => {
    setRecordListOpen(false);
    setMapVisible(true);
    setCurrentView('map');
  };

  const handleToggleRecordList = () => {
    if (isRecordListOpen) {
      handleCloseRecordList();
    } else {
      setCurrentView('records');
      setMapVisible(false);
      setRecordListOpen(true);
      setSelectedProperty(null);
    }
  };

  const handleMarkForSale = (propertyId: string) => {
    setProperties(prev => prev.map(p => {
        if (p.id === propertyId) {
            const isNowForSale = !p.isForSale;
            return { ...p, isForSale: isNowForSale, transactionStatus: isNowForSale ? 'available' : undefined };
        }
        return p;
    }));
  }
  
  const handleUpdateDocument = (propertyId: string, docKey: keyof Pick<Property, 'saleDeed' | 'taxReceipt' | 'encumbranceCertificate'>, status: VerificationStatus, remark?: string) => {
      setProperties(prev => prev.map(p => {
          if (p.id === propertyId) {
              const updatedDoc = { ...p[docKey], status, remark: remark === undefined ? p[docKey].remark : remark };
              return { ...p, [docKey]: updatedDoc };
          }
          return p;
      }));
  };
  
  const handleUpdateBuyerDocument = (propertyId: string, docKey: keyof Omit<PurchaseRequest, 'buyerName' | 'buyerContact' | 'offerValue'>, status: VerificationStatus, remark?: string) => {
      setProperties(prev => prev.map(p => {
          if (p.id === propertyId && p.purchaseRequest) {
              const updatedDoc = { ...p.purchaseRequest[docKey], status, remark: remark === undefined ? p.purchaseRequest[docKey].remark : remark };
              const updatedPurchaseRequest = { ...p.purchaseRequest, [docKey]: updatedDoc };
              return { ...p, purchaseRequest: updatedPurchaseRequest };
          }
          return p;
      }));
  };

  const handleUpdateVerification = (propertyId: string, status: VerificationStatus, reason?: string) => {
      setProperties(prev => prev.map(p => {
          if (p.id === propertyId) {
              const updatedProp = { ...p, verificationStatus: status, rejectionReason: reason || undefined };
              if (status === 'verified') {
                updatedProp.saleDeed.remark = undefined;
                updatedProp.taxReceipt.remark = undefined;
                updatedProp.encumbranceCertificate.remark = undefined;
              }
              return updatedProp;
          }
          return p;
      }));
  };
  
  const handleApproveTransfer = (propertyId: string) => {
      setProperties(prev => prev.map(p => {
          if (p.id === propertyId && p.purchaseRequest) {
              return {
                  ...p,
                  ownerName: p.purchaseRequest.buyerName,
                  ownerContact: p.purchaseRequest.buyerContact,
                  isForSale: false,
                  transactionStatus: 'sold',
                  purchaseRequest: undefined, // Clear the request
                  // Optionally, reset verification status for new owner
                  verificationStatus: 'verified', // Assuming transfer makes it valid
                  rejectionReason: undefined,
              };
          }
          return p;
      }));
  };
  
  const handleRejectPurchase = (propertyId: string, reason: string) => {
      alert(`Purchase rejected for property ID ${propertyId}. Reason: ${reason}`);
      setProperties(prev => prev.map(p => {
          if (p.id === propertyId) {
              return { ...p, transactionStatus: 'available', purchaseRequest: undefined };
          }
          return p;
      }));
  };


  return (
    <>
      <SignedOut>
        <LandingPage />
      </SignedOut>
      <SignedIn>
        <main className="h-screen w-screen bg-[#1B3C53] text-white relative overflow-hidden">
          <Header 
            onSellClick={handleOpenSellModal}
            isMapVisible={isMapVisible}
            onToggleMapView={() => {
                if (currentView !== 'map') {
                    setCurrentView('map');
                    setMapVisible(true);
                } else {
                    setMapVisible(!isMapVisible);
                }
                if (isRecordListOpen) {
                  setRecordListOpen(false);
                }
            }}
            onToggleRecordList={handleToggleRecordList}
            onGetLocationClick={handleGetLocation}
            isLocating={isLocating}
            onProfileClick={() => { setCurrentView('profile'); setMapVisible(false); }}
            onDashboardClick={() => { setCurrentView('dashboard'); setMapVisible(false); }}
          />
          
          {currentView === 'profile' && (
            <ProfilePage
                currentUser={currentUser}
                properties={properties.filter(p => p.ownerName === currentUser)}
                onMarkForSale={handleMarkForSale}
                onBackToMap={() => { setCurrentView('map'); setMapVisible(true); }}
            />
          )}
          
          {(currentUserRole === 'admin' || currentUserRole === 'user') && currentView === 'dashboard' && (
            <DeveloperDashboard
                properties={properties}
                onUpdateVerification={handleUpdateVerification}
                onUpdateDocument={handleUpdateDocument}
                onUpdateBuyerDocument={handleUpdateBuyerDocument}
                onApproveTransfer={handleApproveTransfer}
                onRejectPurchase={handleRejectPurchase}
                onBackToMap={() => { setCurrentView('map'); setMapVisible(true); }}
            />
          )}

          
          {currentView === 'records' && (
            <RecordListSidebar 
              properties={properties}
              isOpen={isRecordListOpen}
              onClose={handleCloseRecordList}
              onPropertySelect={handleSelectProperty}
            />
          )}

          {currentView === 'map' && (
            <div className={`absolute inset-0 pt-16 transition-opacity duration-300 ${isMapVisible ? 'opacity-100 z-10' : 'opacity-0 -z-10'}`}>
              {isMapVisible ? (
                  <MapComponent properties={properties} onPropertySelect={handleSelectProperty} flyToCoords={flyToCoords} userLocation={userLocation} />
              ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-[#1B3C53] p-4 text-center">
                      <div className="w-40 h-40 flex items-center justify-center bg-[#234C6A]/50 rounded-full mb-6">
                          <div className="w-32 h-32 flex items-center justify-center bg-[#234C6A] rounded-full">
                            <EyeSlashIcon className="h-16 w-16 text-[#4A6E8A]" />
                          </div>
                      </div>
                      <h2 className="text-2xl font-bold text-white">Map View is Hidden</h2>
                      <p className="mt-2 max-w-sm text-slate-400">Your focus is currently on another panel. Click the eye icon in the header to bring the map back into view.</p>
                  </div>
              )}


                <PropertyDetailsSidebar
                  property={selectedProperty}
                  onClose={handleCloseSidebar}
                  currentUser={currentUser}
                  onInitiatePurchase={handleOpenPurchaseModal}
                />
            </div>
          )}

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
        </main>
      </SignedIn>
    </>
  );
};

export default App;