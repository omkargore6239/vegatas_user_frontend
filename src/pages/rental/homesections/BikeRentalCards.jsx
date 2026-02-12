import { useState } from 'react';

// Indian Bike Companies and Models Data
const INDIAN_BIKES = [
  {
    id: 1,
    name: 'Hero MotoCorp Splendor',
    company: 'Hero MotoCorp',
    image: '/images/hero-splendor.jpg',
    price7Days: 1200,
    price15Days: 2400,
    price30Days: 4000,
  },
  {
    id: 2,
    name: 'Honda CB Shine',
    company: 'Honda India',
    image: '/images/honda-cb-shine.jpg',
    price7Days: 1400,
    price15Days: 2800,
    price30Days: 4500,
  },
  {
    id: 3,
    name: 'Bajaj Pulsar 150',
    company: 'Bajaj Auto',
    image: '/images/bajaj-pulsar.jpg',
    price7Days: 1600,
    price15Days: 3200,
    price30Days: 5200,
  },
  {
    id: 4,
    name: 'TVS Apache RTR 160',
    company: 'TVS Motor',
    image: '/images/tvs-apache.jpg',
    price7Days: 1500,
    price15Days: 3000,
    price30Days: 4800,
  },
  {
    id: 5,
    name: 'Royal Enfield Classic 350',
    company: 'Royal Enfield',
    image: '/images/royal-enfield.jpg',
    price7Days: 2200,
    price15Days: 4400,
    price30Days: 7000,
  },
  {
    id: 6,
    name: 'Mahindra Two Wheeler',
    company: 'Mahindra',
    image: '/images/mahindra-bike.jpg',
    price7Days: 1100,
    price15Days: 2200,
    price30Days: 3800,
  },
  {
    id: 7,
    name: 'Suzuki Gixxer SF',
    company: 'Suzuki Motorcycle',
    image: '/images/suzuki-gixxer.jpg',
    price7Days: 1700,
    price15Days: 3400,
    price30Days: 5500,
  },
  {
    id: 8,
    name: 'Yamaha FZ-S Fi',
    company: 'Yamaha Motor',
    image: '/images/yamaha-fz.jpg',
    price7Days: 1800,
    price15Days: 3600,
    price30Days: 5800,
  },
];

const colors = {
  primary: '#FF6B35',
  secondary: '#004E89',
  success: '#1B9CFC',
  warning: '#FFA502',
  danger: '#EE5A6F',
  white: '#FFFFFF',
  dark: '#1A202C',
  text: '#4A5568',
  textLight: '#A0AEC0',
  border: '#E2E8F0',
  background: '#F7FAFC',
};

const BikeRentalCards = () => {
  const [selectedDuration, setSelectedDuration] = useState('7days');

  const getPriceData = (bike) => {
    let price, originalPrice, discount, perDay;

    if (selectedDuration === '7days') {
      price = bike.price7Days;
      discount = Math.round(price * 0.1);
      originalPrice = price + discount;
      perDay = Math.round(price / 7);
    } else if (selectedDuration === '15days') {
      price = bike.price15Days;
      discount = Math.round(price * 0.2);
      originalPrice = price + discount;
      perDay = Math.round(price / 15);
    } else {
      price = bike.price30Days;
      discount = Math.round(price * 0.3);
      originalPrice = price + discount;
      perDay = Math.round(price / 30);
    }

    return { price, originalPrice, discount, perDay };
  };

  const discountPercentage = {
    '7days': '10%',
    '15days': '20%',
    '30days': '30%',
  };

  const durationLabel = {
    '7days': '7+ Days',
    '15days': '15+ Days',
    '30days': '30+ Days',
  };

  return (
    <div
      className="w-full py-20 px-4 min-h-screen"
      style={{ backgroundColor: colors.background }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 rounded-full bg-opacity-10"
            style={{ backgroundColor: colors.primary }}>
            <span className="text-sm font-semibold" style={{ color: colors.primary }}>
              🏍️ EXCLUSIVE OFFERS
            </span>
          </div>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-black mb-4 tracking-tight"
            style={{ color: colors.dark }}
          >
            Save Big on Bike Rentals!
          </h2>
          <p className="text-lg md:text-xl" style={{ color: colors.text }}>
            Choose from premium Indian bike brands at unbeatable prices
          </p>
        </div>

        {/* Duration Selector - Modern Segmented Control */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-xl p-1 shadow-lg" 
            style={{ backgroundColor: colors.white }}>
            {['7days', '15days', '30days'].map((duration) => (
              <button
                key={duration}
                onClick={() => setSelectedDuration(duration)}
                className="px-6 py-3 font-semibold text-sm md:text-base rounded-lg transition-all duration-300 transform hover:scale-105"
                style={{
                  backgroundColor:
                    selectedDuration === duration
                      ? colors.primary
                      : 'transparent',
                  color:
                    selectedDuration === duration ? colors.white : colors.text,
                  boxShadow:
                    selectedDuration === duration
                      ? `0 4px 15px ${colors.primary}33`
                      : 'none',
                }}
              >
                {durationLabel[duration]}
              </button>
            ))}
          </div>
        </div>

        {/* Bikes Grid - Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INDIAN_BIKES.map((bike) => {
            const { price, originalPrice, discount, perDay } =
              getPriceData(bike);

            return (
              <div
                key={bike.id}
                className="group rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                style={{ backgroundColor: colors.white }}
              >
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden bg-gradient-to-br"
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${colors.primary}22, ${colors.secondary}22)`,
                  }}>
                  <img
                    src={bike.image}
                    alt={bike.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {/* Badge */}
                  <div
                    className="absolute top-4 right-4 px-3 py-1 rounded-full text-white text-xs font-bold"
                    style={{ backgroundColor: colors.danger }}
                  >
                    {discountPercentage[selectedDuration]} OFF
                  </div>
                </div>

                {/* Content Container */}
                <div className="p-5">
                  {/* Company Name */}
                  <p
                    className="text-xs font-semibold uppercase tracking-wider mb-1"
                    style={{ color: colors.primary }}
                  >
                    {bike.company}
                  </p>

                  {/* Bike Name */}
                  <h3
                    className="text-lg font-bold mb-4 line-clamp-2"
                    style={{ color: colors.dark }}
                  >
                    {bike.name}
                  </h3>

                  {/* Pricing Section */}
                  <div className="mb-4 pb-4 border-b" style={{ borderColor: colors.border }}>
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className="text-sm line-through font-medium"
                        style={{ color: colors.textLight }}
                      >
                        ₹{originalPrice}
                      </span>
                      <span
                        className="text-xs font-bold px-2 py-0.5 rounded"
                        style={{
                          backgroundColor: colors.warning,
                          color: colors.white,
                        }}
                      >
                        {discountPercentage[selectedDuration]}
                      </span>
                    </div>
                    <div
                      className="text-3xl font-black"
                      style={{ color: colors.primary }}
                    >
                      ₹{price}
                    </div>
                    <p
                      className="text-xs font-medium mt-2"
                      style={{ color: colors.text }}
                    >
                      {durationLabel[selectedDuration]}
                    </p>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-xs">
                      <span style={{ color: colors.textLight }}>Savings:</span>
                      <span
                        className="font-bold"
                        style={{ color: colors.success }}
                      >
                        ₹{discount}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span style={{ color: colors.textLight }}>Per Day:</span>
                      <span
                        className="font-bold"
                        style={{ color: colors.secondary }}
                      >
                        ₹{perDay}
                      </span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button
                    className="w-full py-3 rounded-xl font-bold text-white transition-all duration-300 transform hover:shadow-lg active:scale-95"
                    style={{
                      backgroundColor: colors.primary,
                    }}
                  >
                    Rent Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BikeRentalCards;
