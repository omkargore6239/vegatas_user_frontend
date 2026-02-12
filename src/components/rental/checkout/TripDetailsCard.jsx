import React from 'react';
import { formatDateOnly, formatTimeOnly } from './utils/checkoutHelpers';

// ✅ RED & MAROON COLOR SCHEME - MATCHING RentalSearch
const colors = {
  primary: '#B91C1C',        // Deep red
  secondary: '#991B1B',      // Darker red
  accent: '#7F1D1D',         // Maroon/Dark red
  danger: '#DC2626',         // Bright red
  warning: '#EF4444',        // Light red
  success: '#F87171',        // Soft red
  dark: '#450A0A',           // Very dark maroon
  light: '#FEF2F2',          // Very light red background
  white: '#FFFFFF',
  border: '#FCA5A5',         // Soft red border
  text: '#450A0A',           // Dark maroon text
  textLight: '#991B1B',      // Medium red text
  gradient1: '#7F1D1D',      // Maroon
  gradient2: '#B91C1C',      // Deep red
  cardBg: '#FFF5F5'          // Subtle red card background
};

const TripDetailsCard = ({ bookingData, durationInfo }) => {
  return (
    <div className="rounded-2xl border-2 shadow-lg overflow-hidden" 
         style={{ backgroundColor: colors.white, borderColor: colors.border }}>
      {/* ✅ Header - RED GRADIENT */}
      <div className="px-6 py-4" 
           style={{ background: `linear-gradient(to right, ${colors.light}, ${colors.cardBg})` }}>
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold flex items-center gap-2" style={{ color: colors.primary }}>
            🗓️ Trip Details
          </h2>
          {durationInfo && (
            <span className="text-sm font-bold px-3 py-1 rounded-full" 
                  style={{ 
                    backgroundColor: `${colors.primary}15`, 
                    color: colors.primary 
                  }}>
              {durationInfo.displayDuration}
            </span>
          )}
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* ✅ Pickup Info - RED THEME */}
          <div className="rounded-xl p-4 border-2" 
               style={{ 
                 background: `linear-gradient(to bottom right, ${colors.light}, ${colors.cardBg})`,
                 borderColor: colors.success
               }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" 
                   style={{ backgroundColor: colors.danger }}>
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              </div>
              <h3 className="text-lg font-bold" style={{ color: colors.text }}>
                📍 Pickup
              </h3>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                     style={{ color: colors.primary }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-sm font-semibold" style={{ color: colors.text }}>
                  {formatDateOnly(bookingData.startDate)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                     style={{ color: colors.primary }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm font-semibold" style={{ color: colors.text }}>
                  {formatTimeOnly(bookingData.pickupTime)}
                </span>
              </div>
            </div>
          </div>

          {/* ✅ Dropoff Info - RED THEME */}
          <div className="rounded-xl p-4 border-2" 
               style={{ 
                 background: `linear-gradient(to bottom right, ${colors.light}, ${colors.cardBg})`,
                 borderColor: colors.warning
               }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" 
                   style={{ backgroundColor: colors.primary }}>
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </div>
              <h3 className="text-lg font-bold" style={{ color: colors.text }}>
                🏁 Drop-off
              </h3>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                     style={{ color: colors.primary }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-sm font-semibold" style={{ color: colors.text }}>
                  {formatDateOnly(bookingData.endDate)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                     style={{ color: colors.primary }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm font-semibold" style={{ color: colors.text }}>
                  {formatTimeOnly(bookingData.dropoffTime)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ✅ Pickup Mode - RED THEME */}
        <div className="mt-6 p-4 rounded-xl border-2" 
             style={{ 
               backgroundColor: `${colors.primary}10`, 
               borderColor: colors.border 
             }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center" 
                 style={{ backgroundColor: colors.primary }}>
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold" style={{ color: colors.textLight }}>
                Pickup Mode
              </p>
              <p className="text-sm font-bold flex items-center gap-1" style={{ color: colors.text }}>
                {bookingData.pickupMode === 'delivery' ? '🚚 Home Delivery' : '🏪 Self Pickup'}
              </p>
              {bookingData.pickupMode === 'delivery' && bookingData.deliveryAddress && (
                <p className="text-xs mt-1 font-medium" style={{ color: colors.textLight }}>
                  📍 {bookingData.deliveryAddress}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* ✅ Trip Info Note */}
        <div className="mt-4 p-3 rounded-lg border" 
             style={{ 
               backgroundColor: `${colors.primary}05`, 
               borderColor: colors.border 
             }}>
          <p className="text-xs font-medium flex items-start gap-2" 
             style={{ color: colors.textLight }}>
            <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <span>
              Please ensure you arrive on time for pickup. Late arrivals may result in adjusted booking duration.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default TripDetailsCard;
