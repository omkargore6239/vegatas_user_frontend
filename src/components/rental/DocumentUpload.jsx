import React, { useState, useEffect, useRef } from 'react';
import imageCompression from 'browser-image-compression';
import { API_ENDPOINTS, STORAGE_KEYS } from '../../utils/constants';
import {
  CloudArrowUpIcon,
  DocumentIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  ArrowPathIcon,
  ShieldCheckIcon,
  LockClosedIcon,
  PhotoIcon,
  TrashIcon
} from '@heroicons/react/24/outline';

const DocumentUpload = ({ userId }) => {
  const [documents, setDocuments] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [compressing, setCompressing] = useState({
    adhaarFront: false,
    adhaarBack: false,
    drivingLicense: false
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [files, setFiles] = useState({
    adhaarFront: null,
    adhaarBack: null,
    drivingLicense: null
  });
  const [previews, setPreviews] = useState({
    adhaarFront: null,
    adhaarBack: null,
    drivingLicense: null
  });

  const fileInputRefs = {
    adhaarFront: useRef(null),
    adhaarBack: useRef(null),
    drivingLicense: useRef(null)
  };

  const compressImageFile = async (file) => {
    const options = {
      maxSizeMB: 1,
      maxWidthOrHeight: 1920,
      useWebWorker: true,
      initialQuality: 0.8,
      fileType: 'image/jpeg',
    };
    try {
      const compressedFile = await imageCompression(file, options);
      return new File([compressedFile], file.name, {
        type: 'image/jpeg',
        lastModified: Date.now(),
      });
    } catch (error) {
      throw new Error('Failed to compress image');
    }
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) return imagePath;
    let cleanPath = imagePath.replace(/^\/+/, '');
    return `${API_ENDPOINTS.BASE_URL}/${cleanPath}`;
  };

  useEffect(() => {
    if (userId) {
      loadDocuments();
      const interval = setInterval(() => {
        loadDocuments(true);
      }, 30000);
      return () => clearInterval(interval);
    } else {
      setLoading(false);
    }
  }, [userId]);

  const loadDocuments = async (silent = false) => {
    if (!userId) {
      setLoading(false);
      return;
    }
    try {
      if (!silent) setLoading(true);
      const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
      if (!token) {
        setError('Authentication required. Please log in again.');
        setLoading(false);
        return;
      }
      const response = await fetch(`${API_ENDPOINTS.BASE_URL}/api/documents/${userId}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      });
      if (response.status === 404) {
        setDocuments(null);
        setError('');
      } else if (response.ok) {
        const data = await response.json();
        setDocuments(data);
        setError('');
      } else {
        const errorData = await response.json().catch(() => ({ 
          message: `Failed to load documents (${response.status})` 
        }));
        if (!silent) {
          setError(errorData.message || 'Failed to load documents');
        }
      }
    } catch (err) {
      if (!silent) {
        setError('Failed to load documents. Please try again.');
      }
    } finally {
      if (!silent) setLoading(false);
    }
  };

  const areAllDocumentsVerified = () => {
    if (!documents) return false;
    const statuses = [
      documents.adhaarFrontStatus?.toUpperCase(),
      documents.adhaarBackStatus?.toUpperCase(),
      documents.drivingLicenseStatus?.toUpperCase()
    ];
    return statuses.every(status => status === 'VERIFIED');
  };

  const hasRejectedDocuments = () => {
    if (!documents) return false;
    const statuses = [
      documents.adhaarFrontStatus?.toUpperCase(),
      documents.adhaarBackStatus?.toUpperCase(),
      documents.drivingLicenseStatus?.toUpperCase()
    ];
    return statuses.some(status => status === 'REJECTED');
  };

  const getRejectedDocuments = () => {
    if (!documents) return [];
    const rejected = [];
    if (documents.adhaarFrontStatus?.toUpperCase() === 'REJECTED') rejected.push('adhaarFront');
    if (documents.adhaarBackStatus?.toUpperCase() === 'REJECTED') rejected.push('adhaarBack');
    if (documents.drivingLicenseStatus?.toUpperCase() === 'REJECTED') rejected.push('drivingLicense');
    return rejected;
  };

  const canUploadDocuments = () => {
    return !documents || hasRejectedDocuments();
  };

  const handleFileChange = async (e, docType) => {
    const file = e.target.files[0];
    if (!file) return;
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/heic'];
    if (!validTypes.includes(file.type.toLowerCase())) {
      setError('Please upload an image file (JPG, PNG, WEBP, HEIC)');
      return;
    }
    setError('');
    try {
      setCompressing(prev => ({ ...prev, [docType]: true }));
      const compressedFile = await compressImageFile(file);
      setFiles(prev => ({ ...prev, [docType]: compressedFile }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviews(prev => ({ ...prev, [docType]: reader.result }));
        setCompressing(prev => ({ ...prev, [docType]: false }));
      };
      reader.onerror = () => {
        setError(`Failed to load ${docType} preview`);
        setCompressing(prev => ({ ...prev, [docType]: false }));
      };
      reader.readAsDataURL(compressedFile);
    } catch (err) {
      setError(`Failed to process ${docType}. Please try another file.`);
      setCompressing(prev => ({ ...prev, [docType]: false }));
    }
  };

  const handleRemoveFile = (docType) => {
    setFiles(prev => ({ ...prev, [docType]: null }));
    setPreviews(prev => ({ ...prev, [docType]: null }));
    if (fileInputRefs[docType]?.current) {
      fileInputRefs[docType].current.value = '';
    }
  };

  const handleUpload = async () => {
    if (!files.adhaarFront || !files.adhaarBack || !files.drivingLicense) {
      setError('Please upload all three required documents');
      return;
    }
    if (!userId) {
      setError('User ID not found. Please refresh the page.');
      return;
    }
    try {
      setUploading(true);
      setError('');
      setSuccess('');
      const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
      if (!token) {
        throw new Error('Authentication token not found. Please log in again.');
      }
      const formData = new FormData();
      formData.append('userId', userId.toString());
      formData.append('adhaarFront', files.adhaarFront);
      formData.append('adhaarBack', files.adhaarBack);
      formData.append('drivingLicense', files.drivingLicense);
      const response = await fetch(`${API_ENDPOINTS.BASE_URL}/api/documents/upload-files`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ 
          message: `Upload failed (${response.status})` 
        }));
        throw new Error(errorData.message || `Upload failed with status ${response.status}`);
      }
      await response.json();
      setSuccess('✅ Documents uploaded successfully! Our team will review them within 24-48 hours.');
      setDocuments(null); // Clear old state, force reload
      setFiles({ adhaarFront: null, adhaarBack: null, drivingLicense: null });
      setPreviews({ adhaarFront: null, adhaarBack: null, drivingLicense: null });
      Object.keys(fileInputRefs).forEach(key => {
        if (fileInputRefs[key]?.current) {
          fileInputRefs[key].current.value = '';
        }
      });
      setTimeout(() => setSuccess(''), 8000);
      setTimeout(() => loadDocuments(), 1000);
    } catch (err) {
      setError(err.message || 'Failed to upload documents. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusUpper = status?.toUpperCase();
    switch (statusUpper) {
      case 'VERIFIED':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <CheckCircleIcon className="h-4 w-4 mr-1" />
            Verified
          </span>
        );
      case 'REJECTED':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            <XCircleIcon className="h-4 w-4 mr-1" />
            Rejected
          </span>
        );
      case 'PENDING':
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            <ExclamationTriangleIcon className="h-4 w-4 mr-1" />
            Pending Review
          </span>
        );
    }
  };

  const isUploadButtonEnabled = () => {
    const hasAllFiles = files.adhaarFront && files.adhaarBack && files.drivingLicense;
    const isNotCompressing = !Object.values(compressing).some(c => c);
    return hasAllFiles && !uploading && isNotCompressing;
  };

  const DocumentUploadCard = ({ docType, label, isRejected }) => {
    const hasFile = !!files[docType];
    const hasPreview = !!previews[docType];
    const isCompressing = compressing[docType];
    return (
      <div className={`relative border-2 rounded-xl p-4 transition-all ${
        isRejected 
          ? 'border-red-300 bg-red-50 shadow-red-100 shadow-lg' 
          : hasFile 
          ? 'border-green-300 bg-green-50 shadow-green-100 shadow-lg'
          : 'border-gray-200 bg-white hover:border-indigo-400 hover:shadow-md'
      }`}>
        <label className="block text-sm font-bold text-gray-800 mb-3">
          {label} <span className="text-red-500">*</span>
          {isRejected && (
            <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-200 text-red-800">
              Rejected - Please re-upload
            </span>
          )}
        </label>
        <div className="relative">
          <input
            ref={fileInputRefs[docType]}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={(e) => handleFileChange(e, docType)}
            className="hidden"
            disabled={uploading || isCompressing}
          />
          {isCompressing ? (
            <div className="border-2 border-dashed border-blue-500 rounded-lg p-6 text-center bg-blue-50 h-48 flex flex-col items-center justify-center">
              <ArrowPathIcon className="h-10 w-10 text-blue-600 mb-2 animate-spin" />
              <p className="text-sm text-blue-700 font-medium">Compressing...</p>
              <p className="text-xs text-blue-500 mt-1">Please wait</p>
            </div>
          ) : hasPreview ? (
            <div className="relative group rounded-lg overflow-hidden bg-gray-50 border-2 border-green-500">
              <img 
                src={previews[docType]} 
                alt={label}
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => handleRemoveFile(docType)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity px-4 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 flex items-center"
                  disabled={uploading}
                >
                  <TrashIcon className="h-5 w-5 mr-2" />
                  Remove & Replace
                </button>
              </div>
              <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full p-1">
                <CheckCircleIcon className="w-5 h-5" />
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRefs[docType].current?.click()}
              disabled={uploading || isCompressing}
              className={`w-full border-2 border-dashed rounded-lg p-6 text-center transition-all cursor-pointer h-48 flex flex-col items-center justify-center ${
                uploading || isCompressing
                  ? 'border-gray-300 cursor-not-allowed opacity-50 bg-gray-50' 
                  : isRejected
                  ? 'border-red-400 hover:border-red-600 hover:bg-red-100'
                  : 'border-gray-300 hover:border-indigo-500 hover:bg-indigo-50'
              }`}
            >
              <PhotoIcon className={`h-12 w-12 mb-3 ${isRejected ? 'text-red-400' : 'text-gray-400'}`} />
              <p className="text-sm font-semibold text-gray-700 mb-1">
                {isRejected ? 'Upload New Image' : 'Take Photo'}
              </p>
              <p className="text-xs text-gray-500">JPG, PNG, WEBP, HEIC</p>
              <p className="text-xs text-gray-400 mt-1">Unlimited size • Auto-compressed</p>
            </button>
          )}
        </div>
        {hasFile && !isCompressing && (
          <div className="mt-3 p-2 bg-green-100 border border-green-300 rounded-lg">
            <p className="text-xs text-green-800 font-medium flex items-center justify-between">
              <span className="flex items-center truncate">
                <CheckCircleIcon className="h-4 w-4 mr-1 flex-shrink-0" />
                <span className="truncate">{files[docType].name}</span>
              </span>
              <span className="font-bold ml-2 flex-shrink-0">
                {(files[docType].size / 1024 / 1024).toFixed(2)}MB
              </span>
            </p>
          </div>
        )}
      </div>
    );
  };

  const DocumentImage = ({ url, alt, status }) => {
    const [imageError, setImageError] = useState(false);
    const imageUrl = url ? getImageUrl(url) : null;
    if (!imageUrl || imageError) {
      return (
        <div className="w-full h-32 flex items-center justify-center bg-gray-100 rounded-lg">
          <div className="text-center">
            <DocumentIcon className="h-8 w-8 text-gray-400 mx-auto mb-1" />
            <p className="text-xs text-gray-500">
              {imageError ? 'Failed to load' : 'No image'}
            </p>
          </div>
        </div>
      );
    }
    return (
      <img 
        src={imageUrl}
        alt={alt}
        className={`w-full h-32 object-cover rounded-lg border-2 ${
          status === 'VERIFIED' ? 'border-green-300' : 'border-gray-200'
        }`}
        crossOrigin="anonymous"
        onError={() => setImageError(true)}
      />
    );
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <div className="flex items-center justify-center py-12">
          <ArrowPathIcon className="h-8 w-8 text-indigo-600 animate-spin" />
          <span className="ml-3 text-gray-600 font-medium">Loading documents...</span>
        </div>
      </div>
    );
  }

  if (!userId) {
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <div className="flex items-center justify-center py-12">
          <ExclamationTriangleIcon className="h-8 w-8 text-yellow-500" />
          <span className="ml-3 text-gray-600">User ID not found. Please refresh the page.</span>
        </div>
      </div>
    );
  }

  if (areAllDocumentsVerified()) {
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 flex items-center">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
              <ShieldCheckIcon className="h-6 w-6 text-green-600" />
            </div>
            Document Verification
          </h2>
        </div>
        <div className="mb-6 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-500 rounded-xl p-6 shadow-lg">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <CheckCircleIcon className="h-12 w-12 text-green-600" />
            </div>
            <div className="ml-4 flex-1">
              <h3 className="text-lg font-bold text-green-900 mb-2">🎉 All Documents Verified!</h3>
              <p className="text-sm text-green-800 mb-3">
                Congratulations! Your documents have been successfully verified by our admin team. 
                You can now proceed with bike rentals and other services.
              </p>
              <div className="flex items-center space-x-2">
                <LockClosedIcon className="h-4 w-4 text-green-600" />
                <span className="text-xs text-green-700 font-medium">Your documents are secured and verified</span>
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Verified Documents</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border-2 border-green-200 bg-green-50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-700">Aadhaar Front</span>
                {getStatusBadge(documents.adhaarFrontStatus)}
              </div>
              <DocumentImage 
                url={documents.adhaarFrontUrl}
                alt="Aadhaar Front"
                status={documents.adhaarFrontStatus}
              />
            </div>
            <div className="border-2 border-green-200 bg-green-50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-700">Aadhaar Back</span>
                {getStatusBadge(documents.adhaarBackStatus)}
              </div>
              <DocumentImage 
                url={documents.adhaarBackUrl}
                alt="Aadhaar Back"
                status={documents.adhaarBackStatus}
              />
            </div>
            <div className="border-2 border-green-200 bg-green-50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-700">Driving License</span>
                {getStatusBadge(documents.drivingLicenseStatus)}
              </div>
              <DocumentImage 
                url={documents.drivingLicenseUrl}
                alt="Driving License"
                status={documents.drivingLicenseStatus}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }
  const uploadedCount = Object.values(files).filter(f => f !== null).length;
  const progress = (uploadedCount / 3) * 100;
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900 flex items-center">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
            <DocumentIcon className="h-6 w-6 text-blue-600" />
          </div>
          Document Verification
        </h2>
      </div>
      {error && (
        <div className="mb-6 bg-red-50 border-l-4 border-red-500 rounded-xl p-4 shadow-lg animate-shake">
          <div className="flex items-start">
            <ExclamationTriangleIcon className="h-6 w-6 text-red-500 mr-3 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="text-sm font-bold text-red-800 mb-1">Error</h3>
              <p className="text-sm text-red-700">{error}</p>
            </div>
            <button onClick={() => setError('')} className="text-red-400 hover:text-red-600 transition">
              <XCircleIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
      {success && (
        <div className="mb-6 bg-green-50 border-l-4 border-green-500 rounded-xl p-4 shadow-lg animate-slideIn">
          <div className="flex items-start">
            <CheckCircleIcon className="h-6 w-6 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="text-sm font-bold text-green-800 mb-1">Success</h3>
              <p className="text-sm text-green-700">{success}</p>
            </div>
            <button onClick={() => setSuccess('')} className="text-green-400 hover:text-green-600 transition">
              <XCircleIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
      {hasRejectedDocuments() && (
        <div className="mb-6 bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-400 rounded-xl p-6 shadow-lg">
          <div className="flex items-start">
            <XCircleIcon className="h-8 w-8 text-red-500 mr-4 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="text-lg font-bold text-red-900 mb-2">⚠️ Documents Rejected</h3>
              <p className="text-sm text-red-800 mb-3">
                Some documents were rejected by our verification team. Please upload new, clear images below.
              </p>
              <div className="bg-white border border-red-200 rounded-lg p-3">
                <p className="text-xs font-bold text-red-900 mb-2">Rejected Documents:</p>
                <ul className="space-y-1">
                  {getRejectedDocuments().includes('adhaarFront') && (
                    <li className="text-xs text-red-800 flex items-center">
                      <XCircleIcon className="h-4 w-4 mr-2 text-red-500" />
                      Aadhaar Card (Front)
                    </li>
                  )}
                  {getRejectedDocuments().includes('adhaarBack') && (
                    <li className="text-xs text-red-800 flex items-center">
                      <XCircleIcon className="h-4 w-4 mr-2 text-red-500" />
                      Aadhaar Card (Back)
                    </li>
                  )}
                  {getRejectedDocuments().includes('drivingLicense') && (
                    <li className="text-xs text-red-800 flex items-center">
                      <XCircleIcon className="h-4 w-4 mr-2 text-red-500" />
                      Driving License
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
      {documents && !areAllDocumentsVerified() && !hasRejectedDocuments() && (
        <div className="mb-8 space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">📋 Current Document Status</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border border-yellow-200 bg-yellow-50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-700">Aadhaar Front</span>
                {getStatusBadge(documents.adhaarFrontStatus)}
              </div>
              <DocumentImage 
                url={documents.adhaarFrontUrl}
                alt="Aadhaar Front"
                status={documents.adhaarFrontStatus}
              />
            </div>
            <div className="border border-yellow-200 bg-yellow-50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-700">Aadhaar Back</span>
                {getStatusBadge(documents.adhaarBackStatus)}
              </div>
              <DocumentImage 
                url={documents.adhaarBackUrl}
                alt="Aadhaar Back"
                status={documents.adhaarBackStatus}
              />
            </div>
            <div className="border border-yellow-200 bg-yellow-50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-700">Driving License</span>
                {getStatusBadge(documents.drivingLicenseStatus)}
              </div>
              <DocumentImage 
                url={documents.drivingLicenseUrl}
                alt="Driving License"
                status={documents.drivingLicenseStatus}
              />
            </div>
          </div>
        </div>
      )}
      {canUploadDocuments() && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <span className="text-xl">📸</span>
              {documents ? 'Re-upload Documents' : 'Upload Documents'}
            </h3>
          </div>
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
            <h4 className="text-sm font-bold text-blue-900 mb-2">📋 Upload Instructions</h4>
            <ul className="space-y-1 text-xs text-blue-800">
              <li className="flex items-start gap-2">
                <span className="mt-0.5">✓</span>
                <span><strong>No size limit</strong> - Upload any size image (auto-compressed to 1MB)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5">✓</span>
                <span>Supported formats: <strong>JPG, PNG, WEBP, HEIC</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5">✓</span>
                <span>Ensure images are <strong>clear and readable</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5">✓</span>
                <span>Hover over uploaded images to <strong>remove & replace</strong></span>
              </li>
            </ul>
          </div>
          {uploadedCount > 0 && (
            <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-gray-700">Upload Progress</span>
                <span className="text-sm font-bold text-blue-600">{uploadedCount}/3 Documents</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-indigo-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <DocumentUploadCard 
              docType="adhaarFront"
              label="Aadhaar Card (Front)"
              isRejected={getRejectedDocuments().includes('adhaarFront')}
            />
            <DocumentUploadCard 
              docType="adhaarBack"
              label="Aadhaar Card (Back)"
              isRejected={getRejectedDocuments().includes('adhaarBack')}
            />
            <DocumentUploadCard 
              docType="drivingLicense"
              label="Driving License"
              isRejected={getRejectedDocuments().includes('drivingLicense')}
            />
          </div>
          <button
            onClick={handleUpload}
            disabled={!isUploadButtonEnabled()}
            type="button"
            className={`w-full flex items-center justify-center px-6 py-4 rounded-xl transition-all font-bold text-lg shadow-lg ${
              isUploadButtonEnabled()
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 shadow-indigo-200 cursor-pointer transform hover:scale-[1.02]'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-60'
            }`}
          >
            {uploading ? (
              <>
                <ArrowPathIcon className="h-6 w-6 mr-2 animate-spin" />
                Uploading Documents...
              </>
            ) : Object.values(compressing).some(c => c) ? (
              <>
                <ArrowPathIcon className="h-6 w-6 mr-2 animate-spin" />
                Compressing Images...
              </>
            ) : !isUploadButtonEnabled() ? (
              <>
                <LockClosedIcon className="h-6 w-6 mr-2" />
                Select All 3 Documents to Continue
              </>
            ) : (
              <>
                <CloudArrowUpIcon className="h-6 w-6 mr-2" />
                Submit All Documents for Verification
              </>
            )}
          </button>
        </div>
      )}
      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-shake {
          animation: shake 0.5s ease-out;
        }
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default DocumentUpload;
