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

const PaymentMethodSelector = ({ paymentMethod, setPaymentMethod }) => {
  const paymentMethods = [
    {
      id: 'online',
      label: 'Pay Online',
      description: 'UPI, Cards, Net Banking',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      ),
      emoji: '💳',
      activeColor: colors.primary,
      activeBg: `${colors.primary}15`
    },
    {
      id: 'cash',
      label: 'Cash on Delivery',
      description: 'Pay at pickup',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      emoji: '💵',
      activeColor: colors.danger,
      activeBg: `${colors.danger}15`
    }
  ];

  return (
    <div className="rounded-2xl border-2 shadow-lg overflow-hidden" 
         style={{ backgroundColor: colors.white, borderColor: colors.border }}>
      {/* ✅ Header - RED GRADIENT */}
      <div className="px-6 py-4" 
           style={{ background: `linear-gradient(to right, ${colors.light}, ${colors.cardBg})` }}>
        <h2 className="text-xl font-bold flex items-center gap-2" style={{ color: colors.primary }}>
          💰 Payment Method
        </h2>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {paymentMethods.map((method) => {
            const isSelected = paymentMethod === method.id;
            
            return (
              <button
                key={method.id}
                type="button"
                onClick={() => setPaymentMethod(method.id)}
                className="p-4 rounded-xl border-2 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  borderColor: isSelected ? method.activeColor : colors.border,
                  backgroundColor: isSelected ? method.activeBg : colors.white,
                  boxShadow: isSelected ? `0 8px 20px ${method.activeColor}30` : 'none'
                }}
              >
                <div className="flex items-center gap-3">
                  {/* ✅ Radio Button */}
                  <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300" 
                       style={{ 
                         borderColor: isSelected ? method.activeColor : colors.border 
                       }}>
                    {isSelected && (
                      <div className="w-3 h-3 rounded-full transition-all duration-300" 
                           style={{ backgroundColor: method.activeColor }}></div>
                    )}
                  </div>

                  {/* ✅ Content */}
                  <div className="text-left flex-1">
                    <p className="font-bold flex items-center gap-2" 
                       style={{ color: isSelected ? method.activeColor : colors.text }}>
                      <span className="text-lg">{method.emoji}</span>
                      <span>{method.label}</span>
                    </p>
                    <p className="text-xs mt-1 font-medium" 
                       style={{ color: colors.textLight, opacity: 0.8 }}>
                      {method.description}
                    </p>
                  </div>

                  {/* ✅ Icon */}
                  <div style={{ color: isSelected ? method.activeColor : colors.border }}>
                    {method.icon}
                  </div>
                </div>

                {/* ✅ Selected Badge */}
                {isSelected && (
                  <div className="mt-3 pt-3 border-t flex items-center justify-center gap-2" 
                       style={{ borderColor: method.activeColor }}>
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"
                         style={{ color: method.activeColor }}>
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-xs font-bold" style={{ color: method.activeColor }}>
                      Selected
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* ✅ Payment Security Info */}
        <div className="mt-6 p-4 rounded-xl border-2" 
             style={{ 
               backgroundColor: `${colors.primary}10`, 
               borderColor: colors.border 
             }}>
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 flex-shrink-0 mt-0.5" 
                 fill="currentColor" 
                 viewBox="0 0 20 20"
                 style={{ color: colors.primary }}>
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            <div className="flex-1">
              <p className="text-sm font-bold mb-1" style={{ color: colors.primary }}>
                🔒 Secure Payment
              </p>
              <p className="text-xs font-medium leading-relaxed" style={{ color: colors.textLight }}>
                Your payment information is encrypted and processed securely. We never store your card details.
              </p>
            </div>
          </div>
        </div>

        {/* ✅ Accepted Methods */}
        {paymentMethod === 'online' && (
          <div className="mt-4 p-3 rounded-lg border" 
               style={{ 
                 backgroundColor: colors.light, 
                 borderColor: colors.border 
               }}>
            <p className="text-xs font-bold mb-2" style={{ color: colors.textLight }}>
              Accepted Payment Methods:
            </p>
            <div className="flex flex-wrap gap-2">
              {['UPI', 'Debit Card', 'Credit Card', 'Net Banking', 'Wallets'].map((method) => (
                <span 
                  key={method}
                  className="text-xs px-2 py-1 rounded-full font-semibold"
                  style={{ 
                    backgroundColor: `${colors.primary}15`, 
                    color: colors.primary 
                  }}
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ✅ Cash Payment Note */}
        {paymentMethod === 'cash' && (
          <div className="mt-4 p-3 rounded-lg border" 
               style={{ 
                 backgroundColor: `${colors.danger}10`, 
                 borderColor: colors.success 
               }}>
            <p className="text-xs font-bold flex items-center gap-2" 
               style={{ color: colors.danger }}>
              <span className="text-base">💡</span>
              <span>
                Please keep the exact amount ready for a smooth pickup experience.
              </span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentMethodSelector;
