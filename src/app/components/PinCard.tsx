import { Pin } from '@/app/data/mockData';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { useState } from 'react';

interface PinCardProps {
  pin: Pin;
  onSave?: (pinId: string) => void;
}

export const PinCard = ({ pin, onSave }: PinCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative rounded-2xl overflow-hidden cursor-pointer group mb-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <ImageWithFallback
        src={pin.image}
        alt={pin.title}
        className="w-full h-auto object-cover"
      />
      
      {isHovered && (
        <div className="absolute inset-0 bg-black/30 flex flex-col justify-between p-4">
          <div className="flex justify-end">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSave?.(pin.id);
              }}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full"
            >
              Запази
            </button>
          </div>
          <div className="text-white">
            <h3 className="font-semibold">{pin.title}</h3>
            {pin.description && (
              <p className="text-sm opacity-90">{pin.description}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
