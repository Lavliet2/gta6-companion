import fs from 'node:fs';

const SRC = {
  name: 'PowerPyx',
  url: 'https://www.powerpyx.com/gta-6-ed-comics-universe-collectible-card-set-locations/',
  checkedAt: '2026-12-05'
};
const FUT = {
  name: 'PowerPyx',
  url: 'https://www.powerpyx.com/gta-6-vice-city-club-de-futbol-collectible-card-set-locations/',
  checkedAt: '2026-12-05'
};

function card({ collectionId, number, nameEn, color, region, location, steps, character, missable, chapter, extraSrc, warning, group }) {
  const id = `card-${collectionId}-${number}-${nameEn}-${color}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return {
    id,
    type: 'card',
    nameRu: `${nameEn} (${color})`,
    nameEn: `${nameEn} (${color})`,
    category: 'Коллекционные карточки',
    collectionId,
    collectionNumber: number,
    color,
    variant: color,
    region,
    location,
    locationSteps: steps,
    characterRequired: character || null,
    missable: Boolean(missable),
    missableWarning: warning,
    chapterAvailable: chapter || 1,
    canDoLater: !missable,
    beforeNextChapter: group ? { chapter: chapter || 1, group } : undefined,
    sources: extraSrc ? [extraSrc] : [collectionId === 'vice-city-club-de-futbol' ? FUT : SRC]
  };
}

const ed = [
  card({ collectionId: 'ed-comics-universe', number: 28, nameEn: 'Femi-Nemesis', color: 'Bronze', region: 'Mariana County', location: 'Maroon Key, башня над дирижаблем', steps: ['Найдите дирижабль в Maroon Key.', 'Поднимитесь на башню с видом на него.', 'Карта лежит на верхней площадке.'] }),
  card({ collectionId: 'ed-comics-universe', number: 34, nameEn: 'Right Wing', color: 'Bronze', region: 'Mariana County', location: 'Key Lento, крыша 247 Gas', steps: ['Найдите 247 Gas в Key Lento.', 'За лестницей у Marbles burger поднимитесь на крышу.', 'Перепрыгните разрыв над колонками — карта на крыше заправки.'] }),
  card({ collectionId: 'ed-comics-universe', number: 9, nameEn: 'Diagnosis', color: 'Orange', region: 'Mariana County', location: 'Shoeless Keys, гнездо на Grassrivers Visitor Center', steps: ['Найдите Grassrivers Visitor Center в Shoeless Keys.', 'Лестниц нет — нужен вертолёт.', 'Карта в птичьем гнезде на крыше.'] }),
  card({ collectionId: 'ed-comics-universe', number: 14, nameEn: 'Vaccerine', color: 'Pink', region: 'Mariana County', location: 'Tola Bay, сарай за Lost Mines Souvenirs', steps: ['Lost Mines Souvenirs в Tola Bay.', 'Обойдите здание к открытому сараю сзади.', 'Карта внутри сарая.'] }),
  card({ collectionId: 'ed-comics-universe', number: 15, nameEn: 'Vaccerine', color: 'Orange', region: 'Mariana County', location: 'Capri, крыша Vivi’s Vegan Deli & Bakery', steps: ['Vivi’s Vegan Deli в Capri.', 'В переулке с двумя киосками найдите лестницу.', 'Карта на крыше пекарни.'] }),
  card({ collectionId: 'ed-comics-universe', number: 6, nameEn: 'General Surgeon', color: 'Orange', region: 'Vice-Dale County', location: 'Hamlet, Leonida Truck Stop, офис', steps: ['Leonida Truck Stop на Palmetto Ave, севернее Boone Speedway.', 'Войдите в здание, найдите служебный офис персонала.', 'Карта на деревянной полке в офисе.'] }),
  card({ collectionId: 'ed-comics-universe', number: 26, nameEn: 'Funny Bones', color: 'Pink', region: 'Vice-Dale County', location: 'Hamlet, Globe Oil Food Center, туалет персонала', steps: ['Globe Oil Food Center в Hamlet.', 'Пройдите в служебный санузел.', 'Карта в туалете персонала.'] }),
  card({ collectionId: 'ed-comics-universe', number: 32, nameEn: 'Ratface', color: 'Silver', region: 'Vice-Dale County', location: 'Hamlet, крыша за Layin’ Ink', steps: ['Найдите Layin’ Ink и Valentin’s Cuban Cuisine в Hamlet.', 'Поднимитесь по лестнице за кубинским кафе.', 'Карта на соединяющей крыше позади тату-салона.'] }),
  card({ collectionId: 'ed-comics-universe', number: 13, nameEn: 'Vaccerine', color: 'Blue', region: 'Vice-Dale County', location: 'Hamlet, билборд за Big Shots Ammu-Nation', steps: ['Big Shots Ammu-Nation в Hamlet.', 'За магазином лестница на галерею билборда.', 'Карта на площадке билборда.'] }),
  card({ collectionId: 'ed-comics-universe', number: 8, nameEn: 'Diagnosis', color: 'Pink', region: 'Vice-Dale County', location: 'Билборд на трассе Hamlet — Southside', steps: ['Трасса между Hamlet и Southside.', 'Лестница на галерею билборда.', 'Карта на площадке.'] }),
  card({ collectionId: 'ed-comics-universe', number: 35, nameEn: 'Right Wing', color: 'Silver', region: 'Vice-Dale County', location: 'Peacock Bay, ящик в переулке за Wells Rosa', steps: ['Wells Rosa в Peacock Bay.', 'Зайдите в переулок позади магазина.', 'Карта в ящике.'] }),
  card({ collectionId: 'ed-comics-universe', number: 1, nameEn: 'Capsule', color: 'Blue', region: 'Vice-Dale County', location: 'Tequesta, шахматный столик у Vice Seven Gym', steps: ['Vice Seven Condominiums Gym в Tequesta.', 'Открытая обеденная зона с шахматным столом.', 'Карта на столе.'] }),
  card({ collectionId: 'ed-comics-universe', number: 29, nameEn: 'Femi-Nemesis', color: 'Silver', region: 'Vice-Dale County', location: 'VCIA, стиралка в трейлере', steps: ['Жилой трейлер у VCIA.', 'Войдите внутрь.', 'Карта на стиральной машине.'] }),
  card({ collectionId: 'ed-comics-universe', number: 36, nameEn: 'Right Wing', color: 'Gold', region: 'Vice-Dale County', location: 'VCIA, Park Apartments, стол', steps: ['Park Apartments у VCIA.', 'Зайдите в одну из квартир.', 'Карта на столе.'] }),
  card({ collectionId: 'ed-comics-universe', number: 18, nameEn: 'Dr. Placebo', color: 'Orange', region: 'Vice-Dale County', location: 'Заброшенный гараж у Three Toe Lake', steps: ['Холм у Three Toe Lake, West Vice-Dale.', 'Заброшенный гараж.', 'Карта на полке.'] }),
  card({ collectionId: 'ed-comics-universe', number: 4, nameEn: 'General Surgeon', color: 'Blue', region: 'Vice-Dale County', location: '247 Gas Supermarket, доска в подсобке', steps: ['247 Gas Supermarket, West Vice-Dale.', 'Служебная подсобка.', 'Карта на доске объявлений.'] }),
  card({ collectionId: 'ed-comics-universe', number: 25, nameEn: 'Funny Bones', color: 'Blue', region: 'Vice-Dale County', location: 'Balsero, ящик в заброшенном трейлере', steps: ['Заброшенный трейлер в Balsero.', 'Кухня, ящик.', 'Карта в кухонном ящике.'] }),
  card({ collectionId: 'ed-comics-universe', number: 21, nameEn: 'MR.I', color: 'Orange', region: 'Vice-Dale County', location: 'Downtown, крыша Snakepit', steps: ['The Snakepit, Downtown.', 'Северо-западный угол: сломанная стена и лестница.', 'Карта на крыше.'] }),
  card({ collectionId: 'ed-comics-universe', number: 12, nameEn: 'Side Effect', color: 'Orange', region: 'Vice-Dale County', location: 'Rockridge, туалет Xero Gas Food Mart', steps: ['Xero Gas Food Mart в Rockridge.', 'Служебный туалет.', 'Карта на полу.'] }),
  card({ collectionId: 'ed-comics-universe', number: 30, nameEn: 'Femi-Nemesis', color: 'Gold', region: 'Vice-Dale County', location: 'La Perle, крыша у Janjak’s Garage', steps: ['Janjak’s Garage в La Perle.', 'Лестница на соседнюю крышу внутри зоны San4San — не светитесь.', 'Карта на крыше.'] }),
  card({ collectionId: 'ed-comics-universe', number: 16, nameEn: 'Dr. Placebo', color: 'Blue', region: 'Vice-Dale County', location: 'La Perle Coin Laundry, полка в гараже', steps: ['La Perle Coin Laundry.', 'Гараж прачечной.', 'Карта на полке.'] }),
  card({ collectionId: 'ed-comics-universe', number: 31, nameEn: 'Ratface', color: 'Bronze', region: 'Vice-Dale County', location: 'La Perle, диван напротив Pay ’n’ Spray', steps: ['Пустой дом напротив Pay ’n’ Spray в La Perle.', 'Войдите внутрь.', 'Карта на диване.'] }),
  card({ collectionId: 'ed-comics-universe', number: 7, nameEn: 'Diagnosis', color: 'Blue', region: 'Vice-Dale County', location: 'Crosstown, трейлер под эстакадой', steps: ['Трейлер под трассой в Crosstown.', 'Кухонная стойка.', 'Карта на столешнице.'] }),
  card({ collectionId: 'ed-comics-universe', number: 20, nameEn: 'MR.I', color: 'Pink', region: 'Vice-Dale County', location: 'Decor District, строительные леса', steps: ['Decor District, леса на здании.', 'Поднимитесь по лесам.', 'Карта на верхней площадке. PowerPyx обрывает описание на «scaffolding» — ориентир подтверждён, точный этаж на странице уточняйте по скриншоту.'] })
];

const fut = [
  card({ collectionId: 'vice-city-club-de-futbol', number: 1, nameEn: 'Gerry Northgate', color: 'White', region: 'Vice-Dale County', location: 'Ocean Beach, зелёная вышка спасателей', steps: ['Зелёная вышка спасателей на Ocean Beach.', 'Войдите внутрь.', 'Карта на столе.'] }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 2, nameEn: 'Lupin Juarez', color: 'White', region: 'Mariana County', location: 'Key Lento, тумба ТВ в трейлере', steps: ['Жилой трейлер в Key Lento.', 'Тумба под телевизором.'] }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 3, nameEn: 'Ayokunumi Kasimu', color: 'White', region: 'Kelly County', location: 'Port Gellhorn, верхняя скамья трибун', steps: ['Трибуны в Port Gellhorn.', 'Верхний ряд рядом с рюкзаком.'] }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 4, nameEn: 'Oskar Wolff', color: 'Silver', region: 'Vice-Dale County', location: 'Oldby Island, ступени к патио', steps: ['Квартира первого этажа на Oldby Island.', 'Маленькая лестница к патио.'] }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 5, nameEn: 'Oskar Wolff', color: 'White', region: 'Leonard County', location: 'Belville, палисадник у футбольных ворот', steps: ['Дом в Belville с воротами в палисаднике.', 'Карта у ворот.'] }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 6, nameEn: 'Oskar Wolff', color: 'Pink', region: 'Mariana County', location: 'Capri, офис склада, 2 этаж', steps: ['Склад в Capri.', 'Офис второго этажа, доска объявлений.'] }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 7, nameEn: 'Anne Florence', color: 'Silver', region: 'Vice-Dale County', location: 'Gloriana Key, полка в спасательной будке', steps: ['Спасательная будка Gloriana Key.', 'Карта на полке.'] }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 8, nameEn: 'Anne Florence', color: 'Teal', region: 'Vice-Dale County', location: 'Downtown, женская раздевалка Zenith', steps: ['Зал Zenith в Downtown.', 'Женская раздевалка, скамейка.', 'Дверь открывается только за Люсию.'], character: 'Lucia' }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 9, nameEn: 'Anne Florence', color: 'Pink', region: 'Vice-Dale County', location: 'Downtown, стойка проката', steps: ['Прокатный киоск Downtown.', 'Карта на прилавке.'] }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 10, nameEn: 'Ellie Burke', color: 'Silver', region: 'Kelly County', location: 'Ambrosia, красный дом с политической агитацией', steps: ['Красный дом в Ambrosia с плакатами во дворе.', 'Спальня, книжная полка.'] }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 11, nameEn: 'Ellie Burke', color: 'Teal', region: 'Vice-Dale County', location: 'Little Cuba, холодильник квартиры 2 этажа', steps: ['Единственная открытая квартира второго этажа в Little Cuba.', 'Карта на холодильнике.'] }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 12, nameEn: 'Ellie Burke', color: 'Pink', region: 'Leonard County', location: 'Belville, заднее крыльцо у Ammu-Nation', steps: ['Дом рядом с Ammu-Nation в Belville.', 'Маленькие деревянные ступени заднего крыльца.'] }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 13, nameEn: 'Renata Vasquez', color: 'Silver', region: 'Vice-Dale County', location: 'Bluegrass, могила Hermano – Had Zero Game', steps: ['Кладбище Bluegrass.', 'Надгробие «Hermano – Had Zero Game».'] }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 14, nameEn: 'Renata Vasquez', color: 'Teal', region: 'Mariana County', location: 'North Mariana, сарай со складным стулом', steps: ['Маленький сарай в углу North Mariana County.', 'Рядом складной стул.'] }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 15, nameEn: 'Renata Vasquez', color: 'Pink', region: 'Vice-Dale County', location: 'Decor District, травяная крыша', steps: ['Decor District, северная сторона здания, лестница.', 'Карта на озеленённой крыше.'] }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 16, nameEn: 'Ian Harris', color: 'Silver', region: 'Vice-Dale County', location: 'Ocean Beach, деревянная спасательная будка', steps: ['Деревянная будка спасателей Ocean Beach.', 'Карта на полке.'] }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 17, nameEn: 'Ian Harris', color: 'Gold', region: 'Vice-Dale County', location: 'Leaf Links, полка гаража особняка', steps: ['Особняк Leaf Links.', 'Гараж, полка.'] }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 18, nameEn: 'Ian Harris', color: 'Pink', region: 'Vice-Dale County', location: 'Adella Whittaker, 5 этаж, восточная квартира', steps: ['Adella Whittaker Condominium, Vice Beach.', 'Лифт на 5 этаж.', 'Восточная квартира, стол.'] }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 19, nameEn: 'Emma Croydon', color: 'Silver', region: 'Leonard County', location: 'Waning Sands, комод в гараже', steps: ['Гараж в Waning Sands.', 'Карта на комоде.'] }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 20, nameEn: 'Emma Croydon', color: 'Gold', region: 'Vice-Dale County', location: 'Downtown, сфера на крыше Badger', steps: ['Здание Badger, Downtown.', 'Крыша, основание гигантской сферы.'] }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 21, nameEn: 'Emma Croydon', color: 'Pink', region: 'Vice-Dale County', location: 'Ocean Beach, скамейка позади Venus Gym', steps: ['Venus Gym, Ocean Beach.', 'Задняя скамейка.'] }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 22, nameEn: 'Leon Correo', color: 'Silver', region: 'Vice-Dale County', location: 'Peacock Bay, доска у квартиры 017', steps: ['Комплекс в Peacock Bay, квартира 017.', 'Доска объявлений снаружи.'] }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 23, nameEn: 'Leon Correo', color: 'Gold', region: 'Mariana County', location: 'Capri, мрамор под огромным ТВ', steps: ['Особняк Capri, второй этаж.', 'Мраморная поверхность под огромным телевизором.'] }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 24, nameEn: 'Leon Correo', color: 'Pink', region: 'Vice-Dale County', location: 'Washington Island, ТВ квартиры 1 этажа', steps: ['Комплекс на Washington Island, первый этаж.', 'Рядом с телевизором.'] }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 25, nameEn: 'Sue Prettyman', color: 'White', region: 'Vice-Dale County', location: 'Southside, синяя стена у синего дома', steps: ['Синий дом в Southside.', 'Маленькая синяя стенка рядом.'] }),
  card({ collectionId: 'vice-city-club-de-futbol', number: 26, nameEn: 'Badge', color: 'Bronze', region: 'Vice-Dale County', location: 'Tequesta, футбольное поле на фасаде The Place', steps: ['The Place в Tequesta.', 'Поле высоко на стене, не на крыше.', 'Вертолёт или парашют с более высокого здания.'] })
];

const missable = [
  card({
    collectionId: 'delights-dancers',
    number: 1,
    nameEn: 'Vicki',
    color: 'Set',
    region: 'Kelly County',
    location: 'Starlet Motel, офисный санузел',
    chapter: 2,
    missable: true,
    group: 'missable',
    warning: 'После Checking Out точка недоступна. Набор для 100% можно пропустить, закрыв 15 других.',
    extraSrc: { name: 'PowerPyx', url: 'https://www.powerpyx.com/gta-6-delights-dancers-collectible-card-set-locations/', checkedAt: '2026-12-05' },
    steps: [
      'Starlet Motel, Port Gellhorn, пока мотель ещё ваш дом.',
      'Офис мотеля, не ваш номер.',
      'Санузел офиса, карта на полу у унитаза.',
      'Не проверяйте дверь ванной в своём номере, пока не заберёте карту — это старт Checking Out.'
    ]
  }),
  card({
    collectionId: 'los-santos-corkers',
    number: 2,
    nameEn: 'Victor Maravilla',
    color: 'Set',
    region: 'Kelly County',
    location: 'Starlet Motel, холодильник / кухня',
    chapter: 2,
    missable: true,
    group: 'missable',
    extraSrc: { name: 'PowerPyx', url: 'https://www.powerpyx.com/gta-6-all-collectible-card-sets-locations/', checkedAt: '2026-12-05' },
    warning: 'PowerPyx и Push Square: холодильник кухни мотеля. После главы 2 точка закрывается.',
    steps: [
      'Общая кухня / зона Starlet Motel.',
      'Карта на холодильнике.',
      'Заберите до Checking Out.'
    ]
  }),
  card({
    collectionId: 'delights-dancers',
    number: 99,
    nameEn: 'Bryson Powers',
    color: 'Set',
    region: 'Kelly County',
    location: 'Starlet Motel, стиральная машина',
    chapter: 2,
    missable: true,
    group: 'unconfirmed',
    extraSrc: { name: 'Leonipedia citing Beebom', url: 'https://leonipedia.com/guides/missables/', checkedAt: '2026-12-05' },
    warning: 'Только Beebom. PowerPyx в обзоре наборов называет две пропускаемые карты мотеля, не три.',
    steps: [
      'Прачечная Starlet Motel.',
      'Карта на стиральной машине.',
      'Подтверждение слабее, чем у Vicki: заберите на всякий случай.'
    ]
  })
];

const cards = [...ed, ...fut, ...missable];
fs.writeFileSync('content/collectibles.json', JSON.stringify(cards, null, 2));
console.log('cards', cards.length);
