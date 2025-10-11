import React, { useState, useCallback, useEffect } from 'react';
import { Property, LatLng } from '../types';
import MapComponent from './MapComponent';
import { CloseIcon, SparklesIcon } from './icons';
import { generateDescription } from '../services/geminiService';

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

interface SellLandModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProperty: (data: NewPropertySubmission) => void;
  currentUser: string;
}

// Helper component for file inputs
const FileInput = ({ label, id, onChange, fileName, required = false }: { label: string, id: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, fileName: string, required?: boolean }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-slate-300">{label}</label>
    <div className="mt-1 flex items-center">
      <label className="w-full flex items-center justify-between px-3 py-2 bg-[#1B3C53] border border-[#4A6E8A] rounded-md shadow-sm cursor-pointer hover:bg-[#234C6A] transition-colors">
        <span className={`truncate text-sm ${fileName ? 'text-white' : 'text-slate-400'}`}>
          {fileName || `Choose a file...`}
        </span>
        <span className="text-xs font-semibold text-slate-300 bg-[#234C6A] px-2 py-1 rounded">Browse</span>
        <input id={id} name={id} type="file" className="sr-only" onChange={onChange} required={required} />
      </label>
    </div>
  </div>
);


const SellLandModal: React.FC<SellLandModalProps> = ({ isOpen, onClose, onAddProperty, currentUser }) => {
  const [ownerContact, setOwnerContact] = useState('');
  const [marketValue, setMarketValue] = useState('');
  const [surveyNumber, setSurveyNumber] = useState('');
  const [keywords, setKeywords] = useState('');
  const [description, setDescription] = useState('');
  const [area, setArea] = useState<LatLng[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isForSale, setIsForSale] = useState(false);

  // State for file names
  const [saleDeedFile, setSaleDeedFile] = useState('');
  const [taxReceiptFile, setTaxReceiptFile] = useState('');
  const [encumbranceCertificateFile, setEncumbranceCertificateFile] = useState('');
  
  // State for location search
  const [locationSearch, setLocationSearch] = useState('');
  const [isSearchingLocation, setIsSearchingLocation] = useState(false);
  const [mapCenter, setMapCenter] = useState<LatLng | undefined>(undefined);


  const handleFileChange = (setter: React.Dispatch<React.SetStateAction<string>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setter(e.target.files[0].name);
    } else {
      setter('');
    }
  };

  const resetForm = useCallback(() => {
    setOwnerContact('');
    setMarketValue('');
    setSurveyNumber('');
    setKeywords('');
    setDescription('');
    setArea([]);
    setSaleDeedFile('');
    setTaxReceiptFile('');
    setEncumbranceCertificateFile('');
    setLocationSearch('');
    setIsSearchingLocation(false);
    setMapCenter(undefined);
    setIsForSale(false);
  }, []);

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleMapClick = (point: LatLng) => {
    setArea(prevArea => [...prevArea, point]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (area.length < 3) {
      alert("Please define a valid property boundary on the map (at least 3 points).");
      return;
    }
    if (!saleDeedFile || !taxReceiptFile || !encumbranceCertificateFile) {
      alert("Please upload all required documents.");
      return;
    }
    onAddProperty({
      ownerContact,
      marketValue: parseFloat(marketValue) || 0,
      surveyNumber,
      description,
      area,
      saleDeedFile,
      taxReceiptFile,
      encumbranceCertificateFile,
      isForSale,
    });
    handleClose();
  };
  
  const handleGenerateDescription = async () => {
      if(!keywords || !marketValue || !surveyNumber) {
          alert("Please provide Survey Number, Market Value, and Property Highlights to generate a description.");
          return;
      }
      setIsGenerating(true);
      const generatedText = await generateDescription(keywords, marketValue, surveyNumber);
      setDescription(generatedText);
      setIsGenerating(false);
  }

  const handleLocationSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!locationSearch.trim()) return;

    setIsSearchingLocation(true);
    try {
      // Using OpenStreetMap's Nominatim API - it's free but has usage policies.
      // For a production app, consider a dedicated geocoding service.
      const response = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(locationSearch)}&format=json&limit=1&countrycodes=in`);
      if (!response.ok) throw new Error('Network response was not ok');
      
      const data = await response.json();
      if (data && data.length > 0) {
        const { lat, lon } = data[0];
        setMapCenter({ lat: parseFloat(lat), lng: parseFloat(lon) });
      } else {
        alert(`Location "${locationSearch}" not found. Please try a different or more specific query.`);
      }
    } catch (error) {
      console.error("Error fetching location:", error);
      alert("An error occurred while searching for the location. Please check your connection and try again.");
    } finally {
      setIsSearchingLocation(false);
    }
  };


  if (!isOpen) return null;

  const isFormValid = currentUser && ownerContact && marketValue && surveyNumber && description && area.length >= 3 && saleDeedFile && taxReceiptFile && encumbranceCertificateFile;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#234C6A] rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col relative text-white border border-[#4A6E8A] animate-scaleIn">
        <div className="flex items-center justify-between p-4 border-b border-[#4A6E8A]">
          <h2 className="text-2xl font-bold text-[#6E8CFB]">Register Land Ownership</h2>
          <button onClick={handleClose} className="text-slate-400 hover:text-white">
            <CloseIcon />
          </button>
        </div>

        <div className="flex-grow p-4 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Side: Form */}
          <form id="land-registration-form" onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label htmlFor="ownerName" className="block text-sm font-medium text-slate-300">Owner's Full Name</label>
              <input type="text" id="ownerName" value={currentUser} required disabled className="mt-1 block w-full bg-[#2a3f52] border border-[#4A6E8A] rounded-md shadow-sm py-2 px-3 text-slate-300 cursor-not-allowed" />
            </div>
            <div>
              <label htmlFor="ownerContact" className="block text-sm font-medium text-slate-300">Contact Info (Email/Phone)</label>
              <input type="text" id="ownerContact" value={ownerContact} onChange={e => setOwnerContact(e.target.value)} required className="mt-1 block w-full bg-[#1B3C53] border border-[#4A6E8A] rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-[#636CCB] focus:border-[#636CCB]" />
            </div>
             <div className="flex items-center pt-2">
                <input
                    id="isForSale"
                    name="isForSale"
                    type="checkbox"
                    checked={isForSale}
                    onChange={e => setIsForSale(e.target.checked)}
                    className="h-4 w-4 rounded border-[#4A6E8A] bg-[#1B3C53] text-[#636CCB] focus:ring-[#636CCB]"
                />
                <label htmlFor="isForSale" className="ml-2 block text-sm text-slate-300">
                    List this property for sale immediately?
                </label>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="marketValue" className="block text-sm font-medium text-slate-300">Market Value (₹)</label>
                  <input type="number" id="marketValue" value={marketValue} onChange={e => setMarketValue(e.target.value)} required className="mt-1 block w-full bg-[#1B3C53] border border-[#4A6E8A] rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-[#636CCB] focus:border-[#636CCB]" />
                </div>
                <div>
                  <label htmlFor="surveyNumber" className="block text-sm font-medium text-slate-300">Survey/Plot Number</label>
                  <input type="text" id="surveyNumber" value={surveyNumber} onChange={e => setSurveyNumber(e.target.value)} required className="mt-1 block w-full bg-[#1B3C53] border border-[#4A6E8A] rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-[#636CCB] focus:border-[#636CCB]" />
                </div>
            </div>

            <FileInput label="Sale Deed" id="saleDeedFile" onChange={handleFileChange(setSaleDeedFile)} fileName={saleDeedFile} required />
            <FileInput label="Latest Tax Receipt" id="taxReceiptFile" onChange={handleFileChange(setTaxReceiptFile)} fileName={taxReceiptFile} required />
            <FileInput label="Encumbrance Certificate (EC)" id="encumbranceCertificateFile" onChange={handleFileChange(setEncumbranceCertificateFile)} fileName={encumbranceCertificateFile} required />
            
            <div>
                <label htmlFor="keywords" className="block text-sm font-medium text-slate-300">Property Highlights (e.g., irrigated, road-facing)</label>
                <input type="text" id="keywords" value={keywords} onChange={e => setKeywords(e.target.value)} className="mt-1 block w-full bg-[#1B3C53] border border-[#4A6E8A] rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-[#636CCB] focus:border-[#636CCB]" />
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-slate-300">Official Description</label>
              <div className="relative">
                <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} required rows={4} className="mt-1 block w-full bg-[#1B3C53] border border-[#4A6E8A] rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-[#636CCB] focus:border-[#636CCB]"></textarea>
                <button type="button" onClick={handleGenerateDescription} disabled={isGenerating || !process.env.API_KEY} className="absolute bottom-2 right-2 flex items-center gap-1 px-2 py-1 bg-[#636CCB] text-white text-xs font-semibold rounded hover:bg-[#525AC2] disabled:bg-slate-500 disabled:cursor-not-allowed transition-colors">
                    <SparklesIcon className="w-4 h-4" />
                    {isGenerating ? 'Generating...' : 'Generate with AI'}
                </button>
              </div>
            </div>
          </form>

          {/* Right Side: Map */}
          <div className="flex flex-col gap-4">
             <div>
                <h3 className="text-sm font-medium text-slate-300">Define Property Boundary on Map</h3>
                <p className="text-xs text-slate-400 mt-1">First, search for the property's general location, then click on the map to mark the corners.</p>
            </div>
            
            <form onSubmit={handleLocationSearch} className="flex gap-2">
                <input
                    type="text"
                    value={locationSearch}
                    onChange={(e) => setLocationSearch(e.target.value)}
                    placeholder="Search city, town, or address..."
                    className="flex-grow bg-[#1B3C53] border border-[#4A6E8A] rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-[#636CCB] focus:border-[#636CCB] text-sm"
                    aria-label="Search for a location"
                />
                <button
                    type="submit"
                    disabled={isSearchingLocation || !locationSearch.trim()}
                    className="px-4 py-2 bg-[#636CCB] text-white font-semibold rounded-lg shadow-md hover:bg-[#525AC2] focus:outline-none focus:ring-2 focus:ring-[#6E8CFB] disabled:bg-slate-500 disabled:cursor-not-allowed w-28 text-center"
                >
                    {isSearchingLocation ? 'Searching...' : 'Search'}
                </button>
            </form>
            <div className="flex-grow min-h-[300px] md:min-h-[350px]">
              <MapComponent
                properties={[]}
                onPropertySelect={() => {}}
                isDrawing={true}
                drawingPoints={area}
                onMapClick={handleMapClick}
                flyToCoords={mapCenter}
              />
            </div>
            <button
                type="button"
                onClick={() => setArea([])}
                className="w-full mt-2 px-4 py-2 bg-[#2a3f52] text-slate-300 font-semibold rounded-lg shadow-md hover:bg-[#34587a] focus:outline-none focus:ring-2 focus:ring-[#4A6E8A]"
            >
                Reset Drawing
            </button>
          </div>
        </div>
        
        <div className="p-4 border-t border-[#4A6E8A] flex justify-end">
            <button
                type="submit"
                form="land-registration-form"
                className="px-6 py-2 bg-gradient-to-br from-[#636CCB] to-[#4c54a1] text-white font-semibold rounded-lg shadow-md hover:from-[#737cdb] hover:to-[#5c64b1] focus:outline-none focus:ring-2 focus:ring-[#6E8CFB] disabled:bg-slate-600 disabled:text-slate-400 disabled:cursor-not-allowed"
                disabled={!isFormValid}
            >
                Submit for Verification
            </button>
        </div>
      </div>
    </div>
  );
};

export default SellLandModal;