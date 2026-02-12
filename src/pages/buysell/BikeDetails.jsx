import React, { useState, useEffect } from "react";
import {
  getActiveCategories,
  getActiveBrands,
  getModelsByBrand,
} from "../../services/buySell";

// InputField moved outside to prevent re-creation
const InputField = ({
  label,
  name,
  type = "text",
  placeholder,
  required,
  maxLength,
  icon,
  className = "",
  value,
  onChange,
  onBlur,
  errors,
}) => (
  <div className={className}>
    <label className="block text-sm font-bold text-gray-700 mb-2">
      {required && <span className="text-red-600 text-lg mr-1">*</span>}
      {label}
    </label>
    <div className="relative">
      {icon && (
        <span className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-700 font-bold text-lg">
          {icon}
        </span>
      )}
      <input
        type={type}
        name={name}
        value={value || ""}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        maxLength={maxLength}
        min={type === "number" ? "0" : undefined}
        autoComplete="off"
        className={`
          w-full ${
            icon ? "pl-12 pr-5" : "px-5"
          } py-4 text-base border-2 rounded-xl
          transition-all duration-200 outline-none text-gray-900 placeholder-gray-400
          ${
            errors?.[name]
              ? "border-red-500 bg-red-50 focus:ring-4 focus:ring-red-100 focus:border-red-500"
              : "border-gray-300 hover:border-gray-400 focus:ring-4 focus:ring-blue-100 focus:border-blue-500"
          }
        `}
      />
      {errors?.[name] && (
        <div className="absolute right-5 top-1/2 transform -translate-y-1/2">
          <svg
            className="w-5 h-5 text-red-500"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      )}
    </div>
    {errors?.[name] && (
      <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
            clipRule="evenodd"
          />
        </svg>
        {errors[name]}
      </p>
    )}
  </div>
);

// SelectField moved outside to prevent re-creation
const SelectField = ({
  label,
  name,
  options,
  required,
  className = "",
  isLoading = false,
  value,
  onChange,
  onBlur,
  errors,
  disabled,
}) => (
  <div className={className}>
    <label className="block text-sm font-bold text-gray-700 mb-2">
      {required && <span className="text-red-600 text-lg mr-1">*</span>}
      {label}
    </label>
    <div className="relative">
      <select
        name={name}
        value={value || ""}
        onChange={onChange}
        onBlur={onBlur}
        disabled={disabled || isLoading}
        className={`
          w-full px-5 py-4 text-base border-2 rounded-xl
          transition-all duration-200 outline-none text-gray-900 bg-white cursor-pointer
          ${disabled || isLoading ? "opacity-50 cursor-not-allowed" : ""}
          ${
            errors?.[name]
              ? "border-red-500 bg-red-50 focus:ring-4 focus:ring-red-100 focus:border-red-500"
              : "border-gray-300 hover:border-gray-400 focus:ring-4 focus:ring-blue-100 focus:border-blue-500"
          }
        `}
      >
        {options.map((option, index) => (
          <option key={`${option.value}-${index}`} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {isLoading && (
        <div className="absolute right-12 top-1/2 transform -translate-y-1/2">
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
        </div>
      )}
    </div>
    {errors?.[name] && (
      <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
            clipRule="evenodd"
          />
        </svg>
        {errors[name]}
      </p>
    )}
  </div>
);

const BikeDetails = ({
  formData,
  setFormData,
  handleBlur,
  errors,
  nextStep,
  prevStep,
}) => {
  const [vehicleTypes, setVehicleTypes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [models, setModels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modelsLoading, setModelsLoading] = useState(false);
  const [apiError, setApiError] = useState(null);
  const [years, setYears] = useState([]);
  const [yearsLoading, setYearsLoading] = useState(true);
  const [vehicleTypesLoading, setVehicleTypesLoading] = useState(true);

  useEffect(() => {
    const fetchInitialData = async () => {
      setLoading(true);
      setApiError(null);

      try {
        // Fetch vehicle types
        const vehicleTypesResponse = await fetch(
          "http://localhost:8081/api/vehicle-types/active"
        );
        const vehicleTypesResult = await vehicleTypesResponse.json();
        if (Array.isArray(vehicleTypesResult)) {
          setVehicleTypes(vehicleTypesResult);
        } else {
          setVehicleTypes([]);
        }
      } catch (error) {
        console.error("Error fetching vehicle types:", error);
        setVehicleTypes([]);
        setApiError(
          "Failed to load vehicle types, categories, and brands. Please refresh the page."
        );
      } finally {
        setVehicleTypesLoading(false);
      }

      try {
        const [categoriesResponse, brandsResponse] = await Promise.all([
          getActiveCategories(),
          getActiveBrands(),
        ]);

        if (categoriesResponse.success && categoriesResponse.data) {
          setCategories(categoriesResponse.data);
        }
        if (brandsResponse.success && brandsResponse.data) {
          setBrands(brandsResponse.data);
        }
      } catch (error) {
        console.error("Error fetching categories or brands:", error);
        setApiError(
          "Failed to load categories and brands. Please refresh the page."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  useEffect(() => {
    const fetchYears = async () => {
      setYearsLoading(true);
      try {
        const response = await fetch(
          `${import.meta.env.VITE_BASE_URL}/api/years/active`
        );
        const result = await response.json();
        if (result.success && result.data) {
          setYears(result.data);
        } else {
          setYears([]);
        }
      } catch (error) {
        setYears([]);
      } finally {
        setYearsLoading(false);
      }
    };
    fetchYears();
  }, []);

  useEffect(() => {
    const fetchModels = async () => {
      const brandId = formData?.bikeBrand;

      if (!brandId || brandId === "") {
        setModels([]);
        return;
      }

      setModelsLoading(true);
      try {
        const response = await getModelsByBrand(brandId);
        if (response.success && response.data) {
          setModels(response.data);
        } else {
          setModels([]);
        }
      } catch (error) {
        console.error("Error fetching models:", error);
        setModels([]);
      } finally {
        setModelsLoading(false);
      }
    };

    fetchModels();
  }, [formData?.bikeBrand]);

  const handleChange = React.useCallback(
    (e) => {
      const { name, value } = e.target;

      setFormData((prevFormData) => {
        const newState = { ...prevFormData, [name]: value };

        if (name === "bikeBrand") {
          newState.bikeModel = "";
        }
        if (name === "vehicleType") {
          newState.bikeCategory = "";
        }

        return newState;
      });
    },
    [setFormData]
  );

  const handleFieldBlur = React.useCallback(
    (e) => {
      const { name, value } = e.target;
      if (typeof handleBlur === "function") {
        handleBlur(name, value);
      }
    },
    [handleBlur]
  );

  const getCategoryEmoji = (categoryName) => {
    if (!categoryName) return "🏍️";
    const lowerName = categoryName.toLowerCase();
    if (lowerName.includes("sport")) return "🏁";
    if (lowerName.includes("cruiser")) return "🛣️";
    if (lowerName.includes("commuter")) return "🚦";
    if (lowerName.includes("adventure")) return "🏔️";
    if (lowerName.includes("scooter")) return "🛴";
    return "🏍️";
  };

  const vehicleTypeOptions = React.useMemo(
    () => [
      { value: "", label: "Select Vehicle Type" },
      ...vehicleTypes.map((vt) => ({
        value: vt.id?.toString() || "",
        label: vt.name || "Unknown",
      })),
    ],
    [vehicleTypes]
  );

  const categoryOptions = React.useMemo(
    () => [
      { value: "", label: "Select Category" },
      ...categories.map((category) => ({
        value: category.id?.toString() || "",
        label: `${getCategoryEmoji(category.categoryName || category.name)} ${
          category.categoryName || category.name || "Unknown"
        }`,
      })),
    ],
    [categories]
  );

  const brandOptions = React.useMemo(
    () => [
      { value: "", label: "Select Brand" },
      ...brands.map((brand) => ({
        value: brand.id?.toString() || "",
        label: brand.brandName || brand.name || "Unknown",
      })),
    ],
    [brands]
  );

  const modelOptions = React.useMemo(
    () => [
      {
        value: "",
        label: !formData?.bikeBrand
          ? "First select a brand"
          : modelsLoading
          ? "Loading models..."
          : models.length === 0
          ? "No models available"
          : "Select Model",
      },
      ...models.map((model) => ({
        value: model.id?.toString() || "",
        label: model.modelName || model.name || "Unknown",
      })),
    ],
    [models, formData?.bikeBrand, modelsLoading]
  );

  return (
    <div className="space-y-8">
      <div className="border-b border-gray-200 pb-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-2xl shadow-lg">
            🏍️
          </div>
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Bike Details
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Tell us about your motorcycle
            </p>
          </div>
        </div>
      </div>

      {(loading || vehicleTypesLoading) && (
        <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6 flex items-center gap-4">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
          <p className="text-blue-800 font-medium">
            Loading vehicle types, categories, and brands...
          </p>
        </div>
      )}

      {apiError && (
        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center flex-shrink-0">
              <svg
                className="w-6 h-6 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div>
              <p className="text-sm font-bold text-red-900 mb-2">
                ⚠️ Error Loading Data
              </p>
              <p className="text-sm text-red-800">{apiError}</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
              >
                Refresh Page
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        <SelectField
          label="Vehicle Type"
          name="vehicleType"
          required
          options={vehicleTypeOptions}
          value={formData?.vehicleType}
          onChange={handleChange}
          onBlur={handleFieldBlur}
          errors={errors}
          disabled={loading || vehicleTypesLoading}
        />

        <SelectField
          label="Bike Category"
          name="bikeCategory"
          required
          options={categoryOptions}
          value={formData?.bikeCategory}
          onChange={handleChange}
          onBlur={handleFieldBlur}
          errors={errors}
          disabled={loading || vehicleTypesLoading || !formData?.vehicleType}
        />

        <SelectField
          label="Bike Brand"
          name="bikeBrand"
          required
          options={brandOptions}
          value={formData?.bikeBrand}
          onChange={handleChange}
          onBlur={handleFieldBlur}
          errors={errors}
          disabled={loading}
        />

        <SelectField
          label="Bike Model"
          name="bikeModel"
          required
          options={modelOptions}
          isLoading={modelsLoading}
          value={formData?.bikeModel}
          onChange={handleChange}
          onBlur={handleFieldBlur}
          errors={errors}
          disabled={loading}
        />

        <InputField
          label="Registration Number"
          name="registrationNumber"
          placeholder="e.g., DL01AB1234"
          required
          value={formData?.registrationNumber}
          onChange={handleChange}
          onBlur={handleFieldBlur}
          errors={errors}
        />

        <InputField
          label="Bike Color"
          name="bikeColor"
          placeholder="e.g., Black, Red, Blue"
          required
          value={formData?.bikeColor}
          onChange={handleChange}
          onBlur={handleFieldBlur}
          errors={errors}
        />

        <SelectField
          label="Manufacture Year"
          name="manufactureYear"
          required
          options={[
            { value: "", label: "Select Year" },
            ...years.map((yearObj) => ({
              value: yearObj.id.toString(),
              label: yearObj.year.toString(),
            })),
          ]}
          value={formData?.manufactureYear}
          onChange={handleChange}
          onBlur={handleFieldBlur}
          errors={errors}
          disabled={loading}
        />

        <SelectField
          label="Number of Owners"
          name="numberOfOwners"
          required
          options={[
            { value: "", label: "Select" },
            { value: "1", label: "1st Owner (Single Owner)" },
            { value: "2", label: "2nd Owner" },
            { value: "3", label: "3rd Owner" },
            { value: "4", label: "4+ Owners" },
          ]}
          value={formData?.numberOfOwners}
          onChange={handleChange}
          onBlur={handleFieldBlur}
          errors={errors}
          disabled={loading}
        />

        <InputField
          label="Odometer Reading (km)"
          name="odometerReading"
          type="number"
          placeholder="e.g., 15000"
          required
          value={formData?.odometerReading}
          onChange={handleChange}
          onBlur={handleFieldBlur}
          errors={errors}
        />

        <InputField
          label="Selling Price"
          name="sellingPrice"
          type="number"
          placeholder="e.g., 45000"
          icon="₹"
          required
          value={formData?.sellingPrice}
          onChange={handleChange}
          onBlur={handleFieldBlur}
          errors={errors}
        />

        <SelectField
          label="Bike Condition"
          name="bikeCondition"
          required
          options={[
            { value: "", label: "Select Condition" },
            { value: "Excellent", label: "⭐ Excellent - Like New" },
            { value: "Good", label: "✅ Good - Minor Wear" },
            { value: "Fair", label: "⚠️ Fair - Some Issues" },
            { value: "Needs Work", label: "🔧 Needs Work" },
          ]}
          value={formData?.bikeCondition}
          onChange={handleChange}
          onBlur={handleFieldBlur}
          errors={errors}
          disabled={loading}
        />
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
            <svg
              className="w-6 h-6 text-white"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div>
            <p className="text-sm font-bold text-blue-900 mb-2">
              💡 Tips for Better Listing
            </p>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Provide accurate mileage and condition details</li>
              <li>• Double-check your registration number</li>
              <li>• Set a competitive price based on market value</li>
              <li>• Be honest about any repairs or modifications</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between gap-4 pt-8 border-t border-gray-200">
        <button
          type="button"
          onClick={prevStep}
          className="group bg-gray-100 text-gray-700 px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-200 transform hover:scale-105 hover:-translate-y-1 transition-all duration-200 shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-gray-300 flex items-center justify-center gap-3"
        >
          <svg
            className="w-6 h-6 group-hover:-translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11 17l-5-5m0 0l5-5m-5 5h12"
            />
          </svg>
          <span>Back to Owner Details</span>
        </button>
        <button
          type="button"
          onClick={nextStep}
          disabled={loading}
          className={`group bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:from-indigo-700 hover:to-purple-700 transform hover:scale-105 hover:-translate-y-1 transition-all duration-200 shadow-xl hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-indigo-300 flex items-center justify-center gap-3 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          <span>Continue to Upload Images</span>
          <svg
            className="w-6 h-6 group-hover:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default BikeDetails;
