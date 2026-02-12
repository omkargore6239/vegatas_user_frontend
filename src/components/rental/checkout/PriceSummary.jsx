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

const PriceSummary = ({ totals, priceLoading, estimatedPrice }) => {
  return (
    <div className="rounded-2xl border-2 shadow-lg overflow-hidden top-24" 
         style={{ backgroundColor: colors.white, borderColor: colors.border }}>
      {/* ✅ Header - RED GRADIENT */}
      <div className="px-6 py-4" 
           style={{ background: `linear-gradient(135deg, ${colors.gradient1} 0%, ${colors.gradient2} 50%, ${colors.danger} 100%)` }}>
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          💰 Price Summary
        </h2>
        <p className="text-xs text-white/90 mt-1">All amounts in INR</p>
      </div>
      
      <div className="p-6">
        {priceLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="w-8 h-8 border-4 rounded-full animate-spin" 
                 style={{ borderColor: colors.border, borderTopColor: colors.primary }}></div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* ✅ Rental Charges */}
            <div className="flex justify-between items-center pb-3 border-b" 
                 style={{ borderColor: colors.border }}>
              <span className="font-medium" style={{ color: colors.textLight }}>
                Rental Charges
              </span>
              <span className="font-semibold" style={{ color: colors.text }}>
                ₹{totals.subtotal.toLocaleString()}
              </span>
            </div>

            {/* ✅ Coupon Discount - RED THEME */}
            {totals.couponDiscount > 0 && (
              <>
                <div className="flex justify-between items-center pb-3 border-b" 
                     style={{ borderColor: colors.border }}>
                  <span className="font-semibold flex items-center gap-1" 
                        style={{ color: colors.danger }}>
                    🎉 Coupon Discount
                  </span>
                  <span className="font-bold" style={{ color: colors.danger }}>
                    -₹{totals.couponDiscount.toLocaleString()}
                  </span>
                </div>

                {/* Subtotal after discount */}
                <div className="flex justify-between items-center pb-3 border-b" 
                     style={{ borderColor: colors.border }}>
                  <span className="font-medium" style={{ color: colors.textLight }}>
                    Subtotal after discount
                  </span>
                  <span className="font-semibold" style={{ color: colors.text }}>
                    ₹{totals.discountedSubtotal.toLocaleString()}
                  </span>
                </div>
              </>
            )}

            {/* ✅ GST */}
            <div className="flex justify-between items-center pb-3 border-b" 
                 style={{ borderColor: colors.border }}>
              <div>
                <span className="font-medium" style={{ color: colors.textLight }}>
                  GST (5%)
                </span>
                <p className="text-xs mt-1" style={{ color: colors.textLight, opacity: 0.7 }}>
                  on ₹
                  {(totals.couponDiscount > 0
                    ? totals.discountedSubtotal
                    : totals.subtotal
                  ).toLocaleString()}
                </p>
              </div>
              <span className="font-semibold" style={{ color: colors.text }}>
                ₹{totals.gst.toLocaleString()}
              </span>
            </div>

            {/* ✅ Payable Amount */}
            <div className="flex justify-between items-center pb-3 border-b-2" 
                 style={{ borderColor: colors.border }}>
              <span className="font-semibold" style={{ color: colors.text }}>
                Payable Amount
              </span>
              <span className="font-bold text-lg" style={{ color: colors.primary }}>
                ₹{totals.payableAmount.toLocaleString()}
              </span>
            </div>

            {/* ✅ Security Deposit */}
            <div className="flex justify-between items-center pb-3 border-b-2" 
                 style={{ borderColor: colors.border }}>
              <div>
                <span className="font-semibold" style={{ color: colors.text }}>
                  Security Deposit
                </span>
                <p className="text-xs mt-1 flex items-center gap-1" 
                   style={{ color: colors.textLight, opacity: 0.7 }}>
                  ↩️ Refundable after trip
                </p>
              </div>
              <span className="font-bold text-lg" style={{ color: colors.primary }}>
                ₹{totals.deposit.toLocaleString()}
              </span>
            </div>

            {/* ✅ Total Amount - RED GRADIENT */}
            <div className="rounded-xl p-4 mt-4 border-2" 
                 style={{ 
                   background: `linear-gradient(to right, ${colors.light}, ${colors.cardBg})`,
                   borderColor: colors.primary
                 }}>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-bold mb-1 flex items-center gap-1" 
                     style={{ color: colors.primary }}>
                    💳 Total Amount
                  </p>
                  <p className="text-xs font-medium" style={{ color: colors.textLight }}>
                    Including deposit
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold" style={{ color: colors.primary }}>
                    ₹{totals.total.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            {/* ✅ Package Info - RED THEME */}
            {estimatedPrice?.isPackagePrice && (
              <div className="mt-4 p-3 rounded-lg border-2" 
                   style={{ 
                     backgroundColor: `${colors.primary}10`, 
                     borderColor: colors.border 
                   }}>
                <p className="text-xs font-bold flex items-center gap-1" 
                   style={{ color: colors.primary }}>
                  ✨ Package Rate Applied
                </p>
                <p className="text-sm font-semibold mt-1" style={{ color: colors.text }}>
                  {estimatedPrice.packageName}
                </p>
              </div>
            )}

            {/* ✅ Price Breakdown Note */}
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
                  The security deposit will be fully refunded after vehicle return, subject to no damages.
                </span>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PriceSummary;
