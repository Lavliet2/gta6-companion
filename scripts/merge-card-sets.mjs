import fs from 'node:fs';

const existing = JSON.parse(fs.readFileSync('content/collectibles.json', 'utf8'));
const byId = new Map(existing.map((c) => [c.id, c]));

const SRC_DEL = {
  name: 'PowerPyx',
  url: 'https://www.powerpyx.com/gta-6-delights-dancers-collectible-card-set-locations/',
  checkedAt: '2026-12-05'
};
const SRC_BY = {
  name: 'PowerPyx',
  url: 'https://www.powerpyx.com/gta-6-backyard-wrestling-collectible-card-set-locations/',
  checkedAt: '2026-12-05'
};

function add(card) {
  const id = `card-${card.collectionId}-${card.number}-${card.nameEn}-${card.color}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  byId.set(id, { id, type: 'card', nameRu: `${card.nameEn} (${card.color})`, nameEn: `${card.nameEn} (${card.color})`, category: 'Коллекционные карточки', ...card, id });
}

const delights = [
  { number: 4, nameEn: 'Thelma', color: 'Set', region: 'Mariana County', location: 'Key Lento, Badger R&D Tower', locationSteps: ['Найдите Badger R&D Tower в Key Lento.', 'Поднимитесь в диспетчерскую наверху.', 'Карта рядом с маленьким телевизором.'] },
  { number: 18, nameEn: 'Chip', color: 'Set', region: 'Mariana County', location: 'Watson Bay, дом, туалет', locationSteps: ['Дом в Watson Bay, поднимитесь по лестнице.', 'Налево и прямо в ванную.', 'Карта на крышке унитаза.'] },
  { number: 2, nameEn: 'Nicole', color: 'Set', region: 'Vice-Dale County', location: 'Hamlet, средний корпус квартир', locationSteps: ['Средний блок квартир в Hamlet.', 'Предпоследняя квартира справа.', 'Карта на столике у кровати.', 'PowerPyx в одной строке пишет Mariana County > Hamlet; Hamlet относится к Vice-Dale — сверяйте по карте.'] },
  { number: 16, nameEn: 'Mario', color: 'Set', region: 'Vice-Dale County', location: 'Southside, крыша очистных', locationSteps: ['Очистные сооружения Southside.', 'Лестницы сзади на крышу.', 'Карта на уступе у синего пластикового стула.'] },
  { number: 14, nameEn: 'Cyrus', color: 'Set', region: 'Vice-Dale County', location: 'Salton, Park Apartments, холодильник', locationSteps: ['Park Apartments, верхний этаж.', 'Предпоследняя квартира.', 'Карта на холодильнике на кухне.'] },
  { number: 6, nameEn: 'Kandi', color: 'Set', region: 'Vice-Dale County', location: 'Little Cuba, Farmacia Tu Salud', locationSteps: ['Farmacia Tu Salud, Little Cuba.', 'Первая квартира второго этажа.', 'Карта на закрытом унитазе в ванной.'] },
  { number: 7, nameEn: 'Crystal', color: 'Set', region: 'Vice-Dale County', location: 'Downtown, каменный балкон в переулке', locationSteps: ['Переулок с главной дороги Downtown.', 'Snap Gun на дверь, первая дверь справа, затем налево, два пролёта.', 'Справа взломайте дверь слева или снова Snap Gun (после Yasmani, глава 3).', 'Карта под стулом на каменном балконе.'] },
  { number: 8, nameEn: 'Tracy', color: 'Set', region: 'Vice City', location: 'Salton, крыша восточнее старта Hit ’n’ Run VC', locationSteps: ['Здание к востоку от старта гонки Hit ’n’ Run VC — Salton.', 'Лестница сзади на комнату на крыше.'] },
  { number: 10, nameEn: 'Perla', color: 'Set', region: 'Leonard County', location: 'Northern Balsero, контейнерный кран', locationSteps: ['Лестницы с земли на контейнерный транспортёр.', 'Сзади диспетчерской на электрощитке.'] },
  { number: 13, nameEn: 'Lucky', color: 'Set', region: 'Vice-Dale County', location: 'La Perle, трейлер с синей беседкой', locationSteps: ['Угол Caldonia Blvd и NW 9th Avenue.', 'Трейлер с синей беседкой.', 'Спальня, комод.'] },
  { number: 12, nameEn: 'Daisy', color: 'Set', region: 'Vice-Dale County', location: 'La Perle, Xero, доска в подсобке', locationSteps: ['Заправка Xero в La Perle.', 'Служебка в глубине, комната с холодильником и микроволновкой.', 'Карта приколота к пробковой доске справа.'] },
  { number: 17, nameEn: 'Lance', color: 'Set', region: 'Vice-Dale County', location: 'Ocean Beach, спасательная кабина', locationSteps: ['Спасательная кабина Ocean Beach.', 'На столе рядом с ноутбуком.'] },
  { number: 1, nameEn: 'Vicki', color: 'Set', region: 'Kelly County', location: 'Starlet Motel, офисный туалет', missable: true, missableUntil: 'Конец главы 2', beforeNextChapter: { chapter: 2, group: 'missable' }, locationSteps: ['Офис Starlet Motel, не ваш номер.', 'Санузел, карта на полу у унитаза.', 'Точка закрывается после Checking Out.'] },
  { number: 15, nameEn: 'Officer XXX', color: 'Set', region: 'Kelly County', location: 'Delights, туалет, стойка у раковин', characterRequired: 'Jason', chapterAvailable: 2, locationSteps: ['Клуб Delights, Port Gellhorn.', 'Доступно после Afternoon Delight, затем вернуться в главу 3.', 'Туалет, прилавок у раковин.', 'В скобках PowerPyx указывает Jason.'] },
  { number: 3, nameEn: 'Harley', color: 'Set', region: 'Kelly County', location: 'Delights, восточная кабинка', locationSteps: ['Delights, маленькая кабинка у восточной стены.', 'Если не взяли в главе 2, в клуб можно вернуться позже.'] },
  { number: 5, nameEn: 'Amber', color: 'Set', region: 'Kelly County', location: 'Draper Island, жёлтый телефонный ящик', locations: [{ id: 'amber-draper', place: 'Draper Island, северная сторона здания у постов охраны, жёлтый ящик. Это здание с Karin Futo для Мозеса.', steps: ['Южный край Draper Island, северная сторона здания у постов.', 'Жёлтый телефонный ящик.'] }, { id: 'amber-ocean', place: 'Ocean Beach, крыша к западу от Cafe Orquidea', steps: ['Здание сразу к западу от Cafe Orquidea.', 'Поднимитесь по лестнице здания ещё западнее и спрыгните.', 'Жёлтый ящик на крыше.'] }], locationSteps: ['Основная точка: жёлтый ящик на Draper Island.', 'Дубликат: крыша к западу от Cafe Orquidea. Второй экземпляр не даёт прогресс набора, только деньги.'] },
  { number: 11, nameEn: 'Cleo', color: 'Set', region: 'Lummox County', location: 'Kalaga Reservoir, белое здание', locationSteps: ['Белое здание перед Kalaga Reservoir, Mount Kalaga.', 'Карта на большой батарее в дальнем правом углу.'] },
  { number: 9, nameEn: 'Nevaeh', color: 'Set', region: 'Lummox County', location: 'Bonanza, дом на обрыве', locationSteps: ['К югу от Bonanza.', 'Здание, которое наполовину свисает с обрыва.', 'PowerPyx обрезает описание внутри — ищите по этому ориентиру.'] }
];

for (const card of delights) {
  add({ collectionId: 'delights-dancers', category: 'Коллекционные карточки', sources: [SRC_DEL], chapterAvailable: card.chapterAvailable || 1, canDoLater: !card.missable, ...card });
}

const yard = [
  { number: 10, nameEn: 'L.Heavy', color: 'Set', region: 'Mariana County', location: 'Watson Bay, контейнерный кран', locationSteps: ['Лестницы на рельсовый контейнерный транспортёр.', 'Обойдите, пригнитесь под механической рукой.', 'Карта на уступе с другой стороны переходной площадки.'] },
  { number: 12, nameEn: 'Danny McClean', color: 'Set', region: 'Mariana County', location: 'Watson Bay, задний двор розового дома', locationSteps: ['Розовый дом в Watson Bay.', 'Сзади открытая площадка с тренажёрами.', 'Карта на полу у журнала и груши.'] },
  { number: 4, nameEn: "Cherry O'Glade", color: 'Set', region: 'Mariana County', location: 'Seabell Avenue, жёлтый вагон', locationSteps: ['Заброшенный жёлтый вагон у Seabell Avenue.', 'Запрыгните в проём.', 'Карта на полу у мусора.'] },
  { number: 1, nameEn: 'Chico Bonez', color: 'Set', region: 'Vice-Dale County', location: 'Hamlet, ринг Backyard American Mania', locationSteps: ['Зелёно-белый дом в Hamlet.', 'Задний двор у реслинг-ринга.'] },
  { number: 2, nameEn: 'Judas Sterling', color: 'Set', region: 'Vice-Dale County', location: 'Gloriana Key, крыша заброшенного стадиона', locationSteps: ['Заброшенный стадион Gloriana Key.', 'Площадка над сиденьями, лестница на крышу.', 'Сразу после люка налево у садовых гномов.'] },
  { number: 5, nameEn: 'Katie K', color: 'Set', region: 'Vice-Dale County', location: 'Rockridge, крыша Harper Simmons Legal', locationSteps: ['Harper Simmons Legal Services.', 'Лифт справа на крышу, дверь напротив лестницы.', 'За выходом на уступе у пластиковых стульев. Можно сесть на вертолёте.'] },
  { number: 3, nameEn: 'Axel Hughes', color: 'Set', region: 'Leonard County', location: 'Ambrosia, диван у трейлера', locationSteps: ['Задний двор в Ambrosia.', 'Чёрный диван перед зелёно-белым трейлером.'] },
  { number: 8, nameEn: 'Shovel', color: 'Set', region: 'Kelly County', location: 'Wild Hog Point, трейлер на пляже', locationSteps: ['Трейлер на пляже Wild Hog Point.', 'Гостиная, столик между двумя креслами.'] },
  { number: 9, nameEn: 'Blood Smith', color: 'Set', region: 'Kelly County', location: 'Manifest Canyon, дом на дереве', locationSteps: ['Лагерь с тремя домами на деревьях.', 'Лестница в дом с красным тентом.', 'Карта на полу у маленького стула.'] },
  { number: 11, nameEn: 'J.D. Wild', color: 'Set', region: 'Lummox County', location: 'Grayson, жёлтый ящик на задней террасе', locations: [{ id: 'jd-grayson', place: 'Дом к северу от Pay ’n’ Spray — Grayson, жёлтый ящик на задней террасе', steps: ['Город Grayson, дом сразу к северу от Pay ’n’ Spray.', 'Жёлтый ящик на задней колоде.'] }, { id: 'jd-grassrivers', place: 'Grassrivers, хижина во рту аллигатора у Manatee Motel', steps: ['Северо-восток от точки Kingfishers у Manatee Motel.', 'Хижина во рту обезглавленного аллигатора.'] }], locationSteps: ['Основная точка: жёлтый ящик в Grayson.', 'Дубликат: хижина-аллигатор у Grassrivers.'] },
  { number: 6, nameEn: 'Chrissy DeAngelo', color: 'Set', region: 'Lummox County', location: 'The Boulder Cabin, крыльцо', locationSteps: ['The Boulder Cabin, Mount Kalaga National Park.', 'Крыльцо, пол у входной двери и рюкзака.'] },
  { number: 7, nameEn: 'Luke X', color: 'Set', region: 'Lummox County', location: 'Mount Kalaga, серо-красный трейлер', locationSteps: ['Серо-красный трейлер в нацпарке.', 'Спальня, туалетный столик.'] }
];

for (const card of yard) {
  add({ collectionId: 'backyard-wrestling', sources: [SRC_BY], chapterAvailable: 1, canDoLater: true, ...card });
}

const all = [...byId.values()];
fs.writeFileSync('content/collectibles.json', JSON.stringify(all, null, 2));
console.log('total cards', all.length);
