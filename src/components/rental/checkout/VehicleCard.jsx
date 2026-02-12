import React from 'react';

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

const VehicleCard = ({ bookingData }) => {
  return (
    <div className="rounded-2xl border-2 shadow-lg overflow-hidden" 
         style={{ backgroundColor: colors.white, borderColor: colors.border }}>
      {/* ✅ Header - RED GRADIENT */}
      <div className="px-6 py-4" 
           style={{ background: `linear-gradient(to right, ${colors.light}, ${colors.cardBg})` }}>
        <h2 className="text-xl font-bold flex items-center gap-2" style={{ color: colors.primary }}>
          🏍️ Vehicle Details
        </h2>
      </div>

      <div className="p-6">
        <div className="flex flex-col sm:flex-row gap-6">
          {/* ✅ Vehicle Image */}
          <div className="flex-shrink-0">
            <div className="relative group">
              <img
                src={bookingData.bikeImage || 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="224" height="192"><rect fill="%23FEF2F2" width="224" height="192"/><text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="%23991B1B" font-size="14" font-family="Arial">No Image</text></svg>'}
                alt={bookingData.bikeName}
                className="w-full sm:w-56 h-40 sm:h-48 object-cover rounded-xl shadow-lg transition-transform duration-300 group-hover:scale-105"
                style={{ borderWidth: '2px', borderColor: colors.border }}
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="224" height="192"><rect fill="%23FEF2F2" width="224" height="192"/><text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="%23991B1B" font-size="14" font-family="Arial">No Image</text></svg>';
                }}
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
            </div>
          </div>
          
          {/* ✅ Vehicle Info */}
          <div className="flex-1">
            <h3 className="text-2xl font-bold mb-3" style={{ color: colors.text }}>
              {bookingData.bikeName}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Vehicle Number */}
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" 
                     style={{ backgroundColor: `${colors.primary}15` }}>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"
                       style={{ color: colors.primary }}>
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold" style={{ color: colors.textLight }}>
                    Vehicle Number
                  </p>
                  <p className="text-sm font-bold" style={{ color: colors.text }}>
                    {bookingData.registrationNumber}
                  </p>
                </div>
              </div>
              
              {/* Location */}
              <div className="flex items-start gap-2">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" 
                     style={{ backgroundColor: `${colors.danger}15` }}>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"
                       style={{ color: colors.danger }}>
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold" style={{ color: colors.textLight }}>
                    Location
                  </p>
                  <p className="text-sm font-bold" style={{ color: colors.text }}>
                    {bookingData.storeName}
                  </p>
                </div>
              </div>
            </div>
            
            {/* ✅ Selected Package - RED THEME */}
            {bookingData.hasPackageSelected && bookingData.packageName && (
              <div className="mt-4 p-3 rounded-lg border-2" 
                   style={{ 
                     backgroundColor: `${colors.primary}10`, 
                     borderColor: colors.border 
                   }}>
                <p className="text-xs font-semibold flex items-center gap-1 mb-1" 
                   style={{ color: colors.textLight }}>
                  ✨ Selected Package
                </p>
                <p className="text-lg font-bold" style={{ color: colors.primary }}>
                  {bookingData.packageName}
                </p>
              </div>
            )}

            {/* ✅ Vehicle Status Badge */}
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full" 
                 style={{ backgroundColor: `${colors.success}20`, borderWidth: '1px', borderColor: colors.success }}>
              <div className="w-2 h-2 rounded-full animate-pulse" 
                   style={{ backgroundColor: colors.danger }}></div>
              <span className="text-xs font-bold" style={{ color: colors.danger }}>
                Available for Booking
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default VehicleCard;
