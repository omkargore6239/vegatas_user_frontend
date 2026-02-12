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

const CouponSection = ({ 
  couponCode, 
  setCouponCode, 
  appliedCoupon, 
  onApply, 
  onRemove, 
  isLoading 
}) => {
  return (
    <div className="rounded-2xl border-2 shadow-lg overflow-hidden" 
         style={{ backgroundColor: colors.white, borderColor: colors.border }}>
      {/* ✅ Header - RED GRADIENT */}
      <div className="px-6 py-4" 
           style={{ background: `linear-gradient(to right, ${colors.light}, ${colors.cardBg})` }}>
        <h2 className="text-xl font-bold flex items-center gap-2" style={{ color: colors.primary }}>
          🎟️ Apply Coupon
        </h2>
      </div>

      <div className="p-6">
        {appliedCoupon ? (
          /* ✅ Applied Coupon - RED THEME */
          <div className="rounded-xl p-4 border-2" 
               style={{ 
                 backgroundColor: `${colors.success}20`, 
                 borderColor: colors.success 
               }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" 
                     style={{ backgroundColor: colors.danger }}>
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold" style={{ color: colors.text }}>
                    {appliedCoupon.code}
                  </p>
                  <p className="text-sm font-semibold" style={{ color: colors.danger }}>
                    You saved ₹{appliedCoupon.discount.toLocaleString()} 🎉
                  </p>
                </div>
              </div>
              <button
                onClick={onRemove}
                className="font-semibold text-sm px-3 py-1.5 rounded-lg transition-all hover:scale-105"
                style={{ 
                  color: colors.danger,
                  backgroundColor: `${colors.danger}10`
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = `${colors.danger}20`}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = `${colors.danger}10`}
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          /* ✅ Coupon Input - RED THEME */
          <div className="flex gap-3">
            <input
              type="text"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
              placeholder="Enter coupon code"
              className="flex-1 px-4 py-3 border-2 rounded-xl transition-all outline-none font-medium"
              style={{ 
                borderColor: colors.border,
                color: colors.text
              }}
              onFocus={(e) => {
                e.target.style.borderColor = colors.primary;
                e.target.style.boxShadow = `0 0 0 3px ${colors.primary}20`;
              }}
              onBlur={(e) => {
                e.target.style.borderColor = colors.border;
                e.target.style.boxShadow = 'none';
              }}
              disabled={isLoading}
            />
            <button
              onClick={onApply}
              disabled={isLoading || !couponCode.trim()}
              className={`px-6 py-3 rounded-xl font-bold transition-all ${
                isLoading || !couponCode.trim()
                  ? 'cursor-not-allowed opacity-50'
                  : 'shadow-lg hover:shadow-xl hover:scale-105 active:scale-95'
              }`}
              style={
                isLoading || !couponCode.trim()
                  ? { backgroundColor: '#E5E7EB', color: '#9CA3AF' }
                  : { 
                      background: `linear-gradient(135deg, ${colors.gradient1} 0%, ${colors.gradient2} 100%)`,
                      color: colors.white
                    }
              }
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                'Apply'
              )}
            </button>
          </div>
        )}

        {/* ✅ Coupon Hint - RED THEME */}
        {!appliedCoupon && (
          <div className="mt-4 p-3 rounded-lg border" 
               style={{ 
                 backgroundColor: `${colors.primary}05`, 
                 borderColor: colors.border 
               }}>
            <p className="text-xs font-medium flex items-center gap-2" 
               style={{ color: colors.textLight }}>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              Have a coupon? Enter it above to save more on your booking!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CouponSection;
