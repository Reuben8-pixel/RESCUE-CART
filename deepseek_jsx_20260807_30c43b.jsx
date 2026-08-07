// src/components/SessionDetail/SessionTimeline.jsx
import React from 'react';
import { 
  EyeIcon,
  ShoppingCartIcon,
  CreditCardIcon,
  ExclamationCircleIcon,
  CheckCircleIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

const SessionTimeline = ({ events }) => {
  const getEventIcon = (eventType) => {
    const icons = {
      'page_view': EyeIcon,
      'add_to_cart': ShoppingCartIcon,
      'checkout': CreditCardIcon,
      'payment_failure': ExclamationCircleIcon,
      'payment_success': CheckCircleIcon,
      'cart_update': ArrowPathIcon,
    };
    const Icon = icons[eventType] || EyeIcon;
    return Icon;
  };

  const getEventColor = (eventType) => {
    const colors = {
      'page_view': 'bg-blue-100 border-blue-300',
      'add_to_cart': 'bg-green-100 border-green-300',
      'checkout': 'bg-purple-100 border-purple-300',
      'payment_failure': 'bg-red-100 border-red-300',
      'payment_success': 'bg-green-100 border-green-300',
      'cart_update': 'bg-yellow-100 border-yellow-300',
    };
    return colors[eventType] || 'bg-gray-100 border-gray-300';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Session Timeline
      </h3>
      
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>
        
        <div className="space-y-6">
          {events.map((event, index) => {
            const Icon = getEventIcon(event.type);
            return (
              <div key={index} className="relative pl-12">
                {/* Timeline dot */}
                <div className={`absolute left-1.5 w-5 h-5 rounded-full border-2 ${getEventColor(event.type)} flex items-center justify-center`}>
                  <Icon className="h-3 w-3 text-gray-600" />
                </div>
                
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900">
                      {event.type?.replace('_', ' ').toUpperCase()}
                    </span>
                    <span className="text-sm text-gray-500">
                      {new Date(event.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  {event.details && (
                    <p className="text-sm text-gray-600 mt-1">
                      {event.details}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SessionTimeline;