import { useParams } from 'react-router-dom';
import { Header } from '@/app/components/Header';
import { PinCard } from '@/app/components/PinCard';
import { mockBoards, mockPins } from '@/app/data/mockData';
import Masonry from 'react-responsive-masonry';
import { Lock, Globe } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { toast } from 'sonner';

export const BoardDetailPage = () => {
  const { boardId } = useParams();
  const board = mockBoards.find(b => b.id === boardId);

  if (!board) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="text-center py-16">
          <p className="text-gray-600">Board не е намерен</p>
        </div>
      </div>
    );
  }

  // Mock pins for this board - in real app would filter by boardId
  const boardPins = mockPins.slice(0, 6);

  const handleSavePin = (pinId: string) => {
    toast.success('Снимката е запазена!');
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="max-w-screen-xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-4">{board.name}</h1>
          <div className="flex items-center justify-center gap-2 text-gray-600 mb-6">
            <Globe className="w-4 h-4" />
            <span>{board.pinsCount} снимки</span>
          </div>
          <div className="flex gap-3 justify-center">
            <Button variant="outline">
              <Lock className="w-4 h-4 mr-2" />
              Промени на Private
            </Button>
            <Button className="bg-red-600 hover:bg-red-700">
              Редактирай
            </Button>
          </div>
        </div>

        <Masonry columnsCount={4} gutter="16px">
          {boardPins.map((pin) => (
            <PinCard key={pin.id} pin={pin} onSave={handleSavePin} />
          ))}
        </Masonry>

        {boardPins.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg mb-4">
              Все още няма снимки в този board
            </p>
            <Button className="bg-red-600 hover:bg-red-700">
              Добави снимки
            </Button>
          </div>
        )}
      </main>
    </div>
  );
};
