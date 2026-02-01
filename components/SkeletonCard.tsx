
import React from 'react';

const SkeletonCard: React.FC = () => {
  return (
    <div className="flex bg-[#1A1A1A] p-3 rounded-xl gap-4 items-center animate-pulse">
      <div className="w-20 h-20 bg-[#121212] rounded-lg"></div>
      <div className="flex-1 space-y-2">
        <div className="h-4 bg-[#121212] rounded w-3/4"></div>
        <div className="h-3 bg-[#121212] rounded w-full"></div>
        <div className="h-6 bg-[#121212] rounded w-1/2 mt-2"></div>
      </div>
    </div>
  );
};

export default SkeletonCard;
