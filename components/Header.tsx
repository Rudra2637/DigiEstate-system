import React from 'react';
import { EyeIcon, EyeSlashIcon, ListBulletIcon, LocateIcon, UserCircleIcon, ShieldCheckIcon } from './icons';
import Logo from './Logo';
import { useUser, SignOutButton } from '@clerk/clerk-react';

interface HeaderProps {
  onSellClick: () => void;
  isMapVisible: boolean;
  onToggleMapView: () => void;
  onToggleRecordList: () => void;
  onGetLocationClick: () => void;
  isLocating: boolean;
  onProfileClick: () => void;
  onDashboardClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onSellClick, isMapVisible, onToggleMapView, onToggleRecordList, onGetLocationClick, isLocating, onProfileClick, onDashboardClick }) => {
  const { user } = useUser();
  const currentUserRole = user?.publicMetadata.role as 'user' | 'admin' | null;

  return (
    <header className="absolute top-0 left-0 right-0 z-20 bg-[#1B3C53]/60 backdrop-blur-lg border-b border-[#6E8CFB]/20 shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Logo className="h-12 w-auto" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-300 hidden sm:block">Welcome, {user?.username}</span>
            <button
              onClick={onProfileClick}
              className="p-2 text-slate-300 hover:text-white bg-transparent hover:bg-[#234C6A]/70 rounded-full transition-all duration-200"
              title="My Profile"
              aria-label="View your profile and properties"
            >
              <UserCircleIcon className="h-6 w-6" />
            </button>
            {(currentUserRole === 'admin' || currentUserRole === 'user') && (
              <button
                onClick={onDashboardClick}
                className="p-2 text-amber-400 hover:text-white bg-transparent hover:bg-[#234C6A]/70 rounded-full transition-all duration-200"
                title="Developer Dashboard"
                aria-label="View developer dashboard"
              >
                <ShieldCheckIcon className="h-6 w-6" />
              </button>
            )}
            <SignOutButton>
              <button
                className="px-4 py-2 text-sm text-slate-300 hover:text-white bg-[#234C6A]/70 hover:bg-[#34587a] font-semibold rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-[#6E8CFB] focus:ring-opacity-75 transition-all duration-200"
              >
                Logout
              </button>
            </SignOutButton>
            <div className="h-6 w-px bg-slate-600/50 mx-2"></div>
            <button
              onClick={onGetLocationClick}
              disabled={isLocating}
              className="p-2 text-slate-300 hover:text-white bg-transparent hover:bg-[#234C6A]/70 rounded-full transition-all duration-200 disabled:opacity-50 disabled:cursor-wait"
              title="Center on my location"
              aria-label="Center map on my current location"
            >
              <LocateIcon className={`h-6 w-6 ${isLocating ? 'animate-pulse' : ''}`} />
            </button>
            <button
              onClick={onToggleRecordList}
              className="p-2 text-slate-300 hover:text-white bg-transparent hover:bg-[#234C6A]/70 rounded-full transition-all duration-200"
              title="View All Records"
              aria-label="View all land records"
            >
              <ListBulletIcon className="h-6 w-6" />
            </button>
            <button
              onClick={onToggleMapView}
              className="p-2 text-slate-300 hover:text-white bg-transparent hover:bg-[#234C6A]/70 rounded-full transition-all duration-200"
              title={isMapVisible ? "Hide Map" : "Show Map"}
              aria-label="Toggle map visibility"
            >
              {isMapVisible ? <EyeSlashIcon className="h-6 w-6" /> : <EyeIcon className="h-6 w-6" />}
            </button>
            <button
              onClick={onSellClick}
              className="px-5 py-2 bg-gradient-to-br from-[#636CCB] to-[#4c54a1] text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:from-[#737cdb] hover:to-[#5c64b1] focus:outline-none focus:ring-2 focus:ring-[#6E8CFB] focus:ring-opacity-75 transition-all duration-200 transform hover:scale-105"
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