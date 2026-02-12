import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import ChatContainer from "../../components/buysell/ChatContainer";

const ChatPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    vehicle,
    enquiry,
    contactName,
    contactPhone,
    enquiryType,
    contactUserId,
  } = location.state || {};

  // ✅ Add useEffect to log when route/state changes
  useEffect(() => {
    console.log("ChatPage mounted/updated with state:", location.state);
  }, [location.state]);

  const handleBack = () => {
    navigate(-1);
  };

  // ✅ Better error handling with more details
  if (!contactUserId) {
    return (
      <div className="fixed inset-0 bg-gray-100 z-50 flex flex-col items-center justify-center">
        <div className="p-6 bg-white rounded-lg shadow-lg text-center">
          <p className="text-gray-600 mb-4">
            Loading chat contact information...
          </p>
          {!location.state && (
            <p className="text-sm text-red-500">
              No chat data available. Please select a bike to chat.
            </p>
          )}
          <button
            onClick={handleBack}
            className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // ✅ Validate vehicle data if needed
  if (!vehicle || !vehicle.id) {
    return (
      <div className="fixed inset-0 bg-gray-100 z-50 flex flex-col items-center justify-center">
        <div className="p-6 bg-white rounded-lg shadow-lg text-center">
          <p className="text-gray-600 mb-4">
            Invalid vehicle data. Cannot open chat.
          </p>
          <button
            onClick={handleBack}
            className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-gray-100 z-50 flex flex-col">
      {/* ✅ Header with better styling */}
      <header className="p-4 bg-white shadow-md flex items-center sticky top-0 z-10">
        <button
          onClick={handleBack}
          className="mr-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors flex items-center"
          aria-label="Go back"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-1"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
              clipRule="evenodd"
            />
          </svg>
          Back
        </button>
        <div className="flex-1">
          <h2 className="text-lg font-semibold text-gray-800">
            Chat with {contactName || "User"}
          </h2>
          {contactPhone && (
            <p className="text-sm text-gray-500">{contactPhone}</p>
          )}
        </div>
        {vehicle && (
          <div className="text-right">
            <p className="text-sm font-medium text-gray-700">
              {vehicle.brand} {vehicle.model}
            </p>
            <p className="text-xs text-gray-500">ID: {vehicle.id}</p>
          </div>
        )}
      </header>

      {/* ✅ Main chat container */}
      <main className="flex-1 overflow-hidden">
        <ChatContainer
          contactUserId={contactUserId}
          contactName={contactName}
          contactPhone={contactPhone}
          enquiry={enquiry}
          vehicle={vehicle}
          enquiryType={enquiryType}
          onBack={handleBack}
        />
      </main>
    </div>
  );
};

export default ChatPage;
