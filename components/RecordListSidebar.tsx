
import React from 'react';
import { Property } from '../types';
import { CloseIcon, MapPinIcon } from './icons';

interface RecordListSidebarProps {
  properties: Property[];
  onPropertySelect: (property: Property) => void;
  isOpen: boolean;
  onClose: () => void;
}

const RecordListSidebar: React.FC<RecordListSidebarProps> = ({ properties, onPropertySelect, isOpen, onClose }) => {
  return (
    <div
      className={`absolute top-0 left-0 h-full w-full sm:w-96 bg-slate-900/80 backdrop-blur-sm z-40 transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
      aria-hidden={!isOpen}
      role="dialog"
      aria-modal="true"
      aria-labelledby="record-list-heading"
    >
      <div className="flex flex-col h-full text-white border-r border-slate-700">
        <header className="flex items-center justify-between p-4 border-b border-slate-700 flex-shrink-0">
          <h2 id="record-list-heading" className="text-xl font-bold text-sky-400">
            All Land Records
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            aria-label="Close record list"
          >
            <CloseIcon className="h-6 w-6" />
          </button>
        </header>

        <div className="flex-grow p-2 overflow-y-auto">
          {properties.length > 0 ? (
            <ul className="space-y-2">
              {properties.map((property) => (
                <li key={property.id}>
                  <button
                    onClick={() => onPropertySelect(property)}
                    className="w-full text-left p-3 bg-slate-800 rounded-lg hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all duration-200"
                  >
                    <p className="font-bold text-sky-400 truncate">
                      Survey No: {property.surveyNumber}
                    </p>
                    <p className="text-sm text-slate-300 truncate">{property.ownerName}</p>
                    <p className="text-xs text-slate-400 mt-1">
                      ₹{property.marketValue.toLocaleString('en-IN')}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-center p-8 text-slate-400">
                <MapPinIcon className="mx-auto h-12 w-12 text-slate-500" />
                <p className="mt-4">No land records found.</p>
                <p className="text-sm">Click "Register Your Land" to add a new record.</p>
            </div>
          )}
        </div>
        <footer className="p-4 border-t border-slate-700 flex-shrink-0">
          <p className="text-xs text-center text-slate-500">
            {properties.length} record(s) found.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default RecordListSidebar;
