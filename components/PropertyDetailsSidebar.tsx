import React from 'react';
import { Property } from '../types';
import { CloseIcon, ClockIcon, CheckCircleIcon, XCircleIcon, CurrencyRupeeIcon } from './icons';

const DocumentRow = ({ label, fileName }: { label: string, fileName: string }) => (
    <div className="flex justify-between items-center text-sm py-3 border-b border-[#234C6A]">
        <span className="text-slate-300">{label}</span>
        <span className="font-mono text-teal-300 bg-[#1B3C53] px-2 py-1 rounded text-xs">{fileName}</span>
    </div>
);

const VerificationStatusDisplay = ({ status, reason }: { status: Property['verificationStatus'], reason?: string }) => {
    const statusConfig = {
        pending: {
            Icon: ClockIcon,
            text: 'Pending Verification',
            color: 'text-amber-300',
            bgColor: 'bg-amber-400/10'
        },
        verified: {
            Icon: CheckCircleIcon,
            text: 'Ownership Record Verified',
            color: 'text-teal-300',
            bgColor: 'bg-teal-400/10'
        },
        rejected: {
            Icon: XCircleIcon,
            text: 'Verification Rejected',
            color: 'text-red-400',
            bgColor: 'bg-red-400/10'
        }
    };

    const config = statusConfig[status];

    return (
        <div className={`p-4 rounded-lg ${config.bgColor}`}>
            <div className={`flex items-center gap-3 font-semibold ${config.color}`}>
                <config.Icon className="h-6 w-6" />
                <span>{config.text}</span>
            </div>
            {status === 'rejected' && reason && (
                <div className="mt-2 pl-9 text-sm text-red-300">
                    <p className="font-semibold">Reason:</p>
                    <p>{reason}</p>
                </div>
            )}
        </div>
    );
};

interface PropertyDetailsSidebarProps {
  property: Property | null;
  onClose: () => void;
  currentUser: string | null;
  onInitiatePurchase: (property: Property) => void;
}

const PropertyDetailsSidebar: React.FC<PropertyDetailsSidebarProps> = ({ property, onClose, currentUser, onInitiatePurchase }) => {
  const isVisible = !!property;
  const isOwner = currentUser === property?.ownerName;

  const getTransactionStatusBadge = () => {
    if (!property || !property.isForSale) return null;

    switch (property.transactionStatus) {
      case 'purchase_pending':
        return <span className="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider bg-amber-500 text-black">Purchase Pending</span>;
      case 'sold':
        return <span className="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider bg-slate-600 text-slate-200">Sold</span>;
      case 'available':
      default:
        return <span className="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider bg-teal-500 text-black">For Sale</span>;
    }
  }

  return (
    <div
      className={`absolute top-0 right-0 h-full w-full sm:w-96 bg-[#1B3C53]/80 backdrop-blur-sm z-30 transition-transform duration-300 ease-in-out ${
        isVisible ? 'translate-x-0' : 'translate-x-full'
      }`}
      aria-hidden={!isVisible}
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-details-heading"
    >
      <div className="flex flex-col h-full text-white border-l-2 border-[#122a3d]">
        {property && (
          <>
            <header className="flex items-center justify-between p-4 border-b-2 border-[#122a3d] flex-shrink-0 gap-4">
              <h2 id="property-details-heading" className="text-xl font-bold text-[#6E8CFB]">
                Land Record Details
              </h2>
              <div className="ml-auto">
                {getTransactionStatusBadge()}
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-[#234C6A] transition-colors flex-shrink-0"
                aria-label="Close property details"
              >
                <CloseIcon className="h-6 w-6" />
              </button>
            </header>

            <div className="flex-grow p-6 space-y-6 overflow-y-auto bg-[#234C6A]">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <h3 className="text-sm font-medium text-slate-400">Market Value (₹)</h3>
                        <p className="text-2xl font-bold text-white">₹{property.marketValue.toLocaleString('en-IN')}</p>
                    </div>
                     <div>
                        <h3 className="text-sm font-medium text-slate-400">Survey Number</h3>
                        <p className="text-2xl font-bold text-white">{property.surveyNumber}</p>
                    </div>
                </div>

              <div>
                <h3 className="text-sm font-medium text-slate-400">Official Description</h3>
                <p className="text-slate-200 whitespace-pre-wrap leading-relaxed">{property.description}</p>
              </div>

              <div className="border-t border-[#4A6E8A] pt-6">
                <h3 className="text-sm font-medium text-slate-400">Ownership Information</h3>
                <div className="mt-2 space-y-2">
                  <div>
                    <span className="font-semibold text-slate-200">{property.ownerName}</span>
                  </div>
                  <div>
                    <span className="text-slate-300">{property.ownerContact}</span>
                  </div>
                </div>
              </div>
              
              <div className="border-t border-[#4A6E8A] pt-6">
                <h3 className="text-sm font-medium text-slate-400">Submitted Documents</h3>
                <div className="mt-2 space-y-1">
                    <DocumentRow label="Sale Deed" fileName={property.saleDeed.fileName} />
                    <DocumentRow label="Tax Receipt" fileName={property.taxReceipt.fileName} />
                    <DocumentRow label="Encumbrance Certificate" fileName={property.encumbranceCertificate.fileName} />
                </div>
              </div>
            </div>
            
            <footer className="p-4 border-t-2 border-[#122a3d] flex-shrink-0 space-y-4 bg-[#234C6A]">
                 <VerificationStatusDisplay 
                    status={property.verificationStatus} 
                    reason={property.rejectionReason} 
                />
                {property.isForSale && property.transactionStatus === 'available' && (
                    <button
                        onClick={() => onInitiatePurchase(property)}
                        disabled={isOwner}
                        title={isOwner ? "You cannot purchase a property you already own." : "Initiate purchase process"}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-br from-teal-500 to-cyan-600 text-white font-bold rounded-lg shadow-md hover:from-teal-600 hover:to-cyan-700 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-opacity-75 transition-all duration-200 transform hover:scale-105 disabled:from-slate-600 disabled:to-slate-700 disabled:cursor-not-allowed disabled:scale-100"
                    >
                        <CurrencyRupeeIcon className="h-6 w-6" />
                        Initiate Purchase
                    </button>
                )}
            </footer>
          </>
        )}
      </div>
    </div>
  );
};

export default PropertyDetailsSidebar;