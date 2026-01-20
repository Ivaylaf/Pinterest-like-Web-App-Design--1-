import { useState } from 'react';
import { Header } from '@/app/components/Header';
import { PinCard } from '@/app/components/PinCard';
import { mockPins } from '@/app/data/mockData';
import Masonry from 'react-responsive-masonry';
import { toast } from 'sonner';

export const FeedPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [pins] = useState(mockPins);

  const filteredPins = pins.filter(pin =>
    pin.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pin.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSavePin = (pinId: string) => {
    toast.success('Снимката е запазена!');
  };

  return (
    <div className="min-h-screen bg-white">
      <Header showSearch onSearch={setSearchQuery} />
      
      <main className="max-w-screen-2xl mx-auto px-4 py-8">
        <Masonry columnsCount={4} gutter="16px">
          {filteredPins.map((pin) => (
            <PinCard key={pin.id} pin={pin} onSave={handleSavePin} />
          ))}
        </Masonry>

        {filteredPins.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">Няма намерени резултати</p>
          </div>
        )}
      </main>
    </div>
  );
};
