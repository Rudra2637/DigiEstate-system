import React from 'react';
import { Property } from '../types';
import { UserCircleIcon, MapPinIcon, ClockIcon, CheckCircleIcon, XCircleIcon } from './icons';

interface ProfilePageProps {
  currentUser: string;
  properties: Property[];
  onMarkForSale: (propertyId: string) => void;
  onBackToMap: () => void;
}

const VerificationStatusBadge = ({ status, reason }: { status: Property['verificationStatus'], reason?: string }) => {
    const statusConfig = {
        pending: {
            Icon: ClockIcon,
            text: 'Pending',
            className: 'bg-amber-500/20 text-amber-300'
        },
        verified: {
            Icon: CheckCircleIcon,
            text: 'Verified',
            className: 'bg-teal-500/20 text-teal-300'
        },
        rejected: {
            Icon: XCircleIcon,
            text: 'Rejected',
            className: 'bg-red-500/20 text-red-300'
        }
    };
    const config = statusConfig[status];

    return (
        <div className="mt-4">
            <div className={`inline-flex items-center gap-2 text-xs font-bold px-3 py-1 rounded-full ${config.className}`}>
                <config.Icon className="h-4 w-4" />
                <span>{config.text}</span>
            </div>
            {status === 'rejected' && reason && (
                <p className="text-xs text-red-300 mt-2 max-w-xs">
                    <span className="font-semibold">Reason:</span> {reason}
                </p>
            )}
        </div>
    );
};

const ProfilePage: React.FC<ProfilePageProps> = ({ currentUser, properties, onMarkForSale, onBackToMap }) => {
  return (
    <div className="absolute inset-0 pt-16 bg-[#1B3C53] text-white z-20 overflow-y-auto animate-fadeInUp">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-white">My Profile & Assets</h1>
          <button 
            onClick={onBackToMap} 
            className="px-4 py-2 bg-[#636CCB] text-white font-semibold rounded-lg shadow-md hover:bg-[#525AC2] focus:outline-none focus:ring-2 focus:ring-[#6E8CFB] focus:ring-opacity-75 transition-colors duration-200"
        >
            Back to Map
          </button>
        </div>

        <div className="bg-[#234C6A]/50 p-6 rounded-lg mb-8 border border-[#4A6E8A] flex items-center gap-4">
            <UserCircleIcon className="h-16 w-16 text-[#6E8CFB]" />
            <div>
                <h2 className="text-2xl font-semibold">{currentUser}</h2>
                <p className="text-slate-400">Land Owner</p>
            </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4 text-[#6E8CFB]">My Registered Properties</h2>
          {properties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map(prop => (
                <div key={prop.id} className="bg-[#234C6A] rounded-lg shadow-lg border border-[#4A6E8A] flex flex-col justify-between transition-all hover:border-[#636CCB] hover:shadow-2xl transform hover:-translate-y-1">
                    <div className="p-5">
                        <div className="flex justify-between items-start">
                             <p className="font-bold text-lg text-white">
                                Survey No: <span className="text-[#82a2ff]">{prop.surveyNumber}</span>
                            </p>
                            <span className={`text-xs font-bold px-3 py-1 rounded-full ${prop.isForSale ? 'bg-teal-500/20 text-teal-300' : 'bg-slate-700 text-slate-300'}`}>
                                {prop.isForSale ? 'For Sale' : 'Private'}
                            </span>
                        </div>
                        <p className="text-2xl font-semibold text-white mt-2">
                            ₹{prop.marketValue.toLocaleString('en-IN')}
                        </p>
                        <p className="text-sm text-slate-400 mt-2 h-14 overflow-hidden text-ellipsis">
                            {prop.description}
                        </p>
                        <VerificationStatusBadge status={prop.verificationStatus} reason={prop.rejectionReason} />
                    </div>
                  <div className="bg-[#1B3C53]/50 px-5 py-3 border-t border-[#4A6E8A]">
                    <button 
                        onClick={() => onMarkForSale(prop.id)}
                        disabled={prop.verificationStatus !== 'verified'}
                        title={prop.verificationStatus !== 'verified' ? 'Property must be verified before it can be listed for sale.' : ''}
                        className={`w-full px-4 py-2 font-semibold rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-opacity-75 transition-all duration-200
                        ${prop.isForSale 
                            ? 'bg-amber-600 hover:bg-amber-700 text-white focus:ring-amber-500' 
                            : 'bg-teal-600 hover:bg-teal-700 text-white focus:ring-teal-500'}
                        disabled:bg-slate-600 disabled:cursor-not-allowed disabled:text-slate-400`}
                    >
                      {prop.isForSale ? 'Remove from Sale' : 'Mark for Sale'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-8 bg-[#234C6A]/50 rounded-lg border-2 border-dashed border-[#4A6E8A]">
                <MapPinIcon className="mx-auto h-12 w-12 text-[#4A6E8A]" />
                <p className="mt-4 text-xl font-semibold text-white">You haven't registered any properties yet.</p>
                <p className="text-slate-400 mt-2">It's easy to get started! Go back to the map and click "Register Your Land" to add your first property.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;