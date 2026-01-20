import { Link } from 'react-router-dom';
import { Header } from '@/app/components/Header';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

export const HomePage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="max-w-screen-xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold mb-4">
            Намери следващата си идея
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Търси вдъхновение за всичко - рецепти, домашни проекти, дизайн и много друго
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              to="/register"
              className="px-8 py-4 bg-red-600 text-white rounded-full hover:bg-red-700 text-lg font-semibold"
            >
              Започни сега
            </Link>
            <Link
              to="/login"
              className="px-8 py-4 border-2 border-gray-300 rounded-full hover:bg-gray-50 text-lg font-semibold"
            >
              Вход
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          <div className="space-y-4">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1617634667039-8e4cb277ab46?w=400&h=600&fit=crop"
              alt="Природа"
              className="w-full rounded-2xl"
            />
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=400&fit=crop"
              alt="Храна"
              className="w-full rounded-2xl"
            />
          </div>
          <div className="space-y-4 mt-8">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1663940019982-c14294717dbd?w=400&h=500&fit=crop"
              alt="Архитектура"
              className="w-full rounded-2xl"
            />
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1614088459293-5669fadc3448?w=400&h=600&fit=crop"
              alt="Пътешествия"
              className="w-full rounded-2xl"
            />
          </div>
          <div className="space-y-4">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&h=550&fit=crop"
              alt="Интериор"
              className="w-full rounded-2xl"
            />
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=450&fit=crop"
              alt="Мода"
              className="w-full rounded-2xl"
            />
          </div>
          <div className="space-y-4 mt-8">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1637420393256-7d75fabd674a?w=400&h=600&fit=crop"
              alt="Изкуство"
              className="w-full rounded-2xl"
            />
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1673284497771-c0b1add1e91a?w=400&h=500&fit=crop"
              alt="Технологии"
              className="w-full rounded-2xl"
            />
          </div>
        </div>
      </main>
    </div>
  );
};
