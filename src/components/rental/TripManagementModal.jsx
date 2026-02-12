import React, { useState, useRef } from 'react';
import imageCompression from 'browser-image-compression';

const TripManagementModal = ({ show, onClose, booking, onStartTrip, onEndTrip, tripType }) => {
  // Required 4 bike images
  const [images, setImages] = useState([null, null, null, null]);
  const [previews, setPreviews] = useState([null, null, null, null]);
  
  // Optional images
  const [bikeChargerImage, setBikeChargerImage] = useState(null);
  const [bikeChargerPreview, setBikeChargerPreview] = useState(null);
  const [helmetImage, setHelmetImage] = useState(null);
  const [helmetPreview, setHelmetPreview] = useState(null);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [kilometers, setKilometers] = useState('');
  const [kmError, setKmError] = useState('');
  const [compressing, setCompressing] = useState({
    images: [false, false, false, false],
    charger: false,
    helmet: false
  });
  
  const fileInputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  const chargerInputRef = useRef(null);
  const helmetInputRef = useRef(null);

  const imageLabels = ['Front View', 'Back View', 'Left Side', 'Right Side'];

  if (!show) return null;

  const resetModal = () => {
    setImages([null, null, null, null]);
    setPreviews([null, null, null, null]);
    setBikeChargerImage(null);
    setBikeChargerPreview(null);
    setHelmetImage(null);
    setHelmetPreview(null);
    setKilometers('');
    setKmError('');
    setError('');
    setIsSubmitting(false);
    setCompressing({
      images: [false, false, false, false],
      charger: false,
      helmet: false
    });
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  const validateKilometers = (value) => {
    if (!value || value.trim() === '') {
      setKmError('Kilometer reading is required');
      return false;
    }
    
    const km = parseFloat(value);
    if (isNaN(km)) {
      setKmError('Please enter a valid number');
      return false;
    }
    
    if (km < 0) {
      setKmError('Kilometers cannot be negative');
      return false;
    }
    
    if (km > 999999) {
      setKmError('Invalid kilometer reading');
      return false;
    }
    
    if (tripType === 'end' && booking?.startTripKm) {
      const startKm = parseFloat(booking.startTripKm);
      if (km <= startKm) {
        setKmError(`End trip KM (${km}) must be greater than start trip KM (${startKm})`);
        return false;
      }
      
      const difference = km - startKm;
      if (difference > 1000) {
        setKmError(`Trip distance (${difference} km) seems unusually high. Please verify.`);
        return false;
      }
    }
    
    setKmError('');
    return true;
  };

  const handleKilometerChange = (e) => {
    const value = e.target.value;
    setKilometers(value);
    
    if (value) {
      validateKilometers(value);
    } else {
      setKmError('');
    }
  };

  // Image compression function
  const compressImageFile = async (file) => {
    const options = {
      maxSizeMB: 1,
      maxWidthOrHeight: 1920,
      useWebWorker: true,
      initialQuality: 0.8,
      fileType: 'image/jpeg',
    };

    try {
      console.log('📦 Original file size:', (file.size / 1024 / 1024).toFixed(2), 'MB');
      const compressedFile = await imageCompression(file, options);
      console.log('✅ Compressed file size:', (compressedFile.size / 1024 / 1024).toFixed(2), 'MB');
      
      return new File([compressedFile], file.name, {
        type: 'image/jpeg',
        lastModified: Date.now(),
      });
    } catch (error) {
      console.error('Compression error:', error);
      throw new Error('Failed to compress image');
    }
  };

  // Handle required bike images (4 images)
  const handleImageSelect = async (index, event) => {
    const file = event.target.files?.[0];
    
    if (!file) return;

    console.log('📷 File selected:', {
      name: file.name,
      type: file.type,
      size: file.size
    });

    if (!file.type.match(/^image\/(jpeg|jpg|png|gif|webp|heic)/i)) {
      setError(`Please select a valid image file for ${imageLabels[index]}`);
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      setError(`Image is too large. Please select a smaller image.`);
      return;
    }

    setError('');

    setCompressing(prev => ({
      ...prev,
      images: prev.images.map((val, i) => i === index ? true : val)
    }));

    try {
      const compressedFile = await compressImageFile(file);
      
      const newImages = [...images];
      newImages[index] = compressedFile;
      setImages(newImages);

      const reader = new FileReader();
      
      reader.onloadend = () => {
        const newPreviews = [...previews];
        newPreviews[index] = reader.result;
        setPreviews(newPreviews);

        setCompressing(prev => ({
          ...prev,
          images: prev.images.map((val, i) => i === index ? false : val)
        }));
      };

      reader.onerror = (error) => {
        console.error('❌ FileReader error:', error);
        setError(`Failed to load image ${index + 1}`);
        
        setCompressing(prev => ({
          ...prev,
          images: prev.images.map((val, i) => i === index ? false : val)
        }));
      };

      reader.readAsDataURL(compressedFile);

    } catch (error) {
      console.error('❌ Compression error:', error);
      setError(`Failed to compress image ${index + 1}. Please try again.`);
      
      setCompressing(prev => ({
        ...prev,
        images: prev.images.map((val, i) => i === index ? false : val)
      }));
    }
  };

  // Handle optional charger image
  const handleChargerImageSelect = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.match(/^image\/(jpeg|jpg|png|gif|webp|heic)/i)) {
      setError('Please select a valid image file for charger');
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      setError('Charger image is too large');
      return;
    }

    setError('');
    setCompressing(prev => ({ ...prev, charger: true }));

    try {
      const compressedFile = await compressImageFile(file);
      setBikeChargerImage(compressedFile);

      const reader = new FileReader();
      reader.onloadend = () => {
        setBikeChargerPreview(reader.result);
        setCompressing(prev => ({ ...prev, charger: false }));
      };
      reader.onerror = () => {
        setError('Failed to load charger image');
        setCompressing(prev => ({ ...prev, charger: false }));
      };
      reader.readAsDataURL(compressedFile);

    } catch (error) {
      setError('Failed to compress charger image');
      setCompressing(prev => ({ ...prev, charger: false }));
    }
  };

  // Handle optional helmet image
  const handleHelmetImageSelect = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.match(/^image\/(jpeg|jpg|png|gif|webp|heic)/i)) {
      setError('Please select a valid image file for helmet');
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      setError('Helmet image is too large');
      return;
    }

    setError('');
    setCompressing(prev => ({ ...prev, helmet: true }));

    try {
      const compressedFile = await compressImageFile(file);
      setHelmetImage(compressedFile);

      const reader = new FileReader();
      reader.onloadend = () => {
        setHelmetPreview(reader.result);
        setCompressing(prev => ({ ...prev, helmet: false }));
      };
      reader.onerror = () => {
        setError('Failed to load helmet image');
        setCompressing(prev => ({ ...prev, helmet: false }));
      };
      reader.readAsDataURL(compressedFile);

    } catch (error) {
      setError('Failed to compress helmet image');
      setCompressing(prev => ({ ...prev, helmet: false }));
    }
  };

  const handleRemoveImage = (index) => {
    const newImages = [...images];
    const newPreviews = [...previews];
    
    newImages[index] = null;
    newPreviews[index] = null;
    
    setImages(newImages);
    setPreviews(newPreviews);
    
    if (fileInputRefs[index]?.current) {
      fileInputRefs[index].current.value = '';
    }
  };

  const handleRemoveCharger = () => {
    setBikeChargerImage(null);
    setBikeChargerPreview(null);
    if (chargerInputRef?.current) {
      chargerInputRef.current.value = '';
    }
  };

  const handleRemoveHelmet = () => {
    setHelmetImage(null);
    setHelmetPreview(null);
    if (helmetInputRef?.current) {
      helmetInputRef.current.value = '';
    }
  };

  const handleSubmit = async () => {
    setError('');
    setKmError('');

    if (!validateKilometers(kilometers)) {
      return;
    }

    const missingImages = images.map((img, idx) => img === null ? idx + 1 : null).filter(idx => idx !== null);
    
    if (missingImages.length > 0) {
      setError(`Please upload all 4 bike images. Missing: ${imageLabels[missingImages[0] - 1]}`);
      return;
    }

    try {
      setIsSubmitting(true);
      
      // Create FormData matching backend expectations
      const formData = new FormData();
      
      // Append 4 required bike images with name "images"
      images.forEach((image) => {
        formData.append('images', image);
      });
      
      // Append optional charger image
      if (bikeChargerImage) {
        formData.append('bikeChargerImage', bikeChargerImage);
      }
      
      // Append optional helmet image
      if (helmetImage) {
        formData.append('helmetImage', helmetImage);
      }
      
      // Append kilometer reading
      const kmValue = parseFloat(kilometers);
      if (tripType === 'start') {
        formData.append('startTripKm', kmValue.toString());
      } else if (tripType === 'end') {
        formData.append('endTripKm', kmValue.toString());
      }

      // Call parent component's handler with FormData
      if (tripType === 'start') {
        await onStartTrip(booking.bookingId, formData);
      } else if (tripType === 'end') {
        await onEndTrip(booking.bookingId, formData);
      }
      
      resetModal();
      
    } catch (error) {
      console.error('💥 Submit Error:', error);
      setError(error.message || 'Failed to process. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = () => {
    const hasAllImages = images.every(img => img !== null);
    const hasValidKm = kilometers && !kmError && parseFloat(kilometers) > 0;
    const isNotCompressing = !compressing.images.some(c => c) && !compressing.charger && !compressing.helmet;
    return hasAllImages && hasValidKm && !isSubmitting && isNotCompressing;
  };

  const uploadedCount = images.filter(img => img !== null).length;
  const progress = (uploadedCount / 4) * 100;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in overflow-y-auto">
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-5xl mx-4 overflow-hidden animate-zoom-bounce-in max-h-[95vh] flex flex-col my-8">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-100 opacity-50"></div>
        
        {/* Header */}
        <div className="relative px-4 sm:px-8 py-4 sm:py-6 border-b border-gray-200 bg-white bg-opacity-90">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br ${tripType === 'start' ? 'from-green-500 to-green-600' : 'from-red-500 to-red-600'} rounded-full flex items-center justify-center shadow-lg`}>
                <span className="text-xl sm:text-2xl">{tripType === 'start' ? '🚗' : '🏁'}</span>
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                  {tripType === 'start' ? 'Start Trip' : 'End Trip'}
                </h2>
                <p className="text-xs sm:text-sm text-gray-600">
                  Booking #{booking?.bookingId}
                  {tripType === 'end' && booking?.startTripKm && (
                    <span className="ml-2 text-blue-600 font-semibold">
                      • Start: {booking.startTripKm} KM
                    </span>
                  )}
                </p>
              </div>
            </div>
            <button 
              onClick={handleClose} 
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              disabled={isSubmitting}
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="relative p-4 sm:p-8 overflow-y-auto flex-1">
          <div className="space-y-4 sm:space-y-6">
            
            {/* Kilometer Input */}
            <div className="bg-white rounded-xl p-4 sm:p-6 shadow-lg border border-gray-100">
              <label className="block text-sm font-bold text-gray-900 mb-3">
                📊 Enter Current Kilometer Reading *
              </label>
              
              {tripType === 'end' && booking?.startTripKm && (
                <div className="mb-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-blue-700 font-medium">Start Trip Reading:</span>
                    <span className="text-blue-900 font-bold">{booking.startTripKm} KM</span>
                  </div>
                  <p className="text-xs text-blue-600 mt-1">
                    End reading must be greater than this value
                  </p>
                </div>
              )}
              
              <div className="relative text-stone-400">
                <input
                  type="number"
                  value={kilometers}
                  onChange={handleKilometerChange}
                  placeholder={tripType === 'end' && booking?.startTripKm 
                    ? `Enter value greater than ${booking.startTripKm}` 
                    : "Enter odometer reading (e.g., 12345)"}
                  step="0.1"
                  min="0"
                  className={`w-full px-4 py-3 sm:py-4 border-2 rounded-xl text-base sm:text-lg font-semibold transition-all ${
                    kmError 
                      ? 'border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-200' 
                      : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
                  }`}
                  disabled={isSubmitting}
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm font-medium">
                  KM
                </div>
              </div>
              
              {kmError && (
                <div className="mt-2 flex items-center gap-2 text-red-600 text-xs sm:text-sm">
                  <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <span>{kmError}</span>
                </div>
              )}
              
              {kilometers && !kmError && (
                <div className="mt-2 flex items-center gap-2 text-green-600 text-xs sm:text-sm">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>
                    Valid reading entered
                    {tripType === 'end' && booking?.startTripKm && (
                      <span className="ml-1 text-blue-600">
                        • Distance: {(parseFloat(kilometers) - parseFloat(booking.startTripKm)).toFixed(1)} KM
                      </span>
                    )}
                  </span>
                </div>
              )}
            </div>

            {/* Progress Bar */}
            {uploadedCount > 0 && (
              <div className="bg-white rounded-xl p-4 sm:p-5 shadow-lg border border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs sm:text-sm font-semibold text-gray-700">
                    Required Images Progress
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-blue-600">
                    {uploadedCount}/4 Uploaded
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 sm:h-3 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-indigo-600 h-full rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
            )}

            {/* Required 4 Bike Images Grid */}
            <div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="text-red-500">*</span>
                Required Bike Images (4)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {images.map((image, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 shadow-lg border-2 border-gray-200 hover:border-blue-300 transition-all">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-xs sm:text-sm font-bold text-gray-900 flex items-center gap-2">
                        <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                          {index + 1}
                        </span>
                        {imageLabels[index]}
                      </h4>
                      {image && !compressing.images[index] && (
                        <button
                          onClick={() => handleRemoveImage(index)}
                          className="text-red-500 hover:text-red-700 text-xs font-semibold px-2 py-1 rounded hover:bg-red-50"
                          disabled={isSubmitting}
                          type="button"
                        >
                          Remove
                        </button>
                      )}
                    </div>

                    <div className="relative">
                      {compressing.images[index] ? (
                        <div className="border-2 border-dashed border-blue-500 rounded-lg p-6 text-center bg-blue-50 h-40 flex flex-col items-center justify-center">
                          <svg className="animate-spin h-10 w-10 text-blue-600 mb-2" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <p className="text-sm text-blue-700 font-medium">Compressing...</p>
                        </div>
                      ) : previews[index] ? (
                        <div className="relative rounded-lg overflow-hidden bg-gray-50 border-2 border-green-500">
                          <img 
                            src={previews[index]} 
                            alt={imageLabels[index]}
                            className="w-full h-40 object-cover"
                          />
                          <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full p-1.5 shadow-lg">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </div>
                      ) : (
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-all cursor-pointer bg-gray-50 hover:bg-blue-50 h-40 flex flex-col items-center justify-center">
                          <input
                            ref={fileInputRefs[index]}
                            type="file"
                            accept="image/*"
                            capture="environment"
                            onChange={(e) => handleImageSelect(index, e)}
                            className="hidden"
                            disabled={isSubmitting}
                          />
                          <button
                            onClick={() => fileInputRefs[index].current?.click()}
                            className="w-full h-full flex flex-col items-center justify-center"
                            type="button"
                            disabled={isSubmitting}
                          >
                            <svg className="w-10 h-10 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <p className="text-sm text-gray-600 font-medium">Take Photo</p>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Optional Images Section */}
            <div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="text-green-500">○</span>
                Optional Images
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                
                {/* Charger Image */}
                <div className="bg-white rounded-xl p-4 shadow-lg border-2 border-dashed border-gray-300 hover:border-green-300 transition-all">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-xs sm:text-sm font-bold text-gray-700 flex items-center gap-2">
                      <span className="text-lg">🔌</span>
                      Bike Charger
                    </h4>
                    {bikeChargerImage && !compressing.charger && (
                      <button
                        onClick={handleRemoveCharger}
                        className="text-red-500 hover:text-red-700 text-xs font-semibold px-2 py-1 rounded hover:bg-red-50"
                        disabled={isSubmitting}
                        type="button"
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="relative">
                    {compressing.charger ? (
                      <div className="border-2 border-dashed border-green-400 rounded-lg p-6 text-center bg-green-50 h-32 flex flex-col items-center justify-center">
                        <svg className="animate-spin h-8 w-8 text-green-600 mb-2" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <p className="text-xs text-green-700 font-medium">Compressing...</p>
                      </div>
                    ) : bikeChargerPreview ? (
                      <div className="relative rounded-lg overflow-hidden bg-gray-50 border-2 border-green-400">
                        <img 
                          src={bikeChargerPreview} 
                          alt="Bike Charger"
                          className="w-full h-32 object-cover"
                        />
                        <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full p-1 shadow-lg">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                      </div>
                    ) : (
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-green-400 transition-all cursor-pointer bg-gray-50 hover:bg-green-50 h-32 flex flex-col items-center justify-center">
                        <input
                          ref={chargerInputRef}
                          type="file"
                          accept="image/*"
                          capture="environment"
                          onChange={handleChargerImageSelect}
                          className="hidden"
                          disabled={isSubmitting}
                        />
                        <button
                          onClick={() => chargerInputRef.current?.click()}
                          className="w-full h-full flex flex-col items-center justify-center"
                          type="button"
                          disabled={isSubmitting}
                        >
                          <svg className="w-8 h-8 text-gray-400 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                          <p className="text-xs text-gray-600 font-medium">Add Charger Photo</p>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Helmet Image */}
                <div className="bg-white rounded-xl p-4 shadow-lg border-2 border-dashed border-gray-300 hover:border-green-300 transition-all">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-xs sm:text-sm font-bold text-gray-700 flex items-center gap-2">
                      <span className="text-lg">🪖</span>
                      Helmet
                    </h4>
                    {helmetImage && !compressing.helmet && (
                      <button
                        onClick={handleRemoveHelmet}
                        className="text-red-500 hover:text-red-700 text-xs font-semibold px-2 py-1 rounded hover:bg-red-50"
                        disabled={isSubmitting}
                        type="button"
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="relative">
                    {compressing.helmet ? (
                      <div className="border-2 border-dashed border-green-400 rounded-lg p-6 text-center bg-green-50 h-32 flex flex-col items-center justify-center">
                        <svg className="animate-spin h-8 w-8 text-green-600 mb-2" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <p className="text-xs text-green-700 font-medium">Compressing...</p>
                      </div>
                    ) : helmetPreview ? (
                      <div className="relative rounded-lg overflow-hidden bg-gray-50 border-2 border-green-400">
                        <img 
                          src={helmetPreview} 
                          alt="Helmet"
                          className="w-full h-32 object-cover"
                        />
                        <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full p-1 shadow-lg">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                      </div>
                    ) : (
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-green-400 transition-all cursor-pointer bg-gray-50 hover:bg-green-50 h-32 flex flex-col items-center justify-center">
                        <input
                          ref={helmetInputRef}
                          type="file"
                          accept="image/*"
                          capture="environment"
                          onChange={handleHelmetImageSelect}
                          className="hidden"
                          disabled={isSubmitting}
                        />
                        <button
                          onClick={() => helmetInputRef.current?.click()}
                          className="w-full h-full flex flex-col items-center justify-center"
                          type="button"
                          disabled={isSubmitting}
                        >
                          <svg className="w-8 h-8 text-gray-400 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                          <p className="text-xs text-gray-600 font-medium">Add Helmet Photo</p>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-4 shadow-md">
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  <p className="text-xs sm:text-sm text-red-800 font-medium">{error}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="relative px-4 sm:px-8 py-4 border-t border-gray-200 bg-white bg-opacity-90">
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleClose}
              className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-100 transition-all"
              disabled={isSubmitting}
              type="button"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={!isFormValid()}
              type="button"
              className={`flex-1 px-6 py-3 rounded-xl font-bold transition-all ${
                isFormValid()
                  ? tripType === 'start'
                    ? 'bg-gradient-to-r from-green-600 to-green-700 text-white hover:shadow-xl transform hover:scale-105'
                    : 'bg-gradient-to-r from-red-600 to-red-700 text-white hover:shadow-xl transform hover:scale-105'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </span>
              ) : (
                `${tripType === 'start' ? '🚗 Start Trip' : '🏁 End Trip'}`
              )}
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes zoom-bounce-in {
          0% { transform: scale(0.3); opacity: 0; }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        .animate-zoom-bounce-in {
          animation: zoom-bounce-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default TripManagementModal;
