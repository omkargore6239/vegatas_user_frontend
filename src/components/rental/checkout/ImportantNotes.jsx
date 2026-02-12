import React from 'react';

// ✅ RED & MAROON COLOR SCHEME - MATCHING RentalSearch
const colors = {
  primary: '#B91C1C',        // Deep red
  secondary: '#991B1B',      // Darker red
  accent: '#7F1D1D',         // Maroon/Dark red
  danger: '#DC2626',         // Bright red
  warning: '#EF4444',        // Light red
  success: '#F87171',        // Soft red
  dark: '#450A0A',           // Very dark maroon
  light: '#FEF2F2',          // Very light red background
  white: '#FFFFFF',
  border: '#FCA5A5',         // Soft red border
  text: '#450A0A',           // Dark maroon text
  textLight: '#991B1B',      // Medium red text
  gradient1: '#7F1D1D',      // Maroon
  gradient2: '#B91C1C',      // Deep red
  cardBg: '#FFF5F5'          // Subtle red card background
};

const ImportantNotes = () => {
  const notes = [
    {
      id: 1,
      icon: '💰',
      text: 'Security deposit is fully refundable after the trip ends',
      emphasis: true
    },
    {
      id: 2,
      icon: '🪪',
      text: 'Please carry original driving license and Aadhaar card',
      emphasis: false
    },
    {
      id: 3,
      icon: '⏰',
      text: 'Vehicle must be returned on time to avoid late charges',
      emphasis: false
    },
    {
      id: 4,
      icon: '🪖',
      text: 'Helmet is mandatory for rider and pillion',
      emphasis: false
    },
    {
      id: 5,
      icon: '⚠️',
      text: 'Any damage to the vehicle will be deducted from the security deposit',
      emphasis: false
    }
  ];

  return (
    <div className="rounded-2xl border-2 shadow-lg overflow-hidden" 
         style={{ backgroundColor: colors.white, borderColor: colors.border }}>
      {/* ✅ Header - RED GRADIENT */}
      <div className="px-6 py-4" 
           style={{ background: `linear-gradient(to right, ${colors.light}, ${colors.cardBg})` }}>
        <h2 className="text-xl font-bold flex items-center gap-2" style={{ color: colors.primary }}>
          📋 Important Notes
        </h2>
      </div>

      <div className="p-6">
        <ul className="space-y-3">
          {notes.map((note, index) => (
            <li key={note.id} className="flex items-start gap-3 group">
              {/* ✅ Icon Circle - RED THEME */}
              <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 transition-all duration-300 group-hover:scale-110" 
                   style={{ backgroundColor: `${colors.primary}15` }}>
                <svg className="w-3 h-3 transition-all duration-300" 
                     fill="currentColor" 
                     viewBox="0 0 20 20"
                     style={{ color: colors.primary }}>
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>

              {/* ✅ Note Content */}
              <div className="flex-1 flex items-start gap-2">
                <span className="text-lg flex-shrink-0">{note.icon}</span>
                <p className={`text-sm flex-1 transition-colors duration-300 ${
                    note.emphasis ? 'font-bold' : 'font-medium'
                  }`}
                   style={{ color: note.emphasis ? colors.primary : colors.text }}>
                  {note.text}
                </p>
              </div>
            </li>
          ))}
        </ul>

        {/* ✅ Additional Info Box */}
        <div className="mt-6 p-4 rounded-xl border-2" 
             style={{ 
               backgroundColor: `${colors.primary}10`, 
               borderColor: colors.border 
             }}>
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 flex-shrink-0 mt-0.5" 
                 fill="currentColor" 
                 viewBox="0 0 20 20"
                 style={{ color: colors.primary }}>
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <div className="flex-1">
              <p className="text-sm font-bold mb-1" style={{ color: colors.primary }}>
                Need Help?
              </p>
              <p className="text-xs font-medium" style={{ color: colors.textLight }}>
                Contact our support team 24/7 for any queries or assistance during your rental period.
              </p>
            </div>
          </div>
        </div>

        {/* ✅ Safety Reminder */}
        <div className="mt-4 p-3 rounded-lg border" 
             style={{ 
               backgroundColor: `${colors.danger}10`, 
               borderColor: colors.success 
             }}>
          <p className="text-xs font-bold flex items-center gap-2" 
             style={{ color: colors.danger }}>
            <span className="text-base">🛡️</span>
            <span>Safety First: Always follow traffic rules and wear protective gear while riding.</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ImportantNotes;
