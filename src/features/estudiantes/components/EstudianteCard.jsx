import React from 'react';
import { Mail, Phone, Calendar } from 'lucide-react';
import Card from '@/components/ui/Card';

const EstudianteCard = ({ estudiante }) => {
    return (
        <Card className="hover:border-blue-500 transition-all">
            <h3 className="text-xl font-bold text-white mb-4">
                {estudiante.nombre} {estudiante.apellido}
            </h3>
            <div className="space-y-2 text-gray-300">
                <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <span>{estudiante.email}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <span>{estudiante.telefono}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{estudiante.fechaNacimiento}</span>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-700">
                    <span className="text-sm font-medium">Curso: {estudiante.curso}</span>
                </div>
            </div>
        </Card>
    );
};

export default EstudianteCard;