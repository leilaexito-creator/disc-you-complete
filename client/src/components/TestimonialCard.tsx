import React from 'react';
import { Star } from 'lucide-react';

interface TestimonialCardProps {
  name: string;
  profession: string;
  avatar: string;
  rating: number;
  testimonial: string;
  discProfile: 'D' | 'I' | 'S' | 'C';
}

const profileColors = {
  D: 'bg-red-100 border-red-300',
  I: 'bg-orange-100 border-orange-300',
  S: 'bg-teal-100 border-teal-300',
  C: 'bg-blue-100 border-blue-300'
};

const profileBgColors = {
  D: 'bg-red-500',
  I: 'bg-orange-500',
  S: 'bg-teal-500',
  C: 'bg-blue-500'
};

export default function TestimonialCard({
  name,
  profession,
  avatar,
  rating,
  testimonial,
  discProfile
}: TestimonialCardProps) {
  return (
    <div className={`${profileColors[discProfile]} border-2 rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:translate-y-[-4px]`}>
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={18}
            className={i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
          />
        ))}
      </div>

      {/* Testimonial Text */}
      <p className="text-gray-700 text-sm mb-6 italic">"{testimonial}"</p>

      {/* User Info */}
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div className={`${profileBgColors[discProfile]} w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg`}>
          {avatar}
        </div>

        {/* Name and Profession */}
        <div className="flex-1">
          <h4 className="font-bold text-gray-900">{name}</h4>
          <p className="text-sm text-gray-600">{profession}</p>
        </div>

        {/* Profile Badge */}
        <div className={`${profileBgColors[discProfile]} text-white font-bold w-10 h-10 rounded-full flex items-center justify-center text-sm`}>
          {discProfile}
        </div>
      </div>
    </div>
  );
}
