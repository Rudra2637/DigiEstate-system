
import React from 'react';
import { EyeIcon, EyeSlashIcon, ListBulletIcon, LocateIcon, UserCircleIcon, ShieldCheckIcon } from './icons';
import Logo from './Logo';

interface HeaderProps {
  currentUser: string;
  currentUserRole: 'user' | 'admin' | null;
  onLogout: () => void;
  onSellClick: () => void;
  isMapVisible: boolean;
  onToggleMapView: () => void;
  onToggleRecordList: () => void;
  onGetLocationClick: () => void;
  isLocating: boolean;
  onProfileClick: () => void;
  onDashboardClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentUser, currentUserRole, onLogout, onSellClick, isMapVisible, onToggleMapView, onToggleRecordList, onGetLocationClick, isLocating, onProfileClick, onDashboardClick }) => {
  return (
    <header className="absolute top-0 left-0 right-0 z-20 bg-slate-900/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Logo className="h-12 w-auto" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-300 hidden sm:block">Welcome, {currentUser}</span>
             <button
              onClick={onProfileClick}
              className="p-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-full transition-colors duration-200"
              title="My Profile"
              aria-label="View your profile and properties"
            >
              <UserCircleIcon className="h-6 w-6" />
            </button>
            {currentUserRole === 'admin' && (
              <button
                onClick={onDashboardClick}
                className="p-2 text-amber-400 hover:text-white hover:bg-slate-700 rounded-full transition-colors duration-200"
                title="Developer Dashboard"
                aria-label="View developer dashboard"
              >
                <ShieldCheckIcon className="h-6 w-6" />
              </button>
            )}
            <button
              onClick={onLogout}
              className="px-3 py-2 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 font-semibold rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-opacity-75 transition-colors duration-200"
            >
              Logout
            </button>
            <div className="h-6 w-px bg-slate-600"></div>
            <button
              onClick={onGetLocationClick}
              disabled={isLocating}
              className="p-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-full transition-colors duration-200 disabled:opacity-50 disabled:cursor-wait"
              title="Center on my location"
              aria-label="Center map on my current location"
            >
              <LocateIcon className="h-6 w-6" />
            </button>
            <button
              onClick={onToggleRecordList}
              className="p-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-full transition-colors duration-200"
              title="View All Records"
              aria-label="View all land records"
            >
              <ListBulletIcon className="h-6 w-6" />
            </button>
            <button
              onClick={onToggleMapView}
              className="p-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-full transition-colors duration-200"
              title={isMapVisible ? "Hide Map" : "Show Map"}
              aria-label="Toggle map visibility"
            >
              {isMapVisible ? <EyeSlashIcon className="h-6 w-6" /> : <EyeIcon className="h-6 w-6" />}
            </button>
            <button
              onClick={onSellClick}
              className="px-4 py-2 bg-sky-500 text-white font-semibold rounded-lg shadow-md hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-opacity-75 transition-colors duration-200"
            >
              Register Your Land
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
