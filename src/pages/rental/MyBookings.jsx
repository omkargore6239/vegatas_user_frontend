// pages/MyBookings.jsx - FULLY RESPONSIVE FOR ALL DEVICES
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import bookingService from '../../services/bookingService';
import { ROUTES, STORAGE_KEYS } from '../../utils/constants';
import TripManagementModal from '../../components/rental/TripManagementModal';


const BASEURL = import.meta.env.VITEBASEURL || import.meta.env.VITE_BASE_URL || '';


// Modern Alert Component - RESPONSIVE
const ModernAlert = ({ show, onClose, type, title, message, autoClose = true }) => {
  useEffect(() => {
    if (show && autoClose) {
      const timer = setTimeout(() => onClose(), 4000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose, autoClose]);

  if (!show) return null;

  const getAlertStyles = () => {
    switch (type) {
      case 'success':
        return {
          bg: 'from-blue-500 to-indigo-600',
          icon: (
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          )
        };
      case 'error':
        return {
          bg: 'from-red-500 to-red-600',
          icon: (
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          )
        };
      default:
        return {
          bg: 'from-blue-500 to-indigo-600',
          icon: (
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )
        };
    }
  };

  const styles = getAlertStyles();

  return (
    <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50 animate-slide-bounce-in max-w-[90vw] sm:max-w-sm">
      <div className="relative">
        <div className={`absolute inset-0 bg-gradient-to-r ${styles.bg} rounded-xl sm:rounded-2xl blur-sm opacity-80`}></div>
        <div className="relative bg-white rounded-xl sm:rounded-2xl shadow-2xl border-2 border-white overflow-hidden">
          <div className={`h-1.5 sm:h-2 bg-gradient-to-r ${styles.bg}`}></div>
          <div className="p-3 sm:p-5">
            <div className="flex items-start gap-2 sm:gap-4">
              <div className={`p-2 sm:p-3 bg-gradient-to-br ${styles.bg} rounded-full shadow-lg animate-pulse-scale flex-shrink-0`}>
                {styles.icon}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm sm:text-lg font-bold text-gray-900 mb-0.5 sm:mb-1">{title}</h3>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{message}</p>
                {autoClose && (
                  <div className="mt-2 sm:mt-3 h-0.5 sm:h-1 bg-gray-200 rounded-full overflow-hidden">
                    <div className={`h-full bg-gradient-to-r ${styles.bg} rounded-full animate-shrink-width`}></div>
                  </div>
                )}
              </div>
              <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100 transition-colors flex-shrink-0">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Success Animation Modal - RESPONSIVE
const SuccessAnimation = ({ show, onClose, title, message }) => {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onClose(); // This will setShowSuccessAnimation(false)
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 backdrop-blur-md bg-opacity-50 flex items-center justify-center z-50 animate-fade-in p-4">
      <div className="relative bg-white rounded-2xl sm:rounded-3xl shadow-2xl max-w-md w-full mx-4 overflow-hidden animate-zoom-bounce-in">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-100"></div>
        
        <div className="relative p-6 sm:p-8 text-center">
          <div className="relative mb-4 sm:mb-6">
            <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-20"></div>
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto shadow-lg animate-bounce-scale">
              <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
          
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">{title}</h2>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4 sm:mb-6">{message}</p>
          
          <button onClick={onClose} className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl text-sm sm:text-base font-bold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg">
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

// Documents Modal - RESPONSIVE
// ✅ ENHANCED Documents Modal - RESPONSIVE with Additional Info
const DocumentsModal = ({ show, onClose, documents, loading }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 backdrop-blur-md bg-black/50 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="relative bg-white rounded-2xl sm:rounded-3xl shadow-2xl max-w-3xl w-full overflow-hidden animate-zoom-bounce-in max-h-[90vh] flex flex-col">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-100 opacity-50"></div>

        {/* Header */}
        <div className="relative px-4 sm:px-8 py-4 sm:py-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg sm:text-2xl font-bold text-gray-900">
                  Bike Documents
                </h2>
                {documents?.registrationNumber && (
                  <p className="text-xs sm:text-sm text-gray-600">
                    {documents.registrationNumber}
                  </p>
                )}
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="relative p-4 sm:p-8 overflow-y-auto flex-1">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-8 sm:py-12">
              <div className="w-10 h-10 sm:w-12 sm:h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-3 sm:mb-4"></div>
              <p className="text-sm sm:text-base text-gray-600">Loading documents...</p>
            </div>
          ) : documents ? (
            <div className="space-y-4 sm:space-y-6">
              {/* Registration Document */}
              {documents.registrationCertificate && (
                <DocumentCard
                  title="Registration Certificate"
                  icon="📄"
                  imageUrl={documents.registrationCertificate}
                  status={documents.isDocuments}
                />
              )}

              {/* Insurance Document */}
              {documents.insuranceCertificate && (
                <DocumentCard
                  title="Insurance Certificate"
                  icon="🛡️"
                  imageUrl={documents.insuranceCertificate}
                  status={documents.isInsurance}
                />
              )}

              {/* PUC/Pollution Document */}
              {documents.pollutionCertificate && (
                <DocumentCard
                  title="Pollution Certificate (PUC)"
                  icon="🌱"
                  imageUrl={documents.pollutionCertificate}
                  status={documents.isPuc}
                />
              )}

              {/* No Documents Available */}
              {!documents.registrationCertificate && 
               !documents.insuranceCertificate && 
               !documents.pollutionCertificate && (
                <div className="text-center py-8 sm:py-12">
                  <div className="text-4xl sm:text-6xl mb-3 sm:mb-4">📭</div>
                  <p className="text-sm sm:text-base text-gray-600">No documents available for this bike</p>
                </div>
              )}

              {/* Additional Vehicle Info */}
              {(documents.chassisNumber || documents.engineNumber) && (
                <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                    <span>🔧</span>
                    Vehicle Information
                  </h3>
                  <div className="space-y-2 text-xs sm:text-sm">
                    {documents.chassisNumber && (
                      <div className="flex justify-between items-center py-2 border-b border-gray-200">
                        <span className="text-gray-600 font-medium">Chassis Number:</span>
                        <span className="font-semibold text-gray-900 font-mono">
                          {documents.chassisNumber}
                        </span>
                      </div>
                    )}
                    {documents.engineNumber && (
                      <div className="flex justify-between items-center py-2">
                        <span className="text-gray-600 font-medium">Engine Number:</span>
                        <span className="font-semibold text-gray-900 font-mono">
                          {documents.engineNumber}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-8 sm:py-12">
              <div className="text-4xl sm:text-6xl mb-3 sm:mb-4">⚠️</div>
              <p className="text-sm sm:text-base text-gray-600">Failed to load documents</p>
              <button
                onClick={onClose}
                className="mt-4 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-sm font-medium"
              >
                Close
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="relative px-4 sm:px-8 py-3 sm:py-4 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onClose}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl text-sm sm:text-base font-bold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

// ✅ NEW: Document Card Component
const DocumentCard = ({ title, icon, imageUrl, status }) => {
  const [imageError, setImageError] = React.useState(false);

  return (
    <div className="bg-white rounded-xl p-4 sm:p-6 shadow-lg border border-gray-100">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className="text-base sm:text-lg font-bold text-gray-900 flex items-center gap-2">
          <span className="text-xl sm:text-2xl">{icon}</span>
          {title}
        </h3>
        {status !== undefined && (
          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
            status ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-red-100 text-red-700 border border-red-200'
          }`}>
            {status ? '✓ Valid' : '✗ Invalid'}
          </span>
        )}
      </div>

      <div className="bg-gray-50 rounded-lg overflow-hidden border border-gray-200">
        {imageError ? (
          <div className="w-full h-48 sm:h-64 flex items-center justify-center bg-gray-100">
            <div className="text-center">
              <svg className="w-12 h-12 mx-auto text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-sm text-gray-500">Image not available</p>
            </div>
          </div>
        ) : (
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-auto object-contain max-h-48 sm:max-h-64 cursor-pointer hover:scale-105 transition-transform"
            onClick={() => window.open(imageUrl, '_blank')}
            onError={() => setImageError(true)}
            loading="lazy"
          />
        )}
      </div>

      <button
        onClick={() => window.open(imageUrl, '_blank')}
        disabled={imageError}
        className={`mt-2 sm:mt-3 w-full px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
          imageError
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
            : 'bg-blue-50 text-blue-600 hover:bg-blue-100 hover:shadow-md'
        }`}
      >
        {imageError ? '❌ Image Unavailable' : '🔍 View Full Size'}
      </button>
    </div>
  );
};


// Pagination Component - RESPONSIVE
const PaginationControls = ({ currentPage, totalPages, pageSize, onPageChange, onPageSizeChange }) => {
  const pageNumbers = [];
  const maxVisiblePages = window.innerWidth < 640 ? 3 : 5; // Show 3 pages on mobile, 5 on desktop
  
  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
  let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
  
  if (endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }
  
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-gray-100 p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm">
          <span className="text-gray-600">Show:</span>
          <select value={pageSize} onChange={(e) => onPageSizeChange(Number(e.target.value))} className="px-2 sm:px-3 py-1.5 sm:py-2 border rounded-lg">
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
          <span className="text-gray-600 hidden sm:inline">per page</span>
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} className={`p-1.5 sm:p-2 rounded-lg transition-all ${currentPage === 1 ? 'text-gray-400 cursor-not-allowed' : 'text-blue-600 hover:bg-blue-50'}`}>
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {startPage > 1 && (
            <>
              <button onClick={() => onPageChange(1)} className="px-2 sm:px-3 py-1 sm:py-2 rounded-lg text-xs sm:text-sm font-medium text-blue-600 hover:bg-blue-50">1</button>
              {startPage > 2 && <span className="text-gray-400 text-xs sm:text-sm">...</span>}
            </>
          )}

          {pageNumbers.map((page) => (
            <button key={page} onClick={() => onPageChange(page)} className={`px-2 sm:px-3 py-1 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${page === currentPage ? 'bg-blue-600 text-white shadow-lg' : 'text-blue-600 hover:bg-blue-50'}`}>
              {page}
            </button>
          ))}

          {endPage < totalPages && (
            <>
              {endPage < totalPages - 1 && <span className="text-gray-400 text-xs sm:text-sm">...</span>}
              <button onClick={() => onPageChange(totalPages)} className="px-2 sm:px-3 py-1 sm:py-2 rounded-lg text-xs sm:text-sm font-medium text-blue-600 hover:bg-blue-50">{totalPages}</button>
            </>
          )}

          <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} className={`p-1.5 sm:p-2 rounded-lg transition-all ${currentPage === totalPages ? 'text-gray-400 cursor-not-allowed' : 'text-blue-600 hover:bg-blue-50'}`}>
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="text-xs sm:text-sm text-gray-600">Page {currentPage} of {totalPages}</div>
      </div>
    </div>
  );
};

const MyBookings = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAlert, setShowAlert] = useState(false);
  const [alertData, setAlertData] = useState({});
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false);
  const [successData, setSuccessData] = useState({});
  
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [sortBy, setSortBy] = useState('latest');
  const [activeTab, setActiveTab] = useState('all');

  const [showTripModal, setShowTripModal] = useState(false);
  const [selectedTripBooking, setSelectedTripBooking] = useState(null);
  const [tripType, setTripType] = useState(null);

  const [showDocumentsModal, setShowDocumentsModal] = useState(false);
  const [documentsData, setDocumentsData] = useState(null);
  const [documentsLoading, setDocumentsLoading] = useState(false);

  useEffect(() => {
    if (location.state?.showSuccess) {
      setShowSuccessAnimation(true);
      setSuccessData({
        title: '🎉 Booking Confirmed!',
        message: 'Your booking has been successfully created!'
      });
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  useEffect(() => {
    fetchBookings();
  }, [currentPage, pageSize, sortBy, user]);

  const getCustomerId = () => {
    let customerId = null;
    if (user?.data) {
      customerId = user.data.id || user.data.userId || user.data.customerId;
    }
    if (!customerId) {
      customerId = user?.userId || user?.id || user?.customerId || user?.sub;
    }
    return customerId;
  };

  // Helper function to get bike name from bikeDetails
  const getBikeName = (booking) => {
    if (booking.bikeDetails) {
      const { brandId, modelId, registrationNumber } = booking.bikeDetails;
      // You can customize this format based on your needs
      return registrationNumber || `Bike #${booking.vehicleId}`;
    }
    return `Bike #${booking.vehicleId}`;
  };

  // Helper function to get customer name
  const getCustomerName = (booking) => {
    return booking.customerName || `Customer #${booking.customerId}`;
  };

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const customerId = getCustomerId();
      
      if (!customerId) {
        setError('Customer ID not found. Please login again.');
        setLoading(false);
        return;
      }
      
      const response = await bookingService.getBookingsByCustomer(
        customerId, 
        currentPage - 1,
        pageSize, 
        sortBy
      );
      
      const customerBookings = Array.isArray(response) ? response : response.data || [];
      
      const sortedBookings = [...customerBookings].sort((a, b) => {
        if (sortBy === 'latest') return b.id - a.id;
        if (sortBy === 'oldest') return a.id - b.id;
        if (sortBy === 'amount') return (b.finalAmount || 0) - (a.finalAmount || 0);
        return 0;
      });
      
      const latestBookingStr = localStorage.getItem('latestBooking');
      if (latestBookingStr) {
        try {
          const latestBooking = JSON.parse(latestBookingStr);
          const existsInFetched = sortedBookings.some(b => 
            b.id === latestBooking.id || b.bookingId === latestBooking.bookingId
          );
          if (!existsInFetched) {
            sortedBookings.unshift(latestBooking);
          }
          localStorage.removeItem('latestBooking');
        } catch (parseError) {
          localStorage.removeItem('latestBooking');
        }
      }
      
      setBookings(sortedBookings);
      setTotalPages(Math.ceil(sortedBookings.length / pageSize));
      
    } catch (error) {
      console.error('💥 FETCH_BOOKINGS - Error:', error);
      setError('Failed to load bookings. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const showNotification = (type, title, message) => {
    setAlertData({ type, title, message });
    setShowAlert(true);
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;

    try {
      await bookingService.cancelBooking(bookingId, 'USER');
      showNotification('success', '✅ Cancelled!', 'Booking cancelled successfully');
      fetchBookings();
    } catch (error) {
      console.error('Error cancelling booking:', error);
      showNotification('error', '❌ Error!', 'Failed to cancel booking.');
    }
  };

  const handleOpenTripModal = (booking, type) => {
    setSelectedTripBooking(booking);
    setTripType(type);
    setShowTripModal(true);
  };

  const handleCloseTripModal = () => {
    setShowTripModal(false);
    setSelectedTripBooking(null);
    setTripType(null);
  };

  const handleSubmit = async () => {
  setError('');
  setKmError('');

  // 1) Validate KM
  if (!validateKilometers(kilometers)) {
    return;
  }

  // 2) Validate 4 required images
  const missingImages = images
    .map((img, idx) => (img === null ? idx + 1 : null))
    .filter(idx => idx !== null);

  if (missingImages.length > 0) {
    setError(`Please upload all 4 bike images. Missing: ${imageLabels[missingImages[0] - 1]}`);
    return;
  }

  try {
    setIsSubmitting(true);

    // 3) Build FormData exactly as backend expects
    const formData = new FormData();

    // 3a) Required bike images
    images.forEach(image => {
      formData.append('images', image); // name = "images" for MultipartFile[] images
    });

    // 3b) Optional charger & helmet images
    if (bikeChargerImage) {
      formData.append('bikeChargerImage', bikeChargerImage);
    }
    if (helmetImage) {
      formData.append('helmetImage', helmetImage);
    }

    // 3c) Kilometer reading: send as string
    const kmValue = parseFloat(kilometers);
    if (tripType === 'start') {
      formData.append('startTripKm', kmValue.toString());
    } else if (tripType === 'end') {
      formData.append('endTripKm', kmValue.toString());
    }

    // 4) Debug log
    for (let pair of formData.entries()) {
      console.log(`${pair[0]}:`, pair[1]);
    }

    // 5) Call parent handler (MyBookings will handle success, modal close, refresh)
    if (tripType === 'start') {
      await onStartTrip(booking.bookingId, formData);
    } else if (tripType === 'end') {
      await onEndTrip(booking.bookingId, formData);
    }

    // ✅ Do NOT reset or close here. Parent (MyBookings) will:
    // - refresh bookings
    // - close modal
    // - show success animation
    // If you still want to clear local state after successful call:
    // resetModal();

  } catch (error) {
    console.error('💥 Submit Error:', error);
    setError(error.message || 'Failed to process. Please try again.');
  } finally {
    setIsSubmitting(false);
  }
};


const handleStartTrip = async (bookingId, formData) => {
  try {
    // Read token from STORAGE_KEYS (same as Login page)
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    console.log('🛂 StartTrip token from STORAGE_KEYS.TOKEN:', token);

    if (!token || token.length < 20) {
      console.error('🚫 Invalid or missing auth token:', token);
      throw new Error('You are not logged in. Please login again.');
    }

    console.log('📤 FormData Debug:');
    for (let pair of formData.entries()) {
      console.log(`${pair[0]}:`, pair[1]);
    }

    const response = await fetch(
      `${BASEURL}/api/booking-bikes/${bookingId}/start`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      }
    );

    const responseClone = response.clone();

    let data;
    try {
      data = await response.json();
    } catch (jsonError) {
      const text = await responseClone.text();
      console.error('❌ Non-JSON response:', text);
      throw new Error(`Server error (${response.status}): ${text.substring(0, 100)}`);
    }

    if (!response.ok) {
      console.error('❌ Server error response:', data);
      const errorMessage = data.message || data.error || `HTTP ${response.status}`;
      throw new Error(errorMessage);
    }

    console.log('✅ Trip started successfully:', data);
    
    // ✅ REFRESH BOOKINGS & CLOSE MODAL & SHOW SUCCESS
    await fetchBookings(); // Refresh the bookings list
    setShowTripModal(false); // Close the modal
    setSelectedTripBooking(null); // Clear selection
    setTripType(null); // Clear trip type
    setShowSuccessAnimation(true); // Show success animation
    setSuccessData({
      title: 'Trip Started!',
      message: `Trip started successfully for booking ${bookingId}.`
    });

    return data;
  } catch (error) {
    console.error('❌ Error starting trip:', error);
    throw error;
  }
};



const handleEndTrip = async (bookingId, formData) => {
  try {
    // Read token from STORAGE_KEYS (same as Login page)
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    console.log('🛂 EndTrip token from STORAGE_KEYS.TOKEN:', token);

    if (!token || token.length < 20) {
      console.error('🚫 Invalid or missing auth token:', token);
      throw new Error('You are not logged in. Please login again.');
    }

    const response = await fetch(
      `${BASEURL}/api/booking-bikes/${bookingId}/end`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      }
    );

    const responseClone = response.clone();

    let data;
    try {
      data = await response.json();
    } catch (jsonError) {
      const text = await responseClone.text();
      console.error('❌ Non-JSON response:', text);
      throw new Error(`Server error (${response.status}): ${text.substring(0, 100)}`);
    }

    if (!response.ok) {
      console.error('❌ Server error response:', data);
      const errorMessage = data.message || data.error || `HTTP ${response.status}`;
      throw new Error(errorMessage);
    }

    console.log('✅ Trip ended successfully:', data);
    
    // ✅ REFRESH BOOKINGS & CLOSE MODAL & SHOW SUCCESS
    await fetchBookings(); // Refresh the bookings list
    setShowTripModal(false); // Close the modal
    setSelectedTripBooking(null); // Clear selection
    setTripType(null); // Clear trip type
    setShowSuccessAnimation(true); // Show success animation
    setSuccessData({
      title: 'Trip End!',
      message: `Trip ended successfully for booking ${bookingId}.`
    });

    return data;
  } catch (error) {
    console.error('❌ Error ending trip:', error);
    throw error;
  }
};

  // ✅ UPDATED: Handle View Documents with direct API call
const handleViewDocuments = async (vehicleId) => {
  try {
    console.log('📄 Viewing documents for vehicle ID:', vehicleId);
    
    setDocumentsLoading(true);
    setShowDocumentsModal(true);
    setDocumentsData(null);

    // ✅ Get token from STORAGE_KEYS (same as Start/End Trip)
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    
    if (!token || token.length < 20) {
      console.error('Invalid or missing auth token');
      throw new Error('You are not logged in. Please login again.');
    }

    console.log('🔑 Using token from STORAGE_KEYS.TOKEN');

    // ✅ Call backend API directly
    const response = await fetch(`${BASEURL}/api/bikes/view-documents/${vehicleId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Server error response:', errorText);
      throw new Error(`Failed to load documents: ${response.status}`);
    }

    const data = await response.json();
    console.log('✅ Documents fetched:', data);

    // ✅ Map backend response to frontend structure
    const docs = {
      registrationCertificate: data.documentImage || data.documentImageUrl,
      insuranceCertificate: data.insuranceImage || data.insuranceImageUrl,
      pollutionCertificate: data.pucImage || data.pucImageUrl,
      // Additional fields from backend
      isPuc: data.isPuc,
      isInsurance: data.isInsurance,
      isDocuments: data.isDocuments,
      registrationNumber: data.registrationNumber,
      chassisNumber: data.chassisNumber,
      engineNumber: data.engineNumber
    };

    console.log('📋 Mapped documents:', docs);
    setDocumentsData(docs);

  } catch (error) {
    console.error('❌ VIEWDOCUMENTS - Error:', error);
    
    const errorMessage = error.message || 'Failed to load documents';
    showNotification('error', 'Error!', errorMessage);
    setShowDocumentsModal(false);
    
  } finally {
    setDocumentsLoading(false);
  }
};


  const handleCloseDocumentsModal = () => {
    setShowDocumentsModal(false);
    setDocumentsData(null);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePageSizeChange = (newSize) => {
    setPageSize(newSize);
    setCurrentPage(1);
  };

  const handleSortChange = (newSort) => {
    setSortBy(newSort);
    setCurrentPage(1);
  };

  const getStatusColor = (status) => {
    const statusLower = status?.toLowerCase() || 'unknown';
    switch (statusLower) {
      case 'confirmed': return 'bg-blue-600 text-white';
      case 'accepted':
      case 'booking accepted': return 'bg-green-600 text-white';
      case 'started':
      case 'trip started':
      case 'start trip': return 'bg-yellow-500 text-white animate-pulse';
      case 'ended':
      case 'trip ended':
      case 'end trip': return 'bg-orange-500 text-white';
      case 'completed': return 'bg-green-700 text-white';
      case 'cancelled': return 'bg-red-600 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getStatusText = (status) => {
    if (!status) return 'Unknown';
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });
    } catch {
      return 'N/A';
    }
  };

  const canCancelBooking = (booking) => {
    const status = booking.status?.toLowerCase();
    return (status === 'confirmed' || 
            status === 'accepted' || 
            status === 'booking accepted') &&
           status !== 'started' && 
           status !== 'trip started' && 
           status !== 'start trip';
  };

  const canShowStartTrip = (booking) => {
    const status = booking.status?.toLowerCase();
    return status === 'accepted' || status === 'booking accepted';
  };

  const canShowEndTrip = (booking) => {
  const status = booking.status?.toLowerCase();
  return status === 'started' || status === 'trip started' || status === 'start trip' || status === 'trip extend';
};

  const canShowViewDocuments = (booking) => {
  const status = booking.status?.toLowerCase();
  return status === 'started' || status === 'trip started' || status === 'start trip' 
    || status === 'trip extend'  // ADD THIS LINE
    || status === 'ended' || status === 'trip ended' || status === 'end trip';
};

  const filteredBookings = bookings.filter(booking => {
    const status = booking.status?.toLowerCase();
    if (activeTab === 'active') return status !== 'completed' && status !== 'cancelled';
    if (activeTab === 'completed') return status === 'completed';
    return true;
  });

  const indexOfLastItem = currentPage * pageSize;
  const indexOfFirstItem = indexOfLastItem - pageSize;
  const currentBookings = filteredBookings.slice(indexOfFirstItem, indexOfLastItem);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
          <p className="text-sm sm:text-base text-gray-600 animate-pulse">Loading your bookings...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-6 sm:py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-12 sm:py-16 bg-white rounded-2xl sm:rounded-3xl shadow-xl">
            <div className="text-red-400 text-4xl sm:text-6xl mb-3 sm:mb-4">❌</div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-600 mb-2">Error Loading Bookings</h3>
            <p className="text-sm sm:text-base text-gray-500 mb-4 sm:mb-6 px-4">{error}</p>
            <button onClick={fetchBookings} className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl text-sm sm:text-base font-semibold hover:shadow-xl transform hover:scale-105">
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-4 sm:py-6 px-4">
      
      <ModernAlert show={showAlert} onClose={() => setShowAlert(false)} type={alertData.type} title={alertData.title} message={alertData.message} />
      <SuccessAnimation 
  show={showSuccessAnimation} 
  onClose={() => setShowSuccessAnimation(false)}
  title={successData.title} 
  message={successData.message} 
/>


      <div className="container mx-auto max-w-7xl">
        
        {/* Header - RESPONSIVE */}
        <div className="relative mb-6 sm:mb-8">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl sm:rounded-3xl blur-lg opacity-30"></div>
          <div className="relative bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
            <div className="bg-white px-4 sm:px-8 py-4 sm:py-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 sm:gap-6 flex-1 min-w-0">
                  <button onClick={() => navigate(ROUTES.RENTAL)} className="p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-blue-50 hover:bg-blue-100 transition-all flex-shrink-0">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
                    </svg>
                  </button>
                  <div className="min-w-0 flex-1">
                    <h1 className="text-lg sm:text-2xl font-bold mb-0.5 sm:mb-2 text-gray-900 truncate">🚗 My Bookings</h1>
                    <p className="text-xs sm:text-base text-gray-600 truncate">Track and manage your bike rentals</p>
                  </div>
                </div>
                
                <div className="text-center flex-shrink-0">
                  <div className="text-xl sm:text-3xl font-bold text-blue-600">{bookings.length}</div>
                  <div className="text-gray-500 text-[10px] sm:text-sm">Total</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Controls Bar - RESPONSIVE */}
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-gray-100 p-3 sm:p-6 mb-6 sm:mb-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 sm:gap-4">
            
            {/* Tab Navigation - RESPONSIVE */}
            <div className="flex bg-gray-100 rounded-xl p-1 w-full sm:w-auto">
              {['all', 'active', 'completed'].map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 sm:flex-none px-3 sm:px-6 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${activeTab === tab ? 'bg-white text-blue-600 shadow-md' : 'text-gray-600'}`}>
                  {tab === 'all' ? '📋 All' : tab === 'active' ? '🔄 Active' : '✅ Done'}
                </button>
              ))}
            </div>

            {/* Sort Controls - RESPONSIVE */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-4 w-full sm:w-auto">
              <div className="flex items-center gap-2">
                <span className="text-xs sm:text-sm text-gray-600">Sort:</span>
                <select value={sortBy} onChange={(e) => handleSortChange(e.target.value)} className="flex-1 sm:flex-none px-2 sm:px-4 py-1.5 sm:py-2 border rounded-lg text-xs sm:text-sm">
                  <option value="latest">Latest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="amount">Amount (High to Low)</option>
                </select>
              </div>

              <Link to={ROUTES.RENTAL} className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 sm:px-6 py-2 sm:py-2 rounded-lg text-xs sm:text-sm font-medium hover:shadow-xl transform hover:scale-105 text-center">
                🚀 New Booking
              </Link>
            </div>
          </div>
        </div>

        {/* Bookings Grid - RESPONSIVE */}
        {filteredBookings.length === 0 ? (
          <div className="relative bg-white rounded-2xl sm:rounded-3xl shadow-xl p-8 sm:p-12 text-center">
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <svg className="w-10 h-10 sm:w-12 sm:h-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">No Bookings</h3>
            <p className="text-sm sm:text-lg text-gray-600 mb-6 sm:mb-8">Ready to start your next bike journey?</p>
            <Link to={ROUTES.RENTAL} className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl text-sm sm:text-base font-bold hover:shadow-xl transform hover:scale-105">
              🚀 Start Booking
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
              {currentBookings.map((booking) => (
                <div key={booking.id} className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl sm:rounded-2xl blur opacity-0 group-hover:opacity-60 transition-all"></div>
                  <div className="relative bg-white rounded-xl sm:rounded-2xl shadow-xl overflow-hidden border hover:scale-105 transition-all">
                    <div className="p-4 sm:p-6">
                      
                      {/* Header */}
                      <div className="flex items-center justify-between mb-3 sm:mb-4">
                        <div className="text-xs sm:text-sm font-bold text-gray-500">#{booking.bookingId}</div>
                        <div className={`px-2 py-0.5 sm:py-1 rounded-lg text-[10px] sm:text-xs font-bold ${getStatusColor(booking.status)}`}>
                          {getStatusText(booking.status)}
                        </div>
                      </div>

                      {/* Info - UPDATED WITH NAMES */}
                      <div className="mb-3 sm:mb-4">
                        <h2 className="font-bold text-base sm:text-lg mb-0.5 sm:mb-1 text-blue-600">
                          🏍️ {getBikeName(booking)}
                        </h2>
                        <p className="text-gray-500 text-xs sm:text-sm">
                          👤 {getCustomerName(booking)}
                        </p>
                      </div>

                      {/* Details */}
                      <div className="grid grid-cols-2 gap-2 sm:gap-3 text-xs sm:text-sm mb-3 sm:mb-4">

                         <div className="bg-gray-50 rounded-lg p-2">
    <p className="text-gray-500 text-[10px] sm:text-xs">Start Date</p>
    <p className="font-semibold text-xs sm:text-sm">{formatDate(booking.startDate1 || booking.startDate)}</p>
  </div>
  
  {/* End Date */}
  <div className="bg-gray-50 rounded-lg p-2">
    <p className="text-gray-500 text-[10px] sm:text-xs">End Date</p>
    <p className="font-semibold text-xs sm:text-sm">{formatDate(booking.endDate1 || booking.endDate)}</p>
  </div>
                        <div className="bg-gray-50 rounded-lg p-2">
                          <p className="text-gray-500 text-[10px] sm:text-xs">Amount</p>
                          <p className="font-semibold text-xs sm:text-sm">₹{(booking.finalAmount || 0).toLocaleString()}</p>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-2">
                          <p className="text-gray-500 text-[10px] sm:text-xs">Payment</p>
                          <p className="font-semibold text-[10px] sm:text-xs">{booking.paymentStatus || 'PENDING'}</p>
                        </div>
                      </div>

                      {/* Date */}
                      <div className="text-[10px] sm:text-xs text-gray-500 mb-2 sm:mb-3">
                        Created: {formatDate(booking.createdAt)}
                      </div>

                      {/* Actions - RESPONSIVE */}
                      <div className="flex flex-col gap-1.5">
                        {/* Start Trip Button */}
                        {canShowStartTrip(booking) && !canShowEndTrip(booking) && (
                          <button
                            onClick={() => handleOpenTripModal(booking, 'start')}
                            className="w-full bg-green-600 text-white px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold hover:bg-green-700 transition-all"
                          >
                            🚗 Start Trip
                          </button>
                        )}
                        
                        {/* Cancel Booking Button */}
                        {canCancelBooking(booking) && !canShowStartTrip(booking) && (
                          <button 
                            onClick={() => handleCancelBooking(booking.id)} 
                            className="w-full bg-red-600 text-white px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold hover:bg-red-700 transition-all"
                          >
                            ❌ Cancel Booking
                          </button>
                        )}
                        
                        {/* End Trip + Documents */}
                        {canShowEndTrip(booking) && (
                          <div className="grid grid-cols-2 gap-1.5">
                            <button
                              onClick={() => handleOpenTripModal(booking, 'end')}
                              className="bg-red-600 text-white px-2 py-2 rounded-lg text-xs sm:text-sm font-semibold hover:bg-red-700 transition-all"
                            >
                              🏁 End Trip
                            </button>
                            
                            <button
                              onClick={() => handleViewDocuments(booking.vehicleId)}
                              className="bg-blue-600 text-white px-2 py-2 rounded-lg text-xs sm:text-sm font-semibold hover:bg-blue-700 transition-all"
                            >
                              📄 Docs
                            </button>
                          </div>
                        )}
                        
                        {/* Invoice Buttons */}
                        {booking.status?.toLowerCase() === 'ended' || 
                         booking.status?.toLowerCase() === 'trip ended' || 
                         booking.status?.toLowerCase() === 'end trip' ? (
                          <button
                            disabled
                            className="w-full bg-yellow-500 text-white px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold cursor-not-allowed opacity-75 flex items-center justify-center gap-2"
                          >
                            <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            ⏳ Waiting for Invoice
                          </button>
                        ) : booking.status?.toLowerCase() === 'completed' ? (
                          <button
                            onClick={() => navigate(`/rental/invoice/${booking.id}`, {
                              state: { booking }
                            })}
                            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all flex items-center justify-center gap-2"
                          >
                            📄 View Invoice
                          </button>
                        ) : null}
                      </div>

                    </div>
                  </div>
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <PaginationControls currentPage={currentPage} totalPages={totalPages} pageSize={pageSize} onPageChange={handlePageChange} onPageSizeChange={handlePageSizeChange} />
            )}
          </>
        )}
      </div>

      {/* Trip Management Modal */}
      <TripManagementModal
  show={showTripModal}
  onClose={handleCloseTripModal}
  booking={selectedTripBooking}
  onStartTrip={handleStartTrip}
  onEndTrip={handleEndTrip}
  tripType={tripType}
/>


      {/* Documents Modal */}
      <DocumentsModal
        show={showDocumentsModal}
        onClose={handleCloseDocumentsModal}
        documents={documentsData}
        loading={documentsLoading}
      />

      <style jsx>{`
        @keyframes slide-bounce-in { 0% { transform: translateX(100%); opacity: 0; } 100% { transform: translateX(0); opacity: 1; } }
        @keyframes shrink-width { 0% { width: 100%; } 100% { width: 0%; } }
        @keyframes pulse-scale { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.1); } }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes zoom-bounce-in { 0% { transform: scale(0.3); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }
        @keyframes bounce-scale { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.2); } }

        .animate-slide-bounce-in { animation: slide-bounce-in 0.8s; }
        .animate-shrink-width { animation: shrink-width 4s linear; }
        .animate-pulse-scale { animation: pulse-scale 2s infinite; }
        .animate-fade-in { animation: fade-in 0.5s; }
        .animate-zoom-bounce-in { animation: zoom-bounce-in 0.6s; }
        .animate-bounce-scale { animation: bounce-scale 2s infinite; }
      `}</style>
    </div>
  );
};

export default MyBookings;