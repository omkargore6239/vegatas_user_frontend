import axios from 'axios';

// ✅ Use environment variable for base URL
const API_BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:8081';

class RazorpayService {
  /**
   * Verify Razorpay Payment - Must be done on backend for security
   * Matches backend signature verification endpoint
   */
  async verifyPayment(paymentData) {
    try {
      console.log('🔐 Verifying payment with backend...', {
        orderId: paymentData.razorpay_order_id,
        paymentId: paymentData.razorpay_payment_id
      });
      
      const token = localStorage.getItem('token') || 
                    localStorage.getItem('auth_token') || 
                    localStorage.getItem('authToken');

      if (!token) {
        throw new Error('Authentication token not found');
      }
      
      const response = await axios.post(
        `${API_BASE_URL}/api/booking-bikes/verify-payment`,
        {
          razorpay_order_id: paymentData.razorpay_order_id,
          razorpay_payment_id: paymentData.razorpay_payment_id,
          razorpay_signature: paymentData.razorpay_signature,
          bookingId: paymentData.bookingId
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      console.log('✅ Payment verification response:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Payment verification error:', error);
      throw error.response?.data || error;
    }
  }

  /**
   * Open Razorpay Checkout Modal
   */
  openCheckout(razorpayOrderDetails, bookingData, user) {
    return new Promise((resolve, reject) => {
      if (!window.Razorpay) {
        reject(new Error('Razorpay SDK not loaded. Please refresh the page.'));
        return;
      }

      // Parse Razorpay order details from backend
      let orderData;
      try {
        orderData = typeof razorpayOrderDetails === 'string' 
          ? JSON.parse(razorpayOrderDetails) 
          : razorpayOrderDetails;
      } catch (e) {
        console.error('Failed to parse Razorpay order:', e);
        console.error('Received data:', razorpayOrderDetails);
        reject(new Error('Invalid Razorpay order data'));
        return;
      }

      // ✅ CRITICAL: Validate amount is in paise (minimum 100 = ₹1)
      if (!orderData.amount || orderData.amount < 100) {
        console.error('❌ Invalid amount:', orderData.amount);
        reject(new Error('Invalid payment amount. Minimum ₹1 required.'));
        return;
      }

      console.log('💳 Opening Razorpay checkout with order:', orderData);
      console.log('💰 Payment Amount: ₹' + (orderData.amount / 100).toFixed(2) + ' (' + orderData.amount + ' paise)');

      // ✅ Get Razorpay key from environment variable (SECURITY BEST PRACTICE)
      const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID;
      
      if (!razorpayKey) {
        console.error('❌ Razorpay key not configured');
        reject(new Error('Payment gateway not configured'));
        return;
      }

      const options = {
        key: razorpayKey, // ✅ From environment variable
        amount: orderData.amount, // Must be in paise
        currency: orderData.currency || 'INR',
        order_id: orderData.id,
        name: 'VEGO Bike Rental',
        description: `Booking for ${bookingData.bikeName || 'Bike'}`,
        image: bookingData.bikeImage || '/logo192.png',
        
        prefill: {
          name: user?.name || '',
          email: user?.email || '',
          contact: user?.phone || user?.mobile || '',
        },
        
        notes: {
          bikeId: bookingData.bikeId,
          bikeName: bookingData.bikeName,
          bookingDate: new Date().toISOString(),
        },
        
        theme: {
          color: '#1E40AF',
        },

        handler: function (response) {
          console.log('💰 Payment successful:', response);
          
          // ✅ Validate response contains all required fields
          if (!response.razorpay_order_id || !response.razorpay_payment_id || !response.razorpay_signature) {
            reject(new Error('Incomplete payment response from Razorpay'));
            return;
          }
          
          resolve({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });
        },

        modal: {
          ondismiss: function () {
            console.log('❌ Payment modal dismissed by user');
            reject(new Error('Payment cancelled by user'));
          },
          escape: true,
          backdropclose: false,
        },
      };

      const razorpay = new window.Razorpay(options);
      
      razorpay.on('payment.failed', function (response) {
        console.error('❌ Payment failed:', response.error);
        reject({
          code: response.error.code,
          description: response.error.description,
          source: response.error.source,
          step: response.error.step,
          reason: response.error.reason,
          metadata: response.error.metadata
        });
      });

      razorpay.open();
    });
  }
}

export const razorpayService = new RazorpayService();
