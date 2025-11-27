import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({ className }) => {
  return (
    <div className="flex justify-center items-center w-full py-12">
      <Loader2 className={`w-8 h-8 animate-spin text-blue-500 ${className}`} />
    </div>
  );
};

export default LoadingSpinner;