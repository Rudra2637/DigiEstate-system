
import React, { useState, useCallback, useEffect } from 'react';
import { Property } from '../types';
import { CloseIcon } from './icons';

export type PurchaseSubmission = {
    buyerContact: string;
    offerValue: number;
    identityProofFile: string;
    addressProofFile: string;
    panCardFile: string;
};

interface PurchaseLandModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitPurchase: (data: PurchaseSubmission) => void;
  currentUser: string | null;
  property: Property | null;
}

const FileInput = ({ label, id, onChange, fileName, required = true }: { label: string, id: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, fileName: string, required?: boolean }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-slate-300">{label}</label>
    <div className="mt-1 flex items-center">
      <label className="w-full flex items-center justify-between px-3 py-2 bg-slate-700 border border-slate-600 rounded-md shadow-sm cursor-pointer hover:bg-slate-600">
        <span className={`truncate text-sm ${fileName ? 'text-white' : 'text-slate-400'}`}>
          {fileName || `Upload ${label}...`}
        </span>
        <input id={id} name={id} type="file" className="sr-only" onChange={onChange} required={required} />
      </label>
    </div>
  </div>
);

const PurchaseLandModal: React.FC<PurchaseLandModalProps> = ({ isOpen, onClose, onSubmitPurchase, currentUser, property }) => {
  const [buyerContact, setBuyerContact] = useState('');
  const [offerValue, setOfferValue] = useState('');

  const [identityProofFile, setIdentityProofFile] = useState('');
  const [addressProofFile, setAddressProofFile] = useState('');
  const [panCardFile, setPanCardFile] = useState('');

  const handleFileChange = (setter: React.Dispatch<React.SetStateAction<string>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setter(e.target.files[0].name);
    } else {
      setter('');
    }
  };

  const resetForm = useCallback(() => {
    setBuyerContact('');
    setOfferValue('');
    setIdentityProofFile('');
    setAddressProofFile('');
    setPanCardFile('');
  }, []);

  useEffect(() => {
      // Pre-fill offer value with market value when property changes
      if (property) {
          setOfferValue(property.marketValue.toString());
      }
  }, [property])

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identityProofFile || !addressProofFile || !panCardFile) {
      alert("Please upload all required documents for the purchase.");
      return;
    }
    onSubmitPurchase({
      buyerContact,
      offerValue: parseFloat(offerValue) || 0,
      identityProofFile,
      addressProofFile,
      panCardFile,
    });
    handleClose();
  };

  if (!isOpen || !property) return null;

  const isFormValid = currentUser && buyerContact && offerValue && identityProofFile && addressProofFile && panCardFile;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-slate-800 rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col relative text-white border border-slate-600">
        <div className="flex items-center justify-between p-4 border-b border-slate-700">
          <h2 className="text-2xl font-bold text-sky-400">Initiate Property Purchase</h2>
          <button onClick={handleClose} className="text-slate-400 hover:text-white">
            <CloseIcon />
          </button>
        </div>

        <div className="flex-grow p-6 overflow-y-auto">
          <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700 mb-6">
              <h3 className="font-bold text-lg text-white">Property: <span className="text-sky-300">Survey No. {property.surveyNumber}</span></h3>
              <p className="text-sm text-slate-300">Owner: {property.ownerName}</p>
              <p className="text-lg text-sky-400 mt-2">Market Value: ₹{property.marketValue.toLocaleString('en-IN')}</p>
          </div>
        
          <form id="purchase-form" onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label htmlFor="buyerName" className="block text-sm font-medium text-slate-300">Buyer's Full Name</label>
              <input type="text" id="buyerName" value={currentUser || ''} required disabled className="mt-1 block w-full bg-slate-600 border border-slate-500 rounded-md shadow-sm py-2 px-3 text-slate-300 cursor-not-allowed" />
            </div>
            <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label htmlFor="buyerContact" className="block text-sm font-medium text-slate-300">Contact Info (Email/Phone)</label>
                    <input type="text" id="buyerContact" value={buyerContact} onChange={e => setBuyerContact(e.target.value)} required className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-sky-500 focus:border-sky-500" />
                </div>
                <div>
                  <label htmlFor="offerValue" className="block text-sm font-medium text-slate-300">Your Offer (₹)</label>
                  <input type="number" id="offerValue" value={offerValue} onChange={e => setOfferValue(e.target.value)} required className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-sky-500 focus:border-sky-500" />
                </div>
            </div>

            <div className="border-t border-slate-700 pt-4 mt-2">
                 <h3 className="text-md font-semibold text-slate-200 mb-2">Required Buyer Documents</h3>
                 <div className="space-y-3">
                    <FileInput label="Identity Proof (Aadhar, etc.)" id="identityProofFile" onChange={handleFileChange(setIdentityProofFile)} fileName={identityProofFile} />
                    <FileInput label="Address Proof (Utility Bill, etc.)" id="addressProofFile" onChange={handleFileChange(setAddressProofFile)} fileName={addressProofFile} />
                    <FileInput label="PAN Card" id="panCardFile" onChange={handleFileChange(setPanCardFile)} fileName={panCardFile} />
                 </div>
            </div>
          </form>
        </div>
        
        <div className="p-4 border-t border-slate-700 flex justify-end">
            <button
                type="submit"
                form="purchase-form"
                className="px-6 py-2 bg-sky-500 text-white font-semibold rounded-lg shadow-md hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-400 disabled:bg-slate-500 disabled:cursor-not-allowed"
                disabled={!isFormValid}
            >
                Submit Purchase Request
            </button>
        </div>
      </div>
    </div>
  );
};

export default PurchaseLandModal;
