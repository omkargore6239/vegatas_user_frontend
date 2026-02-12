import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../../context/AuthContext';
import { bookingService } from '../../../../services/bookingService';
import { getBookingErrorDetails, getErrorMessage } from '../../../../utils/errorHandler';
import { prepareBookingRequest } from '../utils/checkoutHelpers';

export const usePayment = (
  bookingData,
  durationInfo,
  totals,
  isValidBooking,
  estimatedPrice,
  showNotification
) => {
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const { user } = useAuth();

  // Check user documents
  const checkUserDocuments = async () => {
    try {
      const userId = user?.data?.id || user?.id || user?.userId;
      if (!userId) {
        console.warn('⚠️ No user ID found for document check');
        return false;
      }

      console.log('📄 Checking documents for user:', userId);

      const token =
        localStorage.getItem('token') ||
        localStorage.getItem('auth_token') ||
        localStorage.getItem('authToken');

      const response = await fetch(
        `${import.meta.env.VITE_BASE_URL}/api/documents/userdocuments/${userId}`,
        {
          method: 'GET',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (!response.ok) {
        if (response.status === 404) {
          console.log('📄 No documents found for user');
          return false;
        }
        throw new Error(`HTTP ${response.status}`);
      }

      const docs = await response.json();

      console.log('📄 Document object:', docs);

      const hasAadhaarFront = !!docs?.adhaarFrontImageUrl;
      const hasAadhaarBack = !!docs?.adhaarBackImageUrl;
      const hasLicense = !!docs?.drivingLicenseImageUrl;

      const hasAllDocuments = hasAadhaarFront && hasAadhaarBack && hasLicense;

      const isFrontVerified = docs?.adhaarFrontStatus === 'VERIFIED';
      const isBackVerified = docs?.adhaarBackStatus === 'VERIFIED';
      const isLicenseVerified = docs?.licenseStatus === 'VERIFIED';

      const allVerified = isFrontVerified && isBackVerified && isLicenseVerified;

      console.log('📄 Document check details:');
      console.log('  - Aadhaar Front:', hasAadhaarFront ? '✅' : '❌', '| Status:', docs?.adhaarFrontStatus);
      console.log('  - Aadhaar Back:', hasAadhaarBack ? '✅' : '❌', '| Status:', docs?.adhaarBackStatus);
      console.log('  - License:', hasLicense ? '✅' : '❌', '| Status:', docs?.licenseStatus);
      console.log('  - All Verified:', allVerified ? '✅' : '❌');

      return hasAllDocuments && allVerified;
    } catch (error) {
      console.error('❌ Error checking documents:', error);
      return false;
    }
  };

  // Load Razorpay script
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  // Initialize Razorpay payment
  const initializeRazorpay = async (orderData, appliedCoupon) => {
    const scriptLoaded = await loadRazorpayScript();

    if (!scriptLoaded) {
      showNotification('Payment gateway failed to load', 'error');
      setIsLoading(false);
      return;
    }

    try {
      const razorpayOrder = JSON.parse(orderData.razorpayOrderDetails);

      console.log('💳 Razorpay Order Details:');
      console.log('  Order ID:', razorpayOrder.id);
      console.log('  Amount (paise):', razorpayOrder.amount);
      console.log('  Amount (display): ₹' + (razorpayOrder.amount / 100).toFixed(2));

      // ✅ FRONTEND VERIFICATION: must match backend finalAmount
      // Backend uses entity.getFinalAmount() which we send from frontend as totals.total
    //   const expectedAmountInPaise = Math.round((totals.total || 0) * 100);

    //   if (Math.abs(razorpayOrder.amount - expectedAmountInPaise) > 1) {
    //     console.error('❌ Amount mismatch!');
    //     console.error('  Razorpay amount (paise):', razorpayOrder.amount);
    //     console.error('  Expected amount (paise):', expectedAmountInPaise);
    //     throw new Error('Amount verification failed');
    //   } 

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: 'Vego Rentals',
        description: `Bike Rental - ${bookingData.bikeName}`,
        order_id: razorpayOrder.id,

        handler: async function (response) {
          try {
            console.log('💳 Payment successful!');
            showNotification('Payment successful! Verifying...', 'success');

            await bookingService.verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            });

            console.log('✅ Payment verified successfully!');
            showNotification('Booking confirmed! Checking documents...', 'success');

            const hasDocuments = await checkUserDocuments();

            if (!hasDocuments) {
              showNotification('Please upload your documents to complete verification', 'warning');
              setTimeout(() => {
                navigate('/document-verification', {
                  state: {
                    fromBooking: true,
                    bookingId: orderData.id,
                    message: 'Please upload your documents to complete the booking process'
                  }
                });
              }, 1500);
            } else {
              showNotification('Booking confirmed! Redirecting...', 'success');
              setTimeout(() => {
                navigate('/rental/search/my-bookings', {
                  state: {
                    newBooking: orderData,
                    showSuccess: true,
                    paymentSuccess: true
                  },
                  replace: true
                });
              }, 1500);
            }
          } catch (error) {
            console.error('❌ Payment verification failed:', error);
            showNotification(
              error.message || 'Payment verification failed. Please contact support.',
              'error'
            );
            setIsLoading(false);
          }
        },

        prefill: {
          name: user?.name || '',
          email: user?.email || '',
          contact: user?.phoneNumber || ''
        },

        theme: {
          color: '#1A1E82'
        },

        modal: {
          ondismiss: () => {
            console.log('⚠️ Payment cancelled by user');
            showNotification('Payment cancelled', 'error');
            setIsLoading(false);
          }
        }
      };

      const razorpayInstance = new window.Razorpay(options);
      razorpayInstance.open();
    } catch (error) {
      console.error('❌ Payment initialization failed:', error);
      showNotification(error.message || 'Payment initialization failed', 'error');
      setIsLoading(false);
    }
  };

  // Handle form submission
  const onSubmit = async (e, appliedCoupon) => {
    e.preventDefault();

    if (!paymentMethod) {
      showNotification('Please select a payment method', 'error');
      return;
    }

    if (!termsAccepted) {
      showNotification('Please accept terms and conditions', 'error');
      return;
    }

    if (!isValidBooking) {
      showNotification('Invalid booking data', 'error');
      return;
    }

    if (!estimatedPrice || totals.total <= 0) {
      showNotification('Please wait for price calculation', 'error');
      return;
    }

    if (!totals.subtotal || !totals.deposit || !totals.total) {
      showNotification('Price calculation incomplete. Please refresh.', 'error');
      return;
    }

    setIsLoading(true);

    try {
      console.log('📝 Creating booking...');
      const bookingRequest = prepareBookingRequest(
        bookingData,
        totals,
        durationInfo,
        paymentMethod,
        appliedCoupon
      );

      if (!bookingRequest.charges || !bookingRequest.finalAmount) {
        throw new Error('Invalid booking request: missing required amounts');
      }

      console.log('📤 Sending booking request:', bookingRequest);
      const bookingResponse = await bookingService.createBooking(bookingRequest);
      console.log('✅ Booking created:', bookingResponse);

      if (paymentMethod === 'online' && bookingResponse.razorpayOrderDetails) {
        console.log('💳 Initiating online payment...');
        await initializeRazorpay(bookingResponse, appliedCoupon);
      } else {
        console.log('💵 Cash on delivery booking confirmed');
        showNotification('Booking confirmed! Checking documents...', 'success');

        const hasDocuments = await checkUserDocuments();

        if (!hasDocuments) {
          setTimeout(() => {
            navigate('/document-verification', {
              state: {
                fromBooking: true,
                bookingId: bookingResponse.id,
                message: 'Please upload your documents to complete the booking process'
              }
            });
          }, 1500);
        } else {
          setTimeout(() => {
            navigate('/rental/search/my-bookings', {
              state: {
                newBooking: bookingResponse,
                showSuccess: true
              },
              replace: true
            });
          }, 1500);
        }
      }
    } catch (error) {
      console.error('❌ Booking submission failed:', error);

      const errorInfo = getBookingErrorDetails(error);

      if (errorInfo.suggestions && errorInfo.suggestions.length > 0) {
        showNotification(
          errorInfo.message,
          'error',
          {
            suggestions: errorInfo.suggestions
          }
        );
      } else {
        showNotification(
          getErrorMessage(error) || 'Booking failed. Please try again.',
          'error'
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  return {
    paymentMethod,
    setPaymentMethod,
    termsAccepted,
    setTermsAccepted,
    isLoading,
    onSubmit
  };
};
