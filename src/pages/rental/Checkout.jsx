import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../utils/constants';
import {
  AlertNotification,
  useCheckoutData,
  useCoupon,
  usePayment
} from '../../components/rental/checkout';
import VehicleCard from '../../components/rental/checkout/VehicleCard';
import TripDetailsCard from '../../components/rental/checkout/TripDetailsCard';
import PriceSummary from '../../components/rental/checkout/PriceSummary';
// import CouponSection from '../../components/rental/checkout/CouponSection';
import PaymentMethodSelector from '../../components/rental/checkout/PaymentMethodSelector';
import ImportantNotes from '../../components/rental/checkout/ImportantNotes';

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

export default function RentalCheckout() {
  const navigate = useNavigate();

  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState('success');
  const [errorDetails, setErrorDetails] = useState(null);

  const showNotification = (message, type = 'success', details = null) => {
    setAlertMessage(message);
    setAlertType(type);
    setErrorDetails(details);
    setShowAlert(true);
    setTimeout(() => {
      setShowAlert(false);
      setErrorDetails(null);
    }, details ? 6000 : 4000);
  };

  const {
    bookingData,
    durationInfo,
    isValidBooking,
    estimatedPrice,
    priceLoading,
    totals,
    couponDiscount,
    setCouponDiscount,
    authCheckComplete
  } = useCheckoutData();

  const {
    couponCode,
    setCouponCode,
    appliedCoupon,
    applyCouponCode,
    removeCoupon,
    isLoading: couponLoading
  } = useCoupon(totals, bookingData, setCouponDiscount, showNotification);

  const {
    paymentMethod,
    setPaymentMethod,
    termsAccepted,
    setTermsAccepted,
    isLoading: paymentLoading,
    onSubmit
  } = usePayment(
    bookingData,
    durationInfo,
    totals,
    isValidBooking,
    estimatedPrice,
    showNotification
  );

  if (!authCheckComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: colors.light }}>
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 rounded-full animate-spin" 
               style={{ borderColor: colors.border, borderTopColor: colors.primary }}></div>
          <p className="font-medium" style={{ color: colors.textLight }}>Loading...</p>
        </div>
      </div>
    );
  }

  if (!isValidBooking) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: colors.light }}>
        <div className="text-center max-w-md mx-auto p-8">
          <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"
               style={{ color: colors.danger }}>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <h2 className="text-2xl font-semibold mb-2" style={{ color: colors.text }}>
            Invalid Checkout
          </h2>
          <p className="mb-6" style={{ color: colors.textLight }}>
            Booking information is missing or invalid
          </p>
          <button
            onClick={() => navigate(ROUTES.RENTAL)}
            className="px-6 py-3 rounded-lg text-white font-semibold transition-all hover:shadow-xl"
            style={{ background: `linear-gradient(135deg, ${colors.gradient1} 0%, ${colors.gradient2} 100%)` }}
          >
            Return to Rental Search
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" 
         style={{ background: `linear-gradient(135deg, ${colors.light} 0%, ${colors.cardBg} 50%, ${colors.light} 100%)` }}>
      <AlertNotification
        show={showAlert}
        message={alertMessage}
        type={alertType}
        errorDetails={errorDetails}
        onClose={() => {
          setShowAlert(false);
          setErrorDetails(null);
        }}
      />

      {/* ✅ Header - RED GRADIENT */}
      <div className="shadow-lg border-b top-0 z-10 backdrop-blur-sm" 
           style={{ 
             background: `linear-gradient(135deg, ${colors.gradient1} 0%, ${colors.gradient2} 50%, ${colors.danger} 100%)`,
             borderBottomColor: colors.border
           }}>
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(-1)}
                className="p-2 rounded-xl transition-all hover:scale-110"
                style={{ 
                  color: colors.white,
                  backgroundColor: 'rgba(255, 255, 255, 0.1)'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div>
                <h1 className="text-2xl font-bold text-white">
                  🔒 Secure Checkout
                </h1>
                <p className="text-sm text-white/90">Review and confirm your booking</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <form onSubmit={(e) => onSubmit(e, appliedCoupon)}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* LEFT COLUMN - Booking Details (2/3 width) */}
            <div className="lg:col-span-2 space-y-6">
              <VehicleCard bookingData={bookingData} />
              <TripDetailsCard bookingData={bookingData} durationInfo={durationInfo} />
              <ImportantNotes />
            </div>

            {/* RIGHT COLUMN - Payment & Summary (1/3 width) */}
            <div className="lg:col-span-1 space-y-6">
              {/* Price Summary */}
              <PriceSummary
                totals={totals}
                priceLoading={priceLoading}
                estimatedPrice={estimatedPrice}
              />

              {/* Coupon */}
              {/* <CouponSection
                couponCode={couponCode}
                setCouponCode={setCouponCode}
                appliedCoupon={appliedCoupon}
                onApply={applyCouponCode}
                onRemove={removeCoupon}
                isLoading={couponLoading}cls
              /> */}

              {/* Payment Method */}
              <PaymentMethodSelector
                paymentMethod={paymentMethod}
                setPaymentMethod={setPaymentMethod}
              />

              {/* ✅ Terms - RED THEME */}
              <div className="rounded-2xl border-2 shadow-lg p-5" 
                   style={{ backgroundColor: colors.white, borderColor: colors.border }}>
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={termsAccepted}
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                    className="w-5 h-5 mt-0.5 border-2 rounded focus:ring-2 cursor-pointer"
                    style={{ 
                      accentColor: colors.primary,
                      borderColor: colors.border
                    }}
                  />
                  <span className="text-sm select-none leading-relaxed" style={{ color: colors.text }}>
                    I agree to the{' '}
                    <a href="/terms" 
                       className="font-semibold underline hover:opacity-80" 
                       style={{ color: colors.primary }}
                       target="_blank" 
                       rel="noopener noreferrer">
                      Terms
                    </a>
                    {' '}and{' '}
                    <a href="/privacy" 
                       className="font-semibold underline hover:opacity-80" 
                       style={{ color: colors.primary }}
                       target="_blank" 
                       rel="noopener noreferrer">
                      Privacy Policy
                    </a>
                  </span>
                </label>
              </div>

              {/* ✅ Submit Button - RED GRADIENT */}
              <button
                type="submit"
                disabled={paymentLoading || !paymentMethod || !termsAccepted}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all shadow-xl ${
                  paymentLoading || !paymentMethod || !termsAccepted
                    ? 'cursor-not-allowed opacity-50'
                    : 'hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98]'
                }`}
                style={
                  paymentLoading || !paymentMethod || !termsAccepted
                    ? { backgroundColor: '#E5E7EB', color: '#9CA3AF' }
                    : { 
                        background: `linear-gradient(135deg, ${colors.gradient1} 0%, ${colors.gradient2} 50%, ${colors.danger} 100%)`,
                        color: colors.white
                      }
                }
              >
                {paymentLoading ? (
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Processing...</span>
                  </div>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    🔒 Confirm & Pay ₹{totals.total.toLocaleString()}
                  </span>
                )}
              </button>

              {/* ✅ Security Badge - RED THEME */}
              <div className="rounded-xl p-4 border-2 text-center" 
                   style={{ backgroundColor: `${colors.primary}10`, borderColor: colors.border }}>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"
                       style={{ color: colors.primary }}>
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                  <span className="font-bold text-sm" style={{ color: colors.primary }}>
                    Secure Payment
                  </span>
                </div>
                <p className="text-xs" style={{ color: colors.textLight }}>
                  Your payment information is encrypted and secure
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
