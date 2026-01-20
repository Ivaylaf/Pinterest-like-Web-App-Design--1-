import { useNavigate } from 'react-router-dom';
import { Header } from '@/app/components/Header';
import { useAuth } from '@/app/context/AuthContext';
import { Avatar, AvatarFallback, AvatarImage } from '@/app/components/ui/avatar';
import { Button } from '@/app/components/ui/button';
import { User, Settings, LogOut } from 'lucide-react';
import { mockBoards } from '@/app/data/mockData';

export const ProfilePage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="max-w-screen-md mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <Avatar className="w-32 h-32 mx-auto mb-4">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback>
              <User className="w-16 h-16" />
            </AvatarFallback>
          </Avatar>
          
          <h1 className="text-4xl font-bold mb-2">{user.name}</h1>
          <p className="text-gray-600 mb-1">{user.email}</p>
          <p className="text-sm text-gray-500 mb-6">
            {mockBoards.length} {mockBoards.length === 1 ? 'board' : 'boards'}
          </p>

          <div className="flex gap-3 justify-center">
            <Button variant="outline">
              <Settings className="w-4 h-4 mr-2" />
              Настройки
            </Button>
            <Button 
              variant="outline" 
              onClick={handleLogout}
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Изход
            </Button>
          </div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-8">
          <h2 className="font-semibold text-xl mb-4">Информация за профила</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Име</label>
              <p className="font-medium">{user.name}</p>
            </div>
            
            <div>
              <label className="block text-sm text-gray-600 mb-1">Имейл</label>
              <p className="font-medium">{user.email}</p>
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-1">Статистика</label>
              <div className="grid grid-cols-3 gap-4 mt-2">
                <div className="bg-white rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-red-600">{mockBoards.length}</div>
                  <div className="text-sm text-gray-600">Boards</div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-red-600">42</div>
                  <div className="text-sm text-gray-600">Pins</div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-red-600">128</div>
                  <div className="text-sm text-gray-600">Запазени</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Button 
            variant="ghost" 
            onClick={handleLogout}
            className="text-red-600 hover:text-red-700"
          >
            Излез от профила
          </Button>
        </div>
      </main>
    </div>
  );
};
