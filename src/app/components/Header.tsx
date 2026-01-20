import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/context/AuthContext';
import { Search, Home, User } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/app/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/app/components/ui/dropdown-menu';

interface HeaderProps {
  showSearch?: boolean;
  onSearch?: (query: string) => void;
}

export const Header = ({ showSearch = false, onSearch }: HeaderProps) => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 px-4 py-3">
      <div className="max-w-screen-2xl mx-auto flex items-center gap-4">
        <Link to={isAuthenticated ? '/feed' : '/'} className="flex items-center gap-2">
          <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold">P</span>
          </div>
          <span className="font-bold text-xl hidden md:block">PIXSY</span>
        </Link>

        {isAuthenticated && (
          <>
            <Link
              to="/feed"
              className="px-4 py-2 rounded-full hover:bg-gray-100 flex items-center gap-2"
            >
              <Home className="w-5 h-5" />
              <span className="hidden md:inline">Начало</span>
            </Link>
            
            <Link
              to="/boards"
              className="px-4 py-2 rounded-full hover:bg-gray-100"
            >
              Boards
            </Link>
          </>
        )}

        {showSearch && isAuthenticated && (
          <div className="flex-1 max-w-3xl mx-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Търси..."
                onChange={(e) => onSearch?.(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-full bg-gray-100 hover:bg-gray-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        )}

        {isAuthenticated ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="ml-auto">
                <Avatar>
                  <AvatarImage src={user?.avatar} alt={user?.name} />
                  <AvatarFallback>
                    <User className="w-5 h-5" />
                  </AvatarFallback>
                </Avatar>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => navigate('/profile')}>
                Профил
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleLogout}>
                Изход
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <div className="ml-auto flex gap-2">
            <Link
              to="/login"
              className="px-4 py-2 rounded-full hover:bg-gray-100"
            >
              Вход
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 rounded-full bg-red-600 text-white hover:bg-red-700"
            >
              Регистрация
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};