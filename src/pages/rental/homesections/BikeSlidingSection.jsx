import React, { useState, useEffect } from 'react';

const colors = {
  primary: '#1A1E82',
  danger: '#EF4444',
  white: '#FFFFFF',
  text: '#374151',
  textLight: '#6B7280',
  border: '#E5E7EB'
};

// Bike data for sliding carousel
const EXCLUSIVE_BIKES = [
  
  {
    id: 2,
    name: 'Scooters',
    category: 'Scooters',
    image: '/activa.jpg',
    price: 'Rent starting from ₹100/hour',
    description: 'Easy and comfortable'
  },
  {
    id: 3,
    name: 'Bikes',
    category: 'Standard Bike',
    image: '/splendor.jpeg',
    price: 'Rent starting from ₹100/hour',
    description: 'Great for daily commute'
  },
  {
    id: 4,
    name: 'Sport Bike',
    category: 'Sport',
    image: '/bike1.jpg',
    price: 'Rent starting from ₹100/hour',
    description: 'For the thrill seekers'
  },
  {
    id: 5,
    name: 'Electric Scooter',
    category: 'Electric',
    image: '/ether.jpeg',
    price: 'Rent starting from ₹100/hour',
    description: 'Eco-friendly option'
  }
];

export default function BikeSlidingSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slideOffset, setSlideOffset] = useState(0);

  const handlePrev = () => {
    setSlideOffset(100); // Slide from left
    setTimeout(() => {
      setCurrentIndex((prev) => (prev === 0 ? EXCLUSIVE_BIKES.length - 1 : prev - 1));
      setSlideOffset(0);
    }, 50);
  };

  const handleNext = () => {
    setSlideOffset(-100); // Slide to left
    setTimeout(() => {
      setCurrentIndex((prev) => (prev === EXCLUSIVE_BIKES.length - 1 ? 0 : prev + 1));
      setSlideOffset(0);
    }, 50);
  };

  // Auto-slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 4000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  // Get bikes to display (previous, current, next)
  const getPrevIndex = () => {
    return currentIndex === 0 ? EXCLUSIVE_BIKES.length - 1 : currentIndex - 1;
  };

  const getNextIndex = () => {
    return currentIndex === EXCLUSIVE_BIKES.length - 1 ? 0 : currentIndex + 1;
  };

  const prevBike = EXCLUSIVE_BIKES[getPrevIndex()];
  const currentBike = EXCLUSIVE_BIKES[currentIndex];
  const nextBike = EXCLUSIVE_BIKES[getNextIndex()];

  return (
    <div className="w-full py-16 px-4" style={{ backgroundColor: colors.white }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold" style={{ color: colors.text }}>
            Exclusive Deals Only in Pune
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative overflow-hidden">
          {/* Left Arrow */}
          <button
            onClick={handlePrev}
            className="absolute left-0 md:left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-xl"
            style={{ backgroundColor: colors.danger }}
            aria-label="Previous"
          >
            <svg 
              className="w-6 h-6 md:w-7 md:h-7" 
              style={{ color: colors.white }} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Bikes Display - Desktop View (3 bikes) with sliding animation */}
          <div 
            className="hidden md:flex items-center justify-center gap-4 px-20 lg:px-32 transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(${slideOffset}px)`
            }}
          >
            {/* Left Bike (Smaller, Blurred) */}
            <div 
              className="flex-shrink-0"
              style={{
                transform: 'scale(0.7)',
                opacity: 0.4,
                filter: 'blur(2px)'
              }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-64 h-64 mb-4 flex items-center justify-center">
                  <img
                    src={prevBike.image}
                    alt={prevBike.name}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ color: colors.danger }}>
                  {prevBike.category}
                </h3>
                <p className="text-sm" style={{ color: colors.text }}>
                  {prevBike.price}
                </p>
              </div>
            </div>

            {/* Center Bike (Larger, Clear, Highlighted) */}
            <div 
              className="flex-shrink-0 z-10"
              style={{
                transform: 'scale(1)',
                opacity: 1
              }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-96 h-80 mb-6 flex items-center justify-center">
                  <img
                    src={currentBike.image}
                    alt={currentBike.name}
                    className="w-full h-full object-contain drop-shadow-2xl"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-2xl font-bold mb-3" style={{ color: colors.danger }}>
                  {currentBike.category}
                </h3>
                <p className="text-lg font-medium" style={{ color: colors.text }}>
                  {currentBike.price}
                </p>
              </div>
            </div>

            {/* Right Bike (Smaller, Blurred) */}
            <div 
              className="flex-shrink-0"
              style={{
                transform: 'scale(0.7)',
                opacity: 0.4,
                filter: 'blur(2px)'
              }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-64 h-64 mb-4 flex items-center justify-center">
                  <img
                    src={nextBike.image}
                    alt={nextBike.name}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ color: colors.danger }}>
                  {nextBike.category}
                </h3>
                <p className="text-sm" style={{ color: colors.text }}>
                  {nextBike.price}
                </p>
              </div>
            </div>
          </div>

          {/* Mobile View (1 bike at a time) with sliding */}
          <div 
            className="md:hidden flex items-center justify-center px-16 transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(${slideOffset}px)`
            }}
          >
            <div>
              <div className="flex flex-col items-center text-center">
                <div className="w-72 h-64 mb-6 flex items-center justify-center">
                  <img
                    src={currentBike.image}
                    alt={currentBike.name}
                    className="w-full h-full object-contain drop-shadow-2xl"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: colors.danger }}>
                  {currentBike.category}
                </h3>
                <p className="text-base font-medium" style={{ color: colors.text }}>
                  {currentBike.price}
                </p>
              </div>
            </div>
          </div>

          {/* Right Arrow */}
          <button
            onClick={handleNext}
            className="absolute right-0 md:right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-xl"
            style={{ backgroundColor: colors.danger }}
            aria-label="Next"
          >
            <svg 
              className="w-6 h-6 md:w-7 md:h-7" 
              style={{ color: colors.white }} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-3 mt-12">
          {EXCLUSIVE_BIKES.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                if (index !== currentIndex) {
                  setSlideOffset(index > currentIndex ? -100 : 100);
                  setTimeout(() => {
                    setCurrentIndex(index);
                    setSlideOffset(0);
                  }, 50);
                }
              }}
              className="transition-all duration-300 rounded-full"
              style={{
                width: currentIndex === index ? '32px' : '12px',
                height: '12px',
                backgroundColor: currentIndex === index ? colors.danger : colors.border
              }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
