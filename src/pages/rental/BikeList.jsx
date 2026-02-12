// pages/rental/BikeList.jsx - FULLY UPDATED ✅
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../utils/constants';
import { ChevronLeft, ChevronRight, AlertCircle, Calendar, Clock, Check, Search, X, Filter, MapPin } from 'lucide-react';

// ✅ RED & MAROON COLOR SCHEME
const colors = {
  primary: '#B91C1C',
  secondary: '#991B1B',
  accent: '#7F1D1D',
  danger: '#DC2626',
  warning: '#EF4444',
  success: '#F87171',
  dark: '#450A0A',
  light: '#FEF2F2',
  white: '#FFFFFF',
  border: '#FCA5A5',
  text: '#450A0A',
  textLight: '#991B1B',
  gradient1: '#7F1D1D',
  gradient2: '#B91C1C',
  cardBg: '#FFF5F5'
};

const BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:8081';

// BikeImage component
const BikeImage = ({ src, alt, className }) => {
  const [imageSrc, setImageSrc] = useState(src || '');

  const handleError = () => {
    setImageSrc('data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"%3E%3Crect fill="%23e5e7eb" width="400" height="300"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%239ca3af" font-size="18" font-family="Arial"%3ENo Image%3C/text%3E%3C/svg%3E');
  };

  return (
    <img
      src={imageSrc}
      alt={alt}
      className={className}
      onError={handleError}
      style={{ objectFit: 'cover', display: 'block', width: '100%', height: '100%' }}
    />
  );
};

// PackageConfirmationModal component (keeping your existing modal - no changes needed)
const PackageConfirmationModal = ({ isOpen, onClose, onConfirm, packageData, currentDates, newDates }) => {
  if (!isOpen) return null;

  return (
    <>
      <style>{`
        @keyframes modalSlideIn {
          from { opacity: 0; transform: translateY(-20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes backdropFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-modalSlideIn { animation: modalSlideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-backdropFadeIn { animation: backdropFadeIn 0.25s ease-out forwards; }
        .backdrop-blur-sm { backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
      `}</style>

      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm animate-backdropFadeIn" onClick={onClose}></div>
        <div className="flex min-h-full items-center justify-center p-2 sm:p-4">
          <div className="relative bg-white rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-md mx-2 p-3 sm:p-6 transform animate-modalSlideIn">
            <div className="flex flex-col items-center mb-3 sm:mb-4">
              <div className="flex items-center justify-center h-10 w-10 sm:h-14 sm:w-14 rounded-full mb-2 sm:mb-3" 
                   style={{ backgroundColor: `${colors.warning}20` }}>
                <AlertCircle className="h-5 w-5 sm:h-7 sm:w-7" style={{ color: colors.warning }} />
              </div>
              <h3 className="text-base sm:text-xl font-bold text-center" style={{ color: colors.text }}>
                Adjust Your Booking?
              </h3>
              <p className="text-xs sm:text-sm text-center mt-1 sm:mt-2 leading-relaxed px-2" 
                 style={{ color: colors.textLight }}>
                Update dates to match package duration
              </p>
            </div>

            <div className="space-y-2 sm:space-y-3 mb-3 sm:mb-4">
              {/* Current Dates */}
              <div className="rounded-lg border p-2 sm:p-3" 
                   style={{ borderColor: colors.border, backgroundColor: colors.light }}>
                <div className="flex items-center justify-between mb-1 sm:mb-2">
                  <span className="text-xs font-semibold uppercase" style={{ color: colors.textLight }}>
                    Current
                  </span>
                </div>
                <div className="space-y-1 sm:space-y-1.5">
                  <div className="flex items-center text-xs">
                    <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 mr-1.5 sm:mr-2 flex-shrink-0" 
                              style={{ color: colors.textLight }} />
                    <span className="font-medium" style={{ color: colors.text }}>
                      {currentDates.startDate} - {currentDates.endDate}
                    </span>
                  </div>
                  <div className="flex items-center text-xs">
                    <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 mr-1.5 sm:mr-2 flex-shrink-0" 
                           style={{ color: colors.textLight }} />
                    <span className="font-medium" style={{ color: colors.text }}>
                      {currentDates.pickupTime} - {currentDates.dropoffTime}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <div className="rounded-full p-1" style={{ backgroundColor: `${colors.primary}20` }}>
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" style={{ color: colors.primary }} 
                       fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                          d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
              </div>

              {/* New Dates */}
              <div className="rounded-lg border-2 p-2 sm:p-3" 
                   style={{ borderColor: colors.primary, backgroundColor: `${colors.primary}10` }}>
                <div className="flex items-center justify-between mb-1 sm:mb-2">
                  <span className="text-xs font-semibold uppercase" style={{ color: colors.primary }}>
                    New Dates
                  </span>
                  <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold" 
                        style={{ backgroundColor: colors.primary, color: colors.white }}>
                    ✓
                  </span>
                </div>
                <div className="space-y-1 sm:space-y-1.5">
                  <div className="flex items-center text-xs">
                    <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 mr-1.5 sm:mr-2 flex-shrink-0" 
                              style={{ color: colors.primary }} />
                    <span className="font-semibold" style={{ color: colors.text }}>
                      {newDates.startDate} - {newDates.endDate}
                    </span>
                  </div>
                  <div className="flex items-center text-xs">
                    <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 mr-1.5 sm:mr-2 flex-shrink-0" 
                           style={{ color: colors.primary }} />
                    <span className="font-semibold" style={{ color: colors.text }}>
                      {newDates.pickupTime} - {newDates.dropoffTime}
                    </span>
                  </div>
                </div>
              </div>

              {/* Package Info */}
              <div className="rounded-lg p-2.5 sm:p-3 text-white" 
                   style={{ background: `linear-gradient(to right, ${colors.gradient1}, ${colors.gradient2})` }}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium opacity-90">Package</p>
                    <p className="text-sm sm:text-base font-bold">{packageData.daysDisplay}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-medium opacity-90">Price</p>
                    <p className="text-lg sm:text-2xl font-bold">₹{packageData.price}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button
                onClick={onClose}
                className="flex-1 px-3 py-2 sm:py-2.5 border-2 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-all duration-200 active:scale-95"
                style={{ borderColor: colors.border, color: colors.text }}
              >
                Cancel
              </button>
              <button
                onClick={onConfirm}
                className="flex-1 px-3 py-2 sm:py-2.5 rounded-lg text-sm text-white font-semibold transition-all duration-200 shadow-lg hover:shadow-xl active:scale-95 flex items-center justify-center gap-1.5"
                style={{ background: `linear-gradient(to right, ${colors.gradient1}, ${colors.gradient2})` }}
              >
                <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>Confirm</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default function BikeList() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { isAuthenticated, authCheckComplete, authLoading } = useAuth();
  
  const [bikes, setBikes] = useState([]);
  const [allBikes, setAllBikes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedPackages, setSelectedPackages] = useState({});
  
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [pageSize] = useState(12);

  const [searchTerm, setSearchTerm] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const [modalState, setModalState] = useState({
    isOpen: false,
    bikeId: null,
    packageData: null,
    newDates: null
  });

  // ✅ FIXED: Extract cityId and vehicleTypeId from URL
  const searchFilters = useMemo(() => ({
    startDate: searchParams.get('startDate') || '',
    endDate: searchParams.get('endDate') || '',
    pickupTime: searchParams.get('pickupTime') || '10:00',
    dropoffTime: searchParams.get('dropoffTime') || '19:00',
    cityId: searchParams.get('cityId') || null,
    vehicleTypeId: searchParams.get('vehicleTypeId') || null,
    search: searchParams.get('search') || '',
  }), [searchParams]);

  const calculateDuration = useCallback(() => {
    const { startDate, endDate, pickupTime, dropoffTime } = searchFilters;
    if (!startDate || !endDate || !pickupTime || !dropoffTime) return null;
    
    const start = new Date(`${startDate}T${pickupTime}`);
    const end = new Date(`${endDate}T${dropoffTime}`);
    const hours = (end - start) / (1000 * 60 * 60);
    
    return {
      totalHours: hours,
      days: Math.floor(hours / 24),
      remainingHours: Math.floor(hours % 24),
      isHourly: hours <= 6,
      isDaily: hours > 6 && hours <= 144,
      isWeekly: hours > 144
    };
  }, [searchFilters]);

  const duration = calculateDuration();

  const calculateNewDatesFromPackage = useCallback((packageData, currentStartDate, currentPickupTime) => {
    const [year, month, day] = currentStartDate.split('-').map(Number);
    const [hours, minutes] = currentPickupTime.split(':').map(Number);
    const startDate = new Date(year, month - 1, day, hours, minutes, 0);
    
    let packageHours = 0;
    
    if (packageData.hours && packageData.hours > 0) {
      packageHours = packageData.hours;
    } else if (packageData.days && packageData.days > 0) {
      packageHours = packageData.days * 24;
    } else if (packageData.hourlyRate === true || packageData.daysDisplay?.toLowerCase() === 'hourly') {
      packageHours = 1;
    } else {
      const daysMatch = packageData.daysDisplay?.match(/(\d+)\s*Day/i);
      const hoursMatch = packageData.daysDisplay?.match(/(\d+)\s*Hour/i);
      
      if (daysMatch) {
        packageHours = parseInt(daysMatch[1]) * 24;
      } else if (hoursMatch) {
        packageHours = parseInt(hoursMatch[1]);
      }
    }
    
    if (packageHours === 0) {
      return {
        startDate: currentStartDate,
        endDate: currentStartDate,
        pickupTime: currentPickupTime,
        dropoffTime: currentPickupTime
      };
    }
    
    const endDate = new Date(startDate.getTime() + (packageHours * 60 * 60 * 1000));
    const newEndDate = `${endDate.getFullYear()}-${String(endDate.getMonth() + 1).padStart(2, '0')}-${String(endDate.getDate()).padStart(2, '0')}`;
    const newDropoffTime = `${String(endDate.getHours()).padStart(2, '0')}:${String(endDate.getMinutes()).padStart(2, '0')}`;
    
    return {
      startDate: currentStartDate,
      endDate: newEndDate,
      pickupTime: currentPickupTime,
      dropoffTime: newDropoffTime
    };
  }, []);

  const getBookingType = useCallback((packageData) => {
    if (!packageData) return 'CUSTOM';
    if (packageData.days === 0) return 'HOURLY';
    if (packageData.days === 1) return 'DAILY';
    if (packageData.days === 7) return 'WEEKLY';
    return 'CUSTOM';
  }, []);

  const getBookingTypeBadge = useCallback((bookingType) => {
    switch (bookingType) {
      case 'HOURLY':
        return { bg: `${colors.success}20`, textColor: colors.danger, label: 'Hourly' };
      case 'DAILY':
        return { bg: `${colors.primary}20`, textColor: colors.primary, label: 'Daily' };
      case 'WEEKLY':
        return { bg: `${colors.accent}30`, textColor: colors.accent, label: 'Weekly' };
      default:
        return { bg: colors.light, textColor: colors.textLight, label: 'Custom' };
    }
  }, []);

  const formatPrice = useCallback((price) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(price || 0);
  }, []);

  const formatDisplayDate = useCallback((dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' });
  }, []);

  const formatDisplayTime = useCallback((timeStr) => {
    if (!timeStr) return '';
    const [hours, minutes] = timeStr.split(':');
    const date = new Date(2000, 0, 1, parseInt(hours), parseInt(minutes));
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  }, []);

  const getBikeDisplayName = useCallback((bike) => {
    if (bike.brand && bike.model) return `${bike.brand} ${bike.model}`;
    if (bike.name) return bike.name;
    return bike.registrationNumber || 'Unknown Bike';
  }, []);

  const filteredBikes = useMemo(() => {
    if (!searchTerm.trim()) {
      return isSearching ? [] : bikes;
    }

    const term = searchTerm.toLowerCase().trim();
    const bikesToFilter = isSearching ? allBikes : bikes;
    
    return bikesToFilter.filter(bike => {
      const bikeName = getBikeDisplayName(bike).toLowerCase();
      const regNumber = (bike.registrationNumber || '').toLowerCase();
      const storeName = (bike.storeName || '').toLowerCase();
      
      return (
        bikeName.includes(term) ||
        regNumber.includes(term) ||
        storeName.includes(term)
      );
    });
  }, [bikes, allBikes, searchTerm, isSearching, getBikeDisplayName]);

  const handleClearSearch = () => {
    setSearchTerm('');
    setIsSearching(false);
  };

  const fetchAllBikes = useCallback(async () => {
    const { startDate, endDate, cityId } = searchFilters;
    if (!startDate || !endDate || !cityId) return;

    setIsSearching(true);
    try {
      const params = new URLSearchParams({
        startDate,
        endDate,
        cityId: cityId.toString(),
        page: '0',
        size: '1000',
      });

      const apiUrl = `${BASE_URL}/api/bikes/available?${params.toString()}`;
      const response = await fetch(apiUrl, {
        method: 'GET',
        headers: { 
          'Accept': 'application/json', 
          'Content-Type': 'application/json' 
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const data = await response.json();
      const bikesData = data?.content || [];
      setAllBikes(bikesData);
    } catch (err) {
      console.error('❌ Error fetching all bikes:', err);
    }
  }, [searchFilters]);

  useEffect(() => {
    if (searchTerm.trim()) {
      const timer = setTimeout(() => {
        if (allBikes.length === 0) {
          fetchAllBikes();
        } else {
          setIsSearching(true);
        }
      }, 300);
      
      return () => clearTimeout(timer);
    } else {
      setIsSearching(false);
    }
  }, [searchTerm, allBikes.length, fetchAllBikes]);

  const handlePackageSelect = useCallback((bikeId, packageData) => {
    const newDates = calculateNewDatesFromPackage(
      packageData,
      searchFilters.startDate,
      searchFilters.pickupTime
    );

    const isDifferent = 
      newDates.endDate !== searchFilters.endDate || 
      newDates.dropoffTime !== searchFilters.dropoffTime;

    if (isDifferent) {
      setModalState({
        isOpen: true,
        bikeId,
        packageData,
        newDates
      });
    } else {
      setSelectedPackages(prev => ({
        ...prev,
        [bikeId]: packageData
      }));
    }
  }, [searchFilters, calculateNewDatesFromPackage]);

  const handleModalConfirm = useCallback(() => {
    const { bikeId, packageData, newDates } = modalState;
    
    setSelectedPackages(prev => ({
      ...prev,
      [bikeId]: packageData
    }));

    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set('endDate', newDates.endDate);
    newSearchParams.set('dropoffTime', newDates.dropoffTime);
    setSearchParams(newSearchParams);

    setModalState({ isOpen: false, bikeId: null, packageData: null, newDates: null });
  }, [modalState, searchParams, setSearchParams]);

  const handleModalClose = useCallback(() => {
    setModalState({ isOpen: false, bikeId: null, packageData: null, newDates: null });
  }, []);

  // ✅ FIXED: fetchBikes with proper logging
  const fetchBikes = useCallback(async (page = 0) => {
    const { startDate, endDate, cityId, vehicleTypeId, search } = searchFilters;

    console.log('🔍 fetchBikes called with:', { startDate, endDate, cityId, vehicleTypeId, search, page });

    if (!startDate || !endDate) {
      setError('Start date and end date are required');
      console.log('❌ Missing dates');
      return;
    }

    if (!cityId) {
      setError('City is required. Please go back and select a city.');
      console.log('❌ Missing cityId');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const params = new URLSearchParams({
        startDate,
        endDate,
        cityId: cityId.toString(),
        page: page.toString(),
        size: pageSize.toString(),
      });

      if (vehicleTypeId) {
        params.set('vehicleTypeId', vehicleTypeId.toString());
      }

      if (search && search.trim()) {
        params.set('search', search.trim());
      }

      const apiUrl = `${BASE_URL}/api/bikes/available?${params.toString()}`;
      
      console.log('🔗 API Request URL:', apiUrl);
      console.log('📋 API Params:', Object.fromEntries(params));

      const response = await fetch(apiUrl, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      
      console.log('✅ API Response:', data);
      console.log('📦 Response Details:', {
        hasContent: !!data.content,
        contentType: typeof data.content,
        contentIsArray: Array.isArray(data.content),
        contentLength: data.content?.length || 0,
        totalPages: data.totalPages,
        totalElements: data.totalElements,
        isEmpty: data.empty,
        firstBike: data.content?.[0]
      });

      const bikesData = data?.content || [];
      
      console.log('🏍️ Setting bikes state with', bikesData.length, 'bikes');
      
      setBikes(bikesData);
      setTotalPages(data?.totalPages || 0);
      setCurrentPage(page);

      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error('❌ Fetch error:', err);
      setError('Unable to load bikes. Please try again.');
      setBikes([]);
    } finally {
      setLoading(false);
    }
  }, [searchFilters, pageSize]);

  // ✅ FIXED: useEffect now checks for cityId
  useEffect(() => {
    console.log('🔄 useEffect triggered');
    console.log('📋 searchFilters:', searchFilters);
    
    if (searchFilters.startDate && searchFilters.endDate && searchFilters.cityId) {
      console.log('✅ All required params present, calling fetchBikes');
      fetchBikes(0);
    } else {
      console.log('❌ Missing required params:', {
        hasStartDate: !!searchFilters.startDate,
        hasEndDate: !!searchFilters.endDate,
        hasCityId: !!searchFilters.cityId
      });
    }
  }, [searchFilters.startDate, searchFilters.endDate, searchFilters.cityId, searchFilters.vehicleTypeId, fetchBikes]);

  // ✅ Debug log for bikes state changes
  useEffect(() => {
    console.log('🔄 Bikes state changed:', {
      bikesLength: bikes.length,
      loading,
      error
    });
  }, [bikes, loading, error]);

  const handleBookBike = useCallback((bike) => {
    if (!authCheckComplete) return;
    
    if (!searchFilters.startDate || !searchFilters.endDate) {
      alert('Please select valid dates');
      return;
    }
    
    if (!searchFilters.pickupTime || !searchFilters.dropoffTime) {
      alert('Please select valid times');
      return;
    }
    
    const selectedPackage = selectedPackages[bike.id];
    
    const bookingData = {
      bikeId: bike.id.toString(),
      bikeName: getBikeDisplayName(bike),
      bikeImage: bike.mainImageUrl || bike.image || '',
      registrationNumber: bike.registrationNumber || '',
      storeName: bike.storeName || '',
      categoryId: bike.categoryId?.toString() || '',
      
      startDate: searchFilters.startDate,
      endDate: searchFilters.endDate,
      pickupTime: searchFilters.pickupTime,
      dropoffTime: searchFilters.dropoffTime,
      
      cityId: searchFilters.cityId,
      vehicleTypeId: searchFilters.vehicleTypeId || '',
      
      totalHours: (duration?.totalHours || 0).toString(),
      
      packageId: selectedPackage?.id?.toString() || '',
      packageName: selectedPackage?.daysDisplay || (duration?.isHourly ? 'Hourly Booking' : duration?.isDaily ? 'Daily Booking' : 'Weekly Booking'),
      packagePrice: selectedPackage?.price?.toString() || '',
      packageDeposit: selectedPackage?.deposit?.toString() || '',
      
      bookingType: selectedPackage ? getBookingType(selectedPackage) : (duration?.isHourly ? 'HOURLY' : duration?.isDaily ? 'DAILY' : 'WEEKLY'),
      
      hasPackageSelected: selectedPackage ? 'true' : 'false',
      timestamp: new Date().toISOString(),
      source: 'bike-list'
    };
    
    const checkoutParams = new URLSearchParams();
    Object.entries(bookingData).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '') {
        checkoutParams.set(key, value.toString());
      }
    });

    if (!isAuthenticated) {
      const checkoutUrl = `${ROUTES.RENTAL}/checkout?${checkoutParams.toString()}`;
      const returnUrl = encodeURIComponent(checkoutUrl);
      navigate(`${ROUTES.LOGIN}?returnUrl=${returnUrl}`);
      return;
    }

    navigate(`${ROUTES.RENTAL}/checkout?${checkoutParams.toString()}`);
  }, [
    searchFilters,
    duration,
    selectedPackages,
    navigate,
    isAuthenticated,
    authCheckComplete,
    getBikeDisplayName,
    getBookingType
  ]);

  const handlePreviousPage = () => {
    if (currentPage > 0) {
      fetchBikes(currentPage - 1);
      setSearchTerm('');
      setIsSearching(false);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages - 1) {
      fetchBikes(currentPage + 1);
      setSearchTerm('');
      setIsSearching(false);
    }
  };

  if (authLoading && !authCheckComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: colors.light }}>
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 sm:w-14 sm:h-14 border-4 rounded-full animate-spin" 
               style={{ borderColor: colors.border, borderTopColor: colors.primary }}></div>
          <p className="text-sm sm:text-base font-medium" style={{ color: colors.textLight }}>
            Loading bikes...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: colors.light }}>
      <PackageConfirmationModal
        isOpen={modalState.isOpen}
        onClose={handleModalClose}
        onConfirm={handleModalConfirm}
        packageData={modalState.packageData}
        currentDates={{
          startDate: formatDisplayDate(searchFilters.startDate),
          endDate: formatDisplayDate(searchFilters.endDate),
          pickupTime: formatDisplayTime(searchFilters.pickupTime),
          dropoffTime: formatDisplayTime(searchFilters.dropoffTime)
        }}
        newDates={modalState.newDates ? {
          startDate: formatDisplayDate(modalState.newDates.startDate),
          endDate: formatDisplayDate(modalState.newDates.endDate),
          pickupTime: formatDisplayTime(modalState.newDates.pickupTime),
          dropoffTime: formatDisplayTime(modalState.newDates.dropoffTime)
        } : null}
      />

      {/* Header */}
      <div className="shadow-lg" 
           style={{ background: `linear-gradient(135deg, ${colors.gradient1} 0%, ${colors.gradient2} 50%, ${colors.danger} 100%)` }}>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
          <div className="text-center">
            <h1 className="text-xl sm:text-2xl lg:text-4xl font-bold text-white mb-2 sm:mb-3">
              Available Bikes
            </h1>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3">
              {searchFilters.startDate && searchFilters.endDate && (
                <div className="inline-flex items-center space-x-1.5 sm:space-x-2 bg-white/10 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full backdrop-blur-sm text-white/90">
                  <Calendar className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                  <span className="text-xs sm:text-sm leading-tight">
                    <span className="hidden sm:inline">
                      {formatDisplayDate(searchFilters.startDate)} {formatDisplayTime(searchFilters.pickupTime)} - 
                      {formatDisplayDate(searchFilters.endDate)} {formatDisplayTime(searchFilters.dropoffTime)}
                    </span>
                    <span className="sm:hidden">
                      {formatDisplayDate(searchFilters.startDate)} - {formatDisplayDate(searchFilters.endDate)}
                    </span>
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 py-3 sm:py-6 lg:py-8">
        {/* Search Bar */}
        <div className="mb-3 sm:mb-6">
          <div className="bg-white rounded-lg sm:rounded-xl shadow-md p-2.5 sm:p-4" 
               style={{ borderColor: colors.border, borderWidth: '2px' }}>
            <div className="flex flex-col gap-2.5 sm:gap-3">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-2.5 sm:pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 sm:h-5 sm:w-5" style={{ color: colors.textLight }} />
                </div>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search bikes..."
                  className="w-full pl-8 sm:pl-10 pr-8 sm:pr-10 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2"
                  style={{ 
                    borderColor: colors.border,
                    borderWidth: '2px',
                    color: colors.text
                  }}
                  onFocus={(e) => e.target.style.borderColor = colors.primary}
                  onBlur={(e) => e.target.style.borderColor = colors.border}
                />
                {searchTerm && (
                  <button
                    onClick={handleClearSearch}
                    className="absolute inset-y-0 right-0 pr-2.5 sm:pr-3 flex items-center"
                  >
                    <X className="h-4 w-4 sm:h-5 sm:w-5 hover:opacity-60" 
                       style={{ color: colors.textLight }} />
                  </button>
                )}
              </div>
            </div>

            {searchTerm && (
              <div className="mt-2 sm:mt-3 pt-2 sm:pt-3" 
                   style={{ borderTopColor: colors.border, borderTopWidth: '1px' }}>
                <p className="text-xs sm:text-sm" style={{ color: colors.textLight }}>
                  {isSearching ? (
                    <>
                      Searching <span className="font-bold" style={{ color: colors.primary }}>
                        {allBikes.length}
                      </span> bikes...
                      Found <span className="font-bold" style={{ color: colors.danger }}>
                        {filteredBikes.length}
                      </span> matches
                    </>
                  ) : (
                    <>
                      Showing <span className="font-bold" style={{ color: colors.primary }}>
                        {filteredBikes.length}
                      </span> of{' '}
                      <span className="font-bold">{bikes.length}</span> bikes
                    </>
                  )}
                </p>
              </div>
            )}
          </div>
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-12 sm:py-16">
            <div className="w-10 h-10 sm:w-12 sm:h-12 border-4 rounded-full animate-spin mb-3 sm:mb-4" 
                 style={{ borderColor: colors.border, borderTopColor: colors.primary }}></div>
            <span className="text-sm sm:text-base font-medium" style={{ color: colors.textLight }}>
              Loading bikes...
            </span>
          </div>
        )}

        {error && (
          <div className="mb-4 sm:mb-6 p-3 sm:p-4 rounded-lg sm:rounded-xl border-2" 
               style={{ backgroundColor: `${colors.danger}15`, borderColor: colors.danger }}>
            <p className="text-xs sm:text-sm font-medium" style={{ color: colors.danger }}>{error}</p>
            <button 
              onClick={() => navigate('/rental')}
              className="mt-2 px-4 py-2 rounded-lg text-sm font-semibold text-white"
              style={{ background: `linear-gradient(135deg, ${colors.gradient1}, ${colors.gradient2})` }}
            >
              Back to Search
            </button>
          </div>
        )}

        {!loading && !error && filteredBikes.length > 0 && (
          <>
            <div className="mb-3 sm:mb-4 flex items-center justify-between px-1">
              <p className="text-xs sm:text-sm font-medium" style={{ color: colors.text }}>
                <span className="text-base sm:text-lg font-bold" style={{ color: colors.primary }}>
                  {filteredBikes.length}
                </span> bikes found
                {isSearching && <span className="ml-1 sm:ml-2 text-xs" style={{ color: colors.danger }}>
                  (Global)
                </span>}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
              {filteredBikes.map((bike) => {
                const selectedPackage = selectedPackages[bike.id];
                const bookingType = getBookingType(selectedPackage);
                const badge = getBookingTypeBadge(bookingType);
                
                return (
                  <div 
                    key={bike.id} 
                    className="group bg-white rounded-lg sm:rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-xl shadow-md flex flex-col h-full"
                    style={{ borderColor: colors.border, borderWidth: '2px' }}
                  >
                    <div className="relative w-full h-32 sm:h-40 lg:h-48 bg-gray-200 overflow-hidden">
                      <BikeImage
                        src={bike.mainImageUrl}
                        alt={getBikeDisplayName(bike)}
                        className="group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>

                    <div className="p-2 sm:p-3 lg:p-4 flex-1 flex flex-col" 
                         style={{ backgroundColor: colors.cardBg }}>
                      <h3 className="text-xs sm:text-sm lg:text-base font-bold mb-1.5 sm:mb-2 line-clamp-1 transition-colors" 
                          style={{ color: colors.text }}>
                        {getBikeDisplayName(bike)}
                      </h3>

                      <div className="mb-2 sm:mb-3 space-y-0.5 sm:space-y-1 text-xs">
                        <div className="flex items-start">
                          <span className="font-semibold min-w-[50px] sm:min-w-[60px] text-xs" 
                                style={{ color: colors.textLight }}>
                            Vehicle:
                          </span>
                          <span className="font-medium line-clamp-1 flex-1" 
                                style={{ color: colors.text }}>
                            {bike.registrationNumber}
                          </span>
                        </div>
                        <div className="flex items-start">
                          <MapPin className="w-3 h-3 mr-1 flex-shrink-0 mt-0.5" 
                                  style={{ color: colors.textLight }} />
                          <span className="font-medium line-clamp-1 flex-1 text-xs" 
                                style={{ color: colors.text }}>
                            {bike.storeName}
                          </span>
                        </div>
                      </div>

                      <div className="mb-2 sm:mb-3">
                        {bike.packages && bike.packages.length > 0 ? (
                          <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                            {bike.packages.map((pkg, index) => {
                              const isSelected = selectedPackage?.id === pkg.id;
                              const pkgBookingType = getBookingType(pkg);
                              const pkgBadge = getBookingTypeBadge(pkgBookingType);
                              
                              return (
                                <button
                                  key={index}
                                  onClick={() => handlePackageSelect(bike.id, pkg)}
                                  className={`p-1.5 sm:p-2 rounded-lg border-2 text-center transition-all ${
                                    isSelected 
                                      ? 'ring-1 sm:ring-2 scale-105' 
                                      : 'hover:shadow-md'
                                  }`}
                                  style={
                                    isSelected 
                                      ? { 
                                          borderColor: colors.primary, 
                                          backgroundColor: `${colors.primary}10`,
                                          ringColor: `${colors.primary}40`
                                        } 
                                      : { 
                                          borderColor: colors.border,
                                          backgroundColor: colors.white
                                        }
                                  }
                                >
                                  <div className="flex items-center justify-center mb-0.5 sm:mb-1">
                                    <span className="text-xs px-1.5 py-0.5 rounded-full font-medium" 
                                          style={{ 
                                            backgroundColor: pkgBadge.bg,
                                            color: pkgBadge.textColor
                                          }}>
                                      {pkgBadge.label}
                                    </span>
                                  </div>
                                  
                                  <div className="text-xs font-medium mb-0.5" 
                                       style={{ color: colors.text }}>
                                    {pkg.daysDisplay}
                                  </div>
                                  
                                  <div className="flex items-center justify-center gap-0.5">
                                    <span className="text-sm sm:text-base font-bold" 
                                          style={{ color: isSelected ? colors.primary : colors.text }}>
                                      ₹{pkg.price}
                                    </span>
                                    {pkg.days === 0 && (
                                      <span className="text-xs" style={{ color: colors.textLight }}>/hr</span>
                                    )}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="text-center py-2 sm:py-3 rounded-lg" 
                               style={{ backgroundColor: colors.light }}>
                            <p className="text-xs" style={{ color: colors.textLight }}>No packages</p>
                          </div>
                        )}
                      </div>

                      <button
                        onClick={() => handleBookBike(bike)}
                        className="w-full py-2 sm:py-2.5 rounded-lg font-bold text-xs sm:text-sm text-white transition-all duration-200 shadow-lg hover:shadow-xl active:scale-95 mt-auto"
                        style={{ background: `linear-gradient(135deg, ${colors.gradient1} 0%, ${colors.gradient2} 50%, ${colors.danger} 100%)` }}
                      >
                        {!isAuthenticated ? 'Login to Book' : 'Checkout'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {!isSearching && totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 sm:gap-3 mt-6 sm:mt-10 px-2">
                <button
                  onClick={handlePreviousPage}
                  disabled={currentPage === 0}
                  className="p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 transition-all active:scale-95"
                  style={{ borderColor: colors.border, color: colors.textLight }}
                >
                  <ChevronLeft size={18} className="sm:w-5 sm:h-5" />
                </button>

                <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto max-w-[60%] sm:max-w-none">
                  {Array.from({ length: totalPages }).map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => fetchBikes(idx)}
                      className={`px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold transition-all flex-shrink-0 ${
                        currentPage === idx
                          ? 'text-white shadow-lg scale-110'
                          : 'bg-white border-2'
                      }`}
                      style={
                        currentPage === idx 
                          ? { background: `linear-gradient(135deg, ${colors.gradient1} 0%, ${colors.gradient2} 100%)` } 
                          : { borderColor: colors.border, color: colors.text }
                      }
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages - 1}
                  className="p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 transition-all active:scale-95"
                  style={{ borderColor: colors.border, color: colors.textLight }}
                >
                  <ChevronRight size={18} className="sm:w-5 sm:h-5" />
                </button>

                <span className="text-xs sm:text-sm font-medium ml-1 sm:ml-2 hidden md:inline whitespace-nowrap" 
                      style={{ color: colors.textLight }}>
                  Page {currentPage + 1} of {totalPages}
                </span>
              </div>
            )}
          </>
        )}

        {!loading && !error && filteredBikes.length === 0 && (bikes.length > 0 || allBikes.length > 0) && (
          <div className="text-center py-12 sm:py-16 px-4">
            <div className="mb-4 sm:mb-6">
              <div className="w-16 h-16 sm:w-24 sm:h-24 mx-auto rounded-full flex items-center justify-center" 
                   style={{ backgroundColor: colors.light }}>
                <Search className="w-8 h-8 sm:w-12 sm:h-12" style={{ color: colors.textLight }} />
              </div>
            </div>
            <p className="mb-2 text-base sm:text-lg font-medium" style={{ color: colors.text }}>
              No bikes match your search
            </p>
            <p className="mb-4 sm:mb-6 text-sm" style={{ color: colors.textLight }}>
              Try searching with different keywords
            </p>
            <button
              onClick={handleClearSearch}
              className="px-6 py-2.5 sm:px-8 sm:py-4 rounded-lg sm:rounded-xl text-sm sm:text-base text-white font-bold transition-all shadow-lg hover:shadow-xl active:scale-95"
              style={{ background: `linear-gradient(135deg, ${colors.gradient1} 0%, ${colors.gradient2} 100%)` }}
            >
              Clear Search
            </button>
          </div>
        )}

        {!loading && !error && bikes.length === 0 && !searchTerm && (
          <div className="text-center py-12 sm:py-16 px-4">
            <div className="mb-4 sm:mb-6">
              <div className="w-16 h-16 sm:w-24 sm:h-24 mx-auto rounded-full flex items-center justify-center" 
                   style={{ backgroundColor: colors.light }}>
                <svg className="w-8 h-8 sm:w-12 sm:h-12" style={{ color: colors.textLight }} 
                     fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                        d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <p className="mb-2 text-base sm:text-lg font-medium" style={{ color: colors.text }}>
              No bikes available
            </p>
            <p className="mb-4 sm:mb-6 text-sm" style={{ color: colors.textLight }}>
              No bikes available for selected dates
            </p>
            <button
              onClick={() => navigate(ROUTES.RENTAL)}
              className="px-6 py-2.5 sm:px-8 sm:py-4 rounded-lg sm:rounded-xl text-sm sm:text-base text-white font-bold transition-all shadow-lg hover:shadow-xl active:scale-95"
              style={{ background: `linear-gradient(135deg, ${colors.gradient1} 0%, ${colors.gradient2} 100%)` }}
            >
              Search Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
