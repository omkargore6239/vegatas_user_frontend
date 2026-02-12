import React, { useState, useEffect } from "react";
import axios from "axios";
import OwnerDetails from "./OwnerDetails";
import BikeDetails from "./BikeDetails";
import BikeImages from "./BikeImages";
import Toast from "../../components/errorhandeling/Toast";
import { STORAGE_KEYS } from "../../utils/constants";

const SellPage = () => {
  const [step, setStep] = useState(1);
  const [animating, setAnimating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState(null);
  const [errors, setErrors] = useState({});
  const [yearsList, setYearsList] = useState([]); // For active years

  const [formData, setFormData] = useState({
    name: "",
    mobileNumber: "",
    alternativeMobileNumber: "",
    email: "",
    address: "",
    city: "",
    pincode: "",
    vehicleType: "",
    bikeCategory: "",
    bikeBrand: "",
    bikeModel: "",
    registrationNumber: "",
    bikeColor: "",
    manufactureYear: "",
    numberOfOwners: "",
    odometerReading: "",
    sellingPrice: "",
    bikeCondition: "",
    frontPhoto: null,
    backPhoto: null,
    leftPhoto: null,
    rightPhoto: null,
  });

  useEffect(() => {
    async function fetchYears() {
      try {
        const resp = await axios.get(
          `${import.meta.env.VITE_BASE_URL}/api/years/active`
        );
        let loadedYears = resp.data?.data || [];
        if (!Array.isArray(loadedYears)) loadedYears = [];
        setYearsList(loadedYears);
      } catch (e) {
        setYearsList([]);
        console.error("Failed to load years.", e);
      }
    }
    fetchYears();
  }, []);

  const showToast = (message, type = "error") => setToast({ message, type });
  const closeToast = () => setToast(null);

  const validateField = (name, value) => {
    let error = "";
    switch (name) {
      case "name":
        if (!value.trim()) error = "Name is required";
        else if (value.trim().length < 2)
          error = "Name must be at least 2 characters";
        break;
      case "mobileNumber":
        if (!value.trim()) error = "Mobile number is required";
        else if (!/^[6-9]\d{9}$/.test(value))
          error = "Enter a valid 10-digit mobile number";
        break;
      case "alternativeMobileNumber":
        if (value && !/^[6-9]\d{9}$/.test(value))
          error = "Enter a valid 10-digit mobile number";
        break;
      case "email":
        if (!value.trim()) error = "Email is required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          error = "Enter a valid email address";
        break;
      case "address":
        if (!value.trim()) error = "Address is required";
        else if (value.trim().length < 10)
          error = "Please provide a complete address";
        break;
      case "city":
        if (!value.trim()) error = "City is required";
        break;
      case "pincode":
        if (!value.trim()) error = "Pincode is required";
        else if (!/^\d{6}$/.test(value)) error = "Pincode must be 6 digits";
        break;
      case "vehicleType":
        if (!value || isNaN(parseInt(value, 10)))
          error = "Please select a valid vehicle type";
        break;
      case "bikeCategory":
        if (!value) error = "Please select a bike category";
        break;
      case "bikeBrand":
        if (!value) error = "Please select a bike brand";
        break;
      case "bikeModel":
        if (!value) error = "Bike model is required";
        break;
      case "registrationNumber":
        if (!value.trim()) error = "Registration number is required";
        else if (value.trim().length < 6)
          error = "Enter a valid registration number";
        break;
      case "bikeColor":
        if (!value.trim()) error = "Bike color is required";
        break;
      case "manufactureYear":
        if (!value) error = "Please select manufacture year";
        break;
      case "numberOfOwners":
        if (!value) error = "Please select number of owners";
        break;
      case "odometerReading":
        if (!value) error = "Odometer reading is required";
        else if (parseInt(value) < 0)
          error = "Odometer reading must be positive";
        break;
      case "sellingPrice":
        if (!value) error = "Selling price is required";
        else if (parseInt(value) <= 0)
          error = "Selling price must be greater than 0";
        break;
      case "bikeCondition":
        if (!value) error = "Please select bike condition";
        break;
      default:
        break;
    }
    return error;
  };

  const validateStep = () => {
    const newErrors = {};
    let fieldsToValidate = [];
    if (step === 1) {
      fieldsToValidate = [
        "name",
        "mobileNumber",
        "email",
        "address",
        "city",
        "pincode",
      ];
    } else if (step === 2) {
      fieldsToValidate = [
        "vehicleType",
        "bikeCategory",
        "bikeBrand",
        "bikeModel",
        "registrationNumber",
        "bikeColor",
        "manufactureYear",
        "numberOfOwners",
        "odometerReading",
        "sellingPrice",
        "bikeCondition",
      ];
    } else if (step === 3) {
      const hasImage =
        formData.frontPhoto ||
        formData.backPhoto ||
        formData.leftPhoto ||
        formData.rightPhoto;
      if (!hasImage) {
        showToast("Please upload at least one bike image", "warning");
        return false;
      }
      const images = [
        { file: formData.frontPhoto, name: "Front Photo" },
        { file: formData.backPhoto, name: "Back Photo" },
        { file: formData.leftPhoto, name: "Left Photo" },
        { file: formData.rightPhoto, name: "Right Photo" },
      ];
      for (const img of images) {
        if (img.file) {
          const error = validateImage(img.file);
          if (error) {
            showToast(`${img.name}: ${error}`, "error");
            return false;
          }
        }
      }
      return true;
    }
    fieldsToValidate.forEach((field) => {
      const error = validateField(field, formData[field]);
      if (error) newErrors[field] = error;
    });
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      const firstError = Object.values(newErrors)[0];
      showToast(firstError, "error");
      return false;
    }
    return true;
  };

  const nextStep = () => {
    if (!validateStep()) return;
    setErrors({});
    setAnimating(true);
    setTimeout(() => {
      setStep(step + 1);
      setAnimating(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 300);
  };

  const prevStep = () => {
    setErrors({});
    setAnimating(true);
    setTimeout(() => {
      setStep(step - 1);
      setAnimating(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 300);
  };

  const validateImage = (file) => {
    if (!file) return null;
    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/gif",
      "image/bmp",
    ];
    const maxSize = 5 * 1024 * 1024;
    if (!allowedTypes.includes(file.type))
      return "Please upload only JPEG, PNG, GIF, or BMP images";
    if (file.size > maxSize) return "Image size must be less than 5MB";
    return null;
  };

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleBlur = (name, value) => {
    const error = validateField(name, value);
    if (error) setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleFieldBlur = (e) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    if (error) setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const submitForm = async () => {
    if (!validateStep()) return;
    try {
      setIsSubmitting(true);
      const yearId = parseInt(formData.manufactureYear);
      if (!yearId || isNaN(yearId)) {
        showToast("Please select a valid manufacture year", "error");
        setIsSubmitting(false);
        return;
      }
      if (!formData.vehicleType || isNaN(parseInt(formData.vehicleType, 10))) {
        showToast("Please select a valid Vehicle Type.", "error");
        setIsSubmitting(false);
        return;
      }

      const categoryId = parseInt(formData.bikeCategory) || 1;
      const brandId = parseInt(formData.bikeBrand) || 1;
      const modelId = parseInt(formData.bikeModel) || 1;

      const requestDTO = {
        sellerDetail: {
          name: formData.name.trim(),
          contactNumber: formData.mobileNumber.trim(),
          alternateContactNumber:
            formData.alternativeMobileNumber?.trim() || "",
          email: formData.email.trim(),
          address: formData.address.trim(),
          city: formData.city.trim(),
          pincode: formData.pincode.trim(),
        },
        bikeSale: {
          vehicleId: parseInt(formData.vehicleType, 10),
          categoryId,
          brandId,
          modelId,
          yearId,
          color: formData.bikeColor.trim(),
          registrationNumber: formData.registrationNumber.trim().toUpperCase(),
          numberOfOwner: parseInt(formData.numberOfOwners) || 1,
          kmsDriven: parseInt(formData.odometerReading) || 0,
          price: parseFloat(formData.sellingPrice) || 0,
          sellingPrice: parseFloat(formData.sellingPrice) || 0,
          bikeCondition: formData.bikeCondition.trim(),
          name: formData.name.trim(),
          email: formData.email.trim(),
          contactNumber: formData.mobileNumber.trim(),
          alternateContactNumber:
            formData.alternativeMobileNumber?.trim() || "",
          city: formData.city.trim(),
          pincode: formData.pincode.trim(),
          address: formData.address.trim(),
        },
        bikeImages: {},
      };

      const formDataToSend = new FormData();
      formDataToSend.append(
        "requestDTO",
        new Blob([JSON.stringify(requestDTO)], { type: "application/json" })
      );
      if (formData.frontPhoto)
        formDataToSend.append(
          "front_image",
          formData.frontPhoto,
          formData.frontPhoto.name
        );
      if (formData.backPhoto)
        formDataToSend.append(
          "back_image",
          formData.backPhoto,
          formData.backPhoto.name
        );
      if (formData.leftPhoto)
        formDataToSend.append(
          "left_image",
          formData.leftPhoto,
          formData.leftPhoto.name
        );
      if (formData.rightPhoto)
        formDataToSend.append(
          "right_image",
          formData.rightPhoto,
          formData.rightPhoto.name
        );

      const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
      if (!token) {
        showToast("You must be logged in to sell a bike", "error");
        setIsSubmitting(false);
        return;
      }

      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/api/bike-sales/sell`,
        formDataToSend,
        {
          timeout: 60000,
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.data.success) {
        showToast(
          "🎉 Bike listed successfully! You'll be contacted soon.",
          "success"
        );
        setTimeout(() => {
          setFormData({
            name: "",
            mobileNumber: "",
            alternativeMobileNumber: "",
            email: "",
            address: "",
            city: "",
            pincode: "",
            vehicleType: "",
            bikeCategory: "",
            bikeBrand: "",
            bikeModel: "",
            registrationNumber: "",
            bikeColor: "",
            manufactureYear: "",
            numberOfOwners: "",
            odometerReading: "",
            sellingPrice: "",
            bikeCondition: "",
            frontPhoto: null,
            backPhoto: null,
            leftPhoto: null,
            rightPhoto: null,
          });
          setStep(1);
        }, 2000);
      } else {
        showToast(
          response.data.message || "Submission completed with warnings",
          "warning"
        );
      }
    } catch (error) {
      console.error("❌ Submission error:", error);

      if (error.response) {
        const { status, data } = error.response;
        let errorMessage = "An error occurred while submitting your listing";
        if (data?.message) errorMessage = data.message;
        if (status === 500) {
          if (errorMessage.toLowerCase().includes("image")) {
            showToast(
              "Image validation failed. Please check your images and try again.",
              "error"
            );
          } else if (errorMessage.toLowerCase().includes("brand")) {
            showToast("Please select a valid bike brand", "error");
          } else if (errorMessage.toLowerCase().includes("category")) {
            showToast("Please select a valid bike category", "error");
          } else {
            showToast(errorMessage, "error");
          }
        } else if (status === 400) {
          showToast("Invalid form data. Please check all fields.", "error");
        } else {
          showToast(errorMessage, "error");
        }
      } else if (error.request) {
        showToast(
          "Network error. Please check your internet connection.",
          "error"
        );
      } else {
        showToast("An unexpected error occurred. Please try again.", "error");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <OwnerDetails
            formData={formData}
            onChange={handleFieldChange}
            onBlur={handleFieldBlur}
            errors={errors}
            nextStep={nextStep}
          />
        );
      case 2:
        return (
          <BikeDetails
            formData={formData}
            setFormData={setFormData}
            handleBlur={handleBlur}
            errors={errors}
            nextStep={nextStep}
            prevStep={prevStep}
            yearsList={yearsList}
          />
        );
      case 3:
        return (
          <BikeImages
            formData={formData}
            setFormData={setFormData}
            prevStep={prevStep}
            submitForm={submitForm}
            isSubmitting={isSubmitting}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={closeToast} />
      )}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-10 mb-8 border border-gray-100">
            <div className="relative">{/* Step progress UI if any */}</div>
            <div className="p-6 sm:p-10 lg:p-14">{renderStepContent()}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellPage;