import React from 'react';
import VehicleCard from './VehicleCard';
import TripDetailsCard from './TripDetailsCard';
import CouponSection from './CouponSection';
import PaymentMethodSelector from './PaymentMethodSelector';
import ImportantNotes from './ImportantNotes';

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

const BookingSummary = ({
  bookingData,
  durationInfo,
  couponCode,
  setCouponCode,
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
  couponLoading,
  paymentMethod,
  setPaymentMethod,
  termsAccepted,
  setTermsAccepted,
  onSubmit,
  isLoading
}) => {
  return (
    <div className="flex-1 w-full space-y-6">
      {/* Vehicle Card */}
      <VehicleCard bookingData={bookingData} />

      {/* Trip Details Card */}
      <TripDetailsCard bookingData={bookingData} durationInfo={durationInfo} />

      {/* Coupon Section */}
      <CouponSection
        couponCode={couponCode}
        setCouponCode={setCouponCode}
        appliedCoupon={appliedCoupon}
        onApply={onApplyCoupon}
        onRemove={onRemoveCoupon}
        isLoading={couponLoading}
      />

      {/* Payment Method */}
      <PaymentMethodSelector
        paymentMethod={paymentMethod}
        setPaymentMethod={setPaymentMethod}
      />

      {/* ✅ Terms and Conditions - RED THEME */}
      <div className="rounded-2xl border-2 shadow-lg overflow-hidden" 
           style={{ backgroundColor: colors.white, borderColor: colors.border }}>
        <div className="p-6">
          <label className="flex items-start gap-3 cursor-pointer group">
            <div className="flex-shrink-0 mt-1">
              <input
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="w-5 h-5 border-2 rounded focus:ring-2 cursor-pointer transition-all"
                style={{ 
                  accentColor: colors.primary,
                  borderColor: termsAccepted ? colors.primary : colors.border
                }}
              />
            </div>
            <span className="text-sm select-none leading-relaxed" style={{ color: colors.text }}>
              I agree to the{' '}
              <a href="/terms" 
                 className="font-semibold underline hover:opacity-80 transition-opacity" 
                 style={{ color: colors.primary }}
                 target="_blank" 
                 rel="noopener noreferrer">
                Terms and Conditions
              </a>
              {' '}and{' '}
              <a href="/privacy" 
                 className="font-semibold underline hover:opacity-80 transition-opacity" 
                 style={{ color: colors.primary }}
                 target="_blank" 
                 rel="noopener noreferrer">
                Privacy Policy
              </a>
            </span>
          </label>
        </div>
      </div>

      {/* Important Notes */}
      <ImportantNotes />

      {/* ✅ Submit Button - Mobile - RED GRADIENT */}
      <div className="xl:hidden">
        <button
          type="submit"
          disabled={isLoading || !paymentMethod || !termsAccepted}
          className={`w-full py-4 rounded-xl font-bold text-lg transition-all shadow-xl ${
            isLoading || !paymentMethod || !termsAccepted
              ? 'cursor-not-allowed opacity-50'
              : 'hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98]'
          }`}
          style={
            isLoading || !paymentMethod || !termsAccepted
              ? { backgroundColor: '#E5E7EB', color: '#9CA3AF' }
              : { 
                  background: `linear-gradient(135deg, ${colors.gradient1} 0%, ${colors.gradient2} 50%, ${colors.danger} 100%)`,
                  color: colors.white
                }
          }
        >
          {isLoading ? (
            <div className="flex items-center justify-center gap-3">
              <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Processing...</span>
            </div>
          ) : (
            <span className="flex items-center justify-center gap-2">
              🔒 Confirm Booking
            </span>
          )}
        </button>

        {/* ✅ Security Badge - RED THEME */}
        <div className="mt-4 rounded-xl p-3 border-2 text-center" 
             style={{ backgroundColor: `${colors.primary}10`, borderColor: colors.border }}>
          <div className="flex items-center justify-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"
                 style={{ color: colors.primary }}>
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            <span className="font-bold text-xs" style={{ color: colors.primary }}>
              Secure Payment
            </span>
          </div>
          <p className="text-xs mt-1" style={{ color: colors.textLight }}>
            Your payment is encrypted & secure
          </p>
        </div>
      </div>
    </div>
  );
};

export default BookingSummary;
