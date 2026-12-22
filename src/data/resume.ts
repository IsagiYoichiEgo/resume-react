export interface Project {
  id: 'print' | 'xyzen' | 'music' | 'ads' | 'bookstore' | 'aihuda';
  title: string;
  kind: string;
  status: string;
  description: string;
  stack: string[];
  details: string[];
  note: string;
  liveUrl?: string;
  sourceUrl?: string;
}

export const profile = {
  firstName: 'Аброрбек', lastName: 'Алимжанов', latinName: 'Abrorbek Alimjanov', brand: 'alimbro',
  location: 'Бишкек, Кыргызстан', phone: '+996 228 936 151', phoneLink: '+996228936151',
  whatsapp: 'https://wa.me/996228936151', github: 'https://github.com/IsagiYoichiEgo',
  githubUsername: 'IsagiYoichiEgo', university: 'INAI',
};

export const projects: Project[] = [
  {
    id: 'xyzen', title: 'XYZEN Music', kind: 'Музыкальный плеер', status: 'Опубликован',
    description: 'Плеер создаёт музыку прямо в браузере. Выбираешь настроение, и графика на экране оживает в такт звуку.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Web Audio'],
    details: ['Четыре плейлиста-настроения, у каждого свой темп и цвет.', 'Треки синтезируются через Web Audio API, без аудиофайлов.', 'Визуализатор-кольцо реагирует на настоящий звук.', 'Инерционный курсор и стеклянный интерфейс на чистом CSS.'],
    note: 'Концепт-проект. Исполнители и треки вымышленные.',
    liveUrl: 'https://isagiyoichiego.github.io/xyzen-music/', sourceUrl: 'https://github.com/IsagiYoichiEgo/xyzen-music',
  },
  {
    id: 'print', title: 'Печатный цех', kind: 'Расчёт заказов', status: 'Демо',
    description: 'Менеджер указывает размер баннера, тираж и обработку. Калькулятор готовит смету в PDF и ответ для клиента.',
    stack: ['JavaScript', 'HTML', 'CSS', 'Local Storage'],
    details: ['Минимальная стоимость, скидка за объём и смена валюты.', 'Учитывается периметр проклейки и количество люверсов.', 'Сложные заказы уходят на проверку без итоговой суммы.'],
    note: 'Самостоятельный пример автоматизации. Все цены условные. Данные остаются в браузере.',
    liveUrl: import.meta.env.BASE_URL + 'print-demo.html',
  },
  {
    id: 'music', title: 'Thunder bend', kind: 'Музыкальный сайт', status: 'Опубликован',
    description: 'Сайт рок-группы знакомит слушателей с новым альбомом, музыкантами и расписанием тура.',
    stack: ['React', 'TypeScript', 'API'],
    details: ['Анимированный первый экран: прожекторы, падающие буквы, параллакс.', 'Разделы с альбомом, составом группы и датами тура.', 'Регистрация, вход и редактирование профиля музыканта.', 'Демо-режим: если учебный сервер недоступен, аккаунты хранятся в браузере.'],
    note: 'Учебный проект. Группа, альбом и тур вымышлены, концертное изображение — иллюстрация.',
    liveUrl: 'https://isagiyoichiego.github.io/music/', sourceUrl: 'https://github.com/IsagiYoichiEgo/music',
  },
  {
    id: 'ads', title: 'Доска объявлений', kind: 'Веб-приложение', status: 'Опубликован',
    description: 'Продавец публикует товар с фото. Покупатель сравнивает цены и сохраняет понравившиеся объявления.',
    stack: ['React', 'TypeScript', 'API'],
    details: ['Лента объявлений с API и пагинацией.', 'Поиск, сортировка по цене и избранное.', 'Окно объявления с крупным фото.', 'Демо-объявления, если учебный сервер недоступен.'],
    note: 'Учебный проект с общим сервером. Данные в ленте добавляют участники учебного курса.',
    liveUrl: 'https://isagiyoichiego.github.io/ads-board-react-/', sourceUrl: 'https://github.com/IsagiYoichiEgo/ads-board-react-',
  },
  {
    id: 'bookstore', title: 'Китеп', kind: 'Курсовая работа', status: 'Готов · локальный запуск',
    description: 'Каталог книжного магазина. Поиск по книгам, работа с заказами и покупателями в одном интерфейсе.',
    stack: ['Java', 'PostgreSQL', 'JavaScript'],
    details: ['Интернет-магазин книг.', 'Работа с базой данных.', 'Готовая курсовая работа, которая запускается локально.'],
    note: 'Учебный интерфейс на демонстрационных данных. Публичного запуска нет.',
  },
  {
    id: 'aihuda', title: 'AI Huda', kind: 'Приложение', status: 'В разработке',
    description: 'Приложение для чтения и прослушивания Корана с выбором чтеца и очередью воспроизведения.',
    stack: ['Android', 'Аудиоплеер'],
    details: ['Приложение для чтения Корана.', 'Проект находится в разработке.', 'Внимание к читаемости и удобству интерфейса.'],
    note: 'Приложение ещё не выпущено. Ссылка на скачивание появится после готового релиза.',
  },
];
