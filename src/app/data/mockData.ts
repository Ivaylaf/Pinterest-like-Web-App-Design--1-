export interface Pin {
  id: string;
  title: string;
  image: string;
  boardId?: string;
  description?: string;
}

export interface Board {
  id: string;
  name: string;
  coverImage: string;
  pinsCount: number;
}

export const mockPins: Pin[] = [
  {
    id: '1',
    title: 'Красива природа',
    image: 'https://images.unsplash.com/photo-1617634667039-8e4cb277ab46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzY4Nzg5NjI1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Невероятна гледка към планините'
  },
  {
    id: '2',
    title: 'Вкусна храна',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzY4NzU3MDc2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Аппетитна снимка на храна'
  },
  {
    id: '3',
    title: 'Архитектура',
    image: 'https://images.unsplash.com/photo-1663940019982-c14294717dbd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmUlMjBidWlsZGluZ3xlbnwxfHx8fDE3Njg4MDMzMzd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Модерна архитектура'
  },
  {
    id: '4',
    title: 'Пътешествия',
    image: 'https://images.unsplash.com/photo-1614088459293-5669fadc3448?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBkZXN0aW5hdGlvbnxlbnwxfHx8fDE3Njg3NDM3MjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Екзотична дестинация'
  },
  {
    id: '5',
    title: 'Интериорен дизайн',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlcmlvciUyMGRlc2lnbnxlbnwxfHx8fDE3Njg3OTUzODd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Стилен интериор'
  },
  {
    id: '6',
    title: 'Мода и стил',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwc3R5bGV8ZW58MXx8fHwxNzY4Njk5NDQwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Модна колекция'
  },
  {
    id: '7',
    title: 'Изкуство',
    image: 'https://images.unsplash.com/photo-1637420393256-7d75fabd674a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBjcmVhdGl2ZXxlbnwxfHx8fDE3Njg3MTQ1NDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Творческо изкуство'
  },
  {
    id: '8',
    title: 'Технологии',
    image: 'https://images.unsplash.com/photo-1673284497771-c0b1add1e91a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwZ2FkZ2V0c3xlbnwxfHx8fDE3Njg3MTQzODN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Модерни гаджети'
  }
];

export const mockBoards: Board[] = [
  {
    id: '1',
    name: 'Любими места',
    coverImage: 'https://images.unsplash.com/photo-1617634667039-8e4cb277ab46?w=400&h=300&fit=crop',
    pinsCount: 12
  },
  {
    id: '2',
    name: 'Вдъхновение',
    coverImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&h=300&fit=crop',
    pinsCount: 8
  },
  {
    id: '3',
    name: 'Рецепти',
    coverImage: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
    pinsCount: 24
  },
  {
    id: '4',
    name: 'Проекти',
    coverImage: 'https://images.unsplash.com/photo-1663940019982-c14294717dbd?w=400&h=300&fit=crop',
    pinsCount: 15
  }
];
