import React from 'react';
import { cn } from '@/lib/utils';

const Card = ({ children, className, ...props }) => {
  return (
    <div
      className={cn(
        'bg-gray-800 border border-gray-700 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-200',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;