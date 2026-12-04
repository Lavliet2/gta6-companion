import fs from 'node:fs';

const existing = JSON.parse(fs.readFileSync('content/collectibles.json', 'utf8'));
const byId = new Map(existing.map((c) => [c.id, c]));
byId.delete('card-los-santos-corkers-2-victor-maravilla-set');

const FLA = { name: 'PowerPyx', url: 'https://www.powerpyx.com/gta-6-vice-city-flamingos-collectible-card-set-locations/', checkedAt: '2026-12-05' };
const COR = { name: 'PowerPyx', url: 'https://www.powerpyx.com/gta-6-los-santos-corkers-collectible-card-set-locations/', checkedAt: '2026-12-05' };

function put(collectionId, number, nameEn, color, region, location, steps, extra = {}) {
  const id = `card-${collectionId}-${number}-${nameEn}-${color}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  byId.set(id, {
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
    chapterAvailable: 1,
    canDoLater: true,
    sources: extra.sources || [collectionId.includes('flamingo') ? FLA : COR],
    ...extra
  });
}

const flamingos = [
  [1, 'Sammy Woodsworth', 'White', 'Kelly County', 'Port Gellhorn, отдельно стоящий гараж', ['Взломайте маленький отдельно стоящий гараж.', 'Карта на шкафу слева.']],
  [2, 'Jude Flores', 'White', 'Mariana County', 'Key Lento, патио квартиры 13', ['Apartment #13 в Key Lento.', 'Карта на патио.']],
  [3, 'Charlie Spears', 'White', 'Vice-Dale County', 'Little Cuba, холодильник синего дома', ['Синий дом в Little Cuba.', 'Кухня, холодильник.']],
  [4, 'Bill Norton', 'White', 'Vice-Dale County', 'Southside, балкон E-Z Kwik', ['E-Z Kwik, второй этаж.', 'Балкон на кирпичной арке.']],
  [5, 'Thunder Lee', 'White', 'Leonard County', 'Belville, dugout бейсбольного поля', ['Бейсбольное поле Belville.', 'Скамейка в dugout.']],
  [6, 'Julian Hall', 'White', 'Vice-Dale County', 'Balsero, микроволновка в комнате отдыха АЗС', ['АЗС Balsero, комната отдыха.', 'Карта на микроволновке.']],
  [7, 'Angel Cienfuegos', 'Silver', 'Leonard County', 'Belville, гараж дома с зелёным флагом Cellerica', ['Дом с зелёным флагом Cellerica.', 'Гараж, шкаф.']],
  [8, 'Angel Cienfuegos', 'Pink', 'Mariana County', 'Abismo Key, столб за пляжными домами', ['Деревянный настил за пляжными домами Abismo Key.', 'Карта на столбе ограды.']],
  [9, 'Angel Cienfuegos', 'Blue', 'Kelly County', 'Buckskin Swamp, комната персонала АЗС', ['АЗС Buckskin Swamp, нужно взломать.', 'Служебка, сверху микроволновки.']],
  [10, 'Elias Delgado', 'Silver', 'Mariana County', 'Watson Bay, верстак гаража JD’s Fabrication', ['Отдельный гараж рядом со складом JD’s Fabrication.', 'Верстак.']],
  [11, 'Elias Delgado', 'Pink', 'Vice-Dale County', 'Ocean Beach, диван в переулке жёлтой кондо', ['Жёлтое кондо Ocean Beach.', 'Задний переулок, под диваном.']],
  [12, 'Elias Delgado', 'Blue', 'Kelly County', 'Emerald Springs, перила хижины над рекой', ['Небольшая хижина над рекой.', 'Карта на перилах.']],
  [13, 'Harold Toye', 'Silver', 'Lummox County', 'Grayson, кресло-качалка под флагом США', ['Деревянный дом с флагом сбоку.', 'Под креслом-качалкой.']],
  [14, 'Harold Toye', 'Pink', 'Leonard County', 'Vinewood Beach, полка гаража у розового дома', ['Юг острова, отдельный гараж у розового дома.', 'Полка.']],
  [15, 'Harold Toye', 'Blue', 'Vice-Dale County', 'Peacock Bay, складной стул у гаража Keep Clear', ['Гараж с надписью Keep Clear.', 'Под складным стулом.']],
  [16, 'Julian Cruz', 'Bronze', 'Kelly County', 'Port Gellhorn, книжная полка в трейлере', ['Трейлер нужно взломать.', 'Книжная полка.']],
  [17, 'Julian Cruz', 'Silver', 'Mariana County', 'Watson Bay, балкон здания с магазинами', ['Здание с несколькими магазинами.', 'Леса, затем балкон сзади.']],
  [18, 'Julian Cruz', 'Gold', 'Vice-Dale County', 'Little Cuba, офис Spire Theatre', ['Spire Theatre сразу к югу от лавки Ясмани.', 'Маленький офис на северной стороне длинного коридора, доска.']],
  [19, 'Mateo Caballero', 'Bronze', 'Kelly County', 'Frogswater, клетка #2 у Dino Golf', ['Битые клетки рядом с Dino Golf.', 'Клетка №2.']],
  [20, 'Mateo Caballero', 'Silver', 'Vice-Dale County', 'La Perle, спальня к северу от Ammu-Nation', ['Дом сразу к северу от Ammu-Nation у Zenon’s Pawn Shop.', 'Спальня.']],
  [21, 'Mateo Caballero', 'Gold', 'Mariana County', 'Watson Bay, орлиное гнездо на водонапорной башне', ['Длинная лестница, затем короткая на вершину водонапорной башни.', 'Внутри орлиного гнезда.']],
  [22, 'Ulysses Whitlock', 'Bronze', 'Mariana County', 'Capri, строение за Nola and Oscar’s Seafood', ['Задняя сторона Nola and Oscar’s Seafood.', 'Маленькое здание между двумя корпусами.']],
  [23, 'Ulysses Whitlock', 'Silver', 'Vice-Dale County', 'Tequesta, крыша с вертолётной площадкой', ['К востоку от Grand Majestic Gym, здание с helipad.', 'Лифт на крышу, верх винтовой лестницы.']],
  [24, 'Ulysses Whitlock', 'Gold', 'Kelly County', 'Ambrosia, радиовышка над бейсбольным полем', ['Радиовышка с видом на поле.', 'Самый верх.']]
];
for (const row of flamingos) put('vice-city-flamingos', ...row);

put('los-santos-corkers', 15, 'Samuel Buono', 'Set', 'Mariana County', 'Watson Bay, скамейка на переднем крыльце', ['Второй этаж, переднее крыльцо, скамейка.']);
put('los-santos-corkers', 10, 'Jonah Clemmons', 'Set', 'Mariana County', 'Watson Bay, спальня справа', ['Проход мимо женщины в коридоре.', 'Спальня справа, подставка.']);
put('los-santos-corkers', 13, 'Samuel Buono', 'Set', 'Mariana County', 'Grassrivers, радиовышка', ['Верх радиовышки, распределительная коробка.']);
put('los-santos-corkers', 9, 'Terrence Jackson', 'Set', 'Mariana County', 'Grassrivers, пол у билетной кассы', ['Скамейка ближе всего к окну, где продают билеты.', 'Карта на полу.']);
put('los-santos-corkers', 18, 'Franklin Turner', 'Set', 'Mariana County', 'Capri, стол у лестницы на 3 этаж', ['Второй этаж, стол у основания лестницы на третий.']);
put('los-santos-corkers', 5, 'Xavier Gomez', 'Set', 'Vice-Dale County', 'Hamlet, холодильник офиса автомойки', ['Офис автомойки, холодильник.']);
put('los-santos-corkers', 6, 'Jesus De Fuente', 'Set', 'Vice-Dale County', 'Hamlet, перила второго этажа', ['Второй этаж, перила.']);
put('los-santos-corkers', 12, 'Jonah Clemmons', 'Set', 'Vice-Dale County', 'Southside, крыша у стула', ['Крыши Southside, рядом со стулом.']);
put('los-santos-corkers', 1, 'Aoi Watanabe', 'Set', 'Vice-Dale County', 'Peacock Bay, перила над торговым центром', ['Самая высокая точка здания со шезлонгами над молом.', 'Карта с перил.']);
put('los-santos-corkers', 23, 'Anthony Herndon', 'Set', 'Vice-Dale County', 'VCIA, комната за Lost & Found', ['Комната за бюро находок, стол.', 'Вход вызывает полицию.']);
put('los-santos-corkers', 11, 'Jonah Clemmons', 'Set', 'Vice-Dale County', 'Salton, шахматный стол', ['Шахматный стол под навесом.']);
put('los-santos-corkers', 24, 'Anthony Herndon', 'Set', 'Vice-Dale County', 'Tequesta, сейф в гараже хранения', ['Гараж хранения, сейф.']);
put('los-santos-corkers', 14, 'Samuel Buono', 'Set', 'Vice-Dale County', 'Tequesta, скамейка трамвайной станции', ['Трамвайная станция, скамейка.']);
put('los-santos-corkers', 20, 'Carlos Larios', 'Set', 'Vice-Dale County', 'Balsero, пробковая доска почты', ['US National Mail Service, пробковая доска.']);
put('los-santos-corkers', 21, 'Carlos Larios', 'Set', 'Vice-Dale County', 'Rockridge, крыша у стульев', ['Крыша, пол у стульев.']);
put('los-santos-corkers', 19, 'Carlos Larios', 'Set', 'Vice Beach', 'Ocean Beach, навес у холодильника', ['Под навесом у кулера.']);
put('los-santos-corkers', 3, 'Si-Woo Choo', 'Set', 'Vice Beach', 'Washington Beach, закрытая стойка напитков', ['Закрытая стойка refreshments.']);
put('los-santos-corkers', 16, 'Franklin Turner', 'Set', 'Leonard County', 'Belville, гараж, скамейка у биты', ['Гараж, скамейка рядом с бейсбольной битой.']);
put('los-santos-corkers', 8, 'Terrence Jackson', 'Set', 'Leonard County', 'Belville, шезлонг у бассейна', ['Пол рядом с шезлонгом.']);
put('los-santos-corkers', 17, 'Franklin Turner', 'Set', 'Leonard County', 'Waning Sands, прилавок в глубине гаража', ['Гараж, дальний прилавок.']);
put('los-santos-corkers', 2, 'Victor Maravilla', 'Set', 'Kelly County', 'Ambrosia, скамейка у туалетов', ['Скамейка сразу снаружи туалетов в Ambrosia.'], {
  conflicts: 'Страница набора PowerPyx ставит карту 2 в Ambrosia у туалетов и не помечает её пропускаемой. Completegta6 и часть гайдов пишут, что Victor Maravilla лежит на холодильнике Starlet Motel и пропадает после главы 2. Заберите обе точки, если успеете: Ambrosia точно существует на странице набора от 1 декабря 2026.',
  missable: false,
  beforeNextChapter: { chapter: 2, group: 'unconfirmed' }
});
put('los-santos-corkers', 22, 'Anthony Herndon', 'Set', 'Kelly County', 'Frogswater, скамейка в отдельном гараже', ['Отдельный гараж, скамейка.']);
put('los-santos-corkers', 7, 'Terrence Jackson', 'Set', 'Lummox County', 'East Lummox, контейнер с гномами', ['Участок с садовыми гномами, контейнер.']);
put('los-santos-corkers', 4, 'Miguel Ayala', 'Set', 'Lummox County', 'Moreau, бетонная стена за Ranger Station', ['За Ranger Station, бетонная стена.']);

fs.writeFileSync('content/collectibles.json', JSON.stringify([...byId.values()], null, 2));
console.log('cards', byId.size);
