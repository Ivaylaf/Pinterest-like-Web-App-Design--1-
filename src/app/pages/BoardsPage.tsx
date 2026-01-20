import { Link } from 'react-router-dom';
import { Header } from '@/app/components/Header';
import { mockBoards } from '@/app/data/mockData';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { Plus } from 'lucide-react';
import { Button } from '@/app/components/ui/button';

export const BoardsPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="max-w-screen-xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Вашите Boards</h1>
          <Button className="bg-red-600 hover:bg-red-700">
            <Plus className="w-5 h-5 mr-2" />
            Създай Board
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {mockBoards.map((board) => (
            <Link
              key={board.id}
              to={`/board/${board.id}`}
              className="group cursor-pointer"
            >
              <div className="relative rounded-2xl overflow-hidden mb-3 aspect-[4/3]">
                <ImageWithFallback
                  src={board.coverImage}
                  alt={board.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">{board.name}</h3>
                <p className="text-gray-600 text-sm">
                  {board.pinsCount} {board.pinsCount === 1 ? 'снимка' : 'снимки'}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {mockBoards.length === 0 && (
          <div className="text-center py-16">
            <Plus className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h2 className="text-xl font-semibold mb-2">Все още нямате boards</h2>
            <p className="text-gray-600 mb-6">
              Създайте board, за да организирате любимите си снимки
            </p>
            <Button className="bg-red-600 hover:bg-red-700">
              Създай първия си Board
            </Button>
          </div>
        )}
      </main>
    </div>
  );
};
