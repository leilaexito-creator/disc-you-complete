import React from 'react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  buttonText: string;
  onClick: () => void;
  variant?: 'default' | 'primary';
}

export default function FeatureCard({
  icon,
  title,
  description,
  buttonText,
  onClick,
  variant = 'default',
}: FeatureCardProps) {
  return (
    <div className="bg-white rounded-lg border-l-4 border-blue-600 shadow-md hover:shadow-2xl transition-all duration-300 p-6 cursor-pointer hover:translate-y-[-6px] hover:border-l-blue-700 group">
      {/* Icon */}
      <div className="mb-4 text-5xl">{icon}</div>

      {/* Title */}
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-6 line-clamp-2">{description}</p>

      {/* Button */}
      <button
        onClick={onClick}
        className={`w-full py-2 px-4 rounded font-semibold text-white transition-all duration-200 transform active:scale-95 ${
          variant === 'primary'
            ? 'bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg border-b-4 border-blue-800'
            : 'bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg border-b-4 border-blue-800'
        }`}
      >
        {buttonText} →
      </button>
    </div>
  );
}
