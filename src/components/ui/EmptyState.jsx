import React from 'react';
import { Database } from 'lucide-react';

const EmptyState = ({ title = "No hay datos", description = "No se encontraron registros para mostrar.", icon: Icon = Database }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center bg-gray-800/30 border-2 border-dashed border-gray-700 rounded-xl">
      <div className="p-4 bg-gray-800 rounded-full mb-4">
        <Icon className="w-8 h-8 text-gray-400" />
      </div>
      <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
      <p className="text-gray-400 max-w-sm">{description}</p>
    </div>
  );
};

export default EmptyState;