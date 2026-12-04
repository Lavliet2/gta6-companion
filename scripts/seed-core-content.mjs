import fs from 'node:fs';
import path from 'node:path';

const SRC = {
  name: 'PC Gamer',
  url: 'https://www.pcgamer.com/games/grand-theft-auto/gta-6-mission-list/',
  checkedAt: '2026-12-05'
};
const PP = {
  name: 'PowerPyx',
  url: 'https://www.powerpyx.com/gta-6-full-walkthrough-all-missions/',
  checkedAt: '2026-12-05'
};
const LEO = {
  name: 'Leonipedia',
  url: 'https://leonipedia.com/guides/missables/',
  checkedAt: '2026-12-05'
};

function slug(en) {
  return 'mission-' + en
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const story = [
  [1, 1, 'Prologue', 'Пролог', 'Люсия встречается с консультантом. Открывает игру и задаёт тон её линии.', ['Lucia']],
  [1, 2, 'Gone Fishing', 'Рыбалка', 'Джейсон и Донни занимаются контрабандой. Опционально: забрать кэш из бело-красного трейлера ради «профессиональной» репутации.', ['Jason', 'Donnie'], { missable: true, missableUntil: 'Только во время миссии', beforeNextChapter: { chapter: 1, group: 'recommended' } }],
  [1, 3, 'Gear Up', 'Вооружение', 'Джейсон покупает длинноствольное оружие.', ['Jason']],
  [1, 4, 'Just A Scratch', 'Царапина', 'Джейсон чинит свой Ganado.', ['Jason']],
  [1, 5, 'Lab Fees', 'Лабораторные', 'Джейсон собирает ренту.', ['Jason']],
  [1, 6, 'Unwanted Attention', 'Ненужное внимание', 'Кэл и Джейсон едут в Hamlet.', ['Jason', 'Cal']],
  [1, 7, 'Pipework', 'Трубы', 'Джейсон чинит дом. В конце двора можно забрать 3 сигары Macizo — точка главы 1.', ['Jason'], { missable: true, missableUntil: 'Конец главы 1', beforeNextChapter: { chapter: 1, group: 'missable' } }],
  [1, 8, 'Hey Arnold!', 'Эй, Арнольд!', 'Брайан, Джейсон и Кэл ищут брокера.', ['Jason', 'Brian', 'Cal']],
  [1, 9, 'Island Dreams', 'Островные мечты', 'Джейсон ныряет. После миссии позже позвонит Кентон и откроет клады.', ['Jason', 'Kenton']],
  [1, 10, 'Feng Shui', 'Фэншуй', 'Джейсон и Кэл перевозят мебель. После миссии Кэл пишет про рыбалку к западу от Key Lento.', ['Jason', 'Cal']],
  [1, 11, 'Coming Home', 'Возвращение домой', 'Люсия выходит. ScreenRant: если дом починен к этому моменту, катсцена это показывает.', ['Jason', 'Lucia']],
  [1, 12, 'Buck Me', 'Buck Me', 'Джейсон и Люсия открывают семейные накопления. К концу главы положите лимит в BuckMe — эти деньги не сгорают.', ['Jason', 'Lucia'], { beforeNextChapter: { chapter: 1, group: 'must' } }],
  [1, 13, 'Clean Up After Donnie', 'За Донни', 'Джейсон забирает пакет.', ['Jason', 'Donnie']],
  [1, 14, 'Down to Earth', 'Приземление', 'Совместная контрабанда. Утро после миссии Люсия может предложить медитацию на балконе.', ['Jason', 'Lucia']],
  [1, 15, 'Clear Skies', 'Чистое небо', 'Джейсон и Донни едут к байкерам.', ['Jason', 'Donnie']],
  [1, 16, 'Day Release', 'Дневной выход', 'Маттиа, Джейсон и Люсия гуляют. На яхте — очки для Люсии, точка главы 1.', ['Jason', 'Lucia', 'Mattia'], { missable: true, missableUntil: 'Конец главы 1', beforeNextChapter: { chapter: 1, group: 'missable' } }],
  [1, 17, 'Swamped', 'Заболоченные', 'Встреча с Kingfishers. После миссии Донни больше не скупщик.', ['Jason', 'Brian', 'Lorrie', 'Donnie'], { missable: true, missableUntil: 'После миссии Донни пропадает как скупщик', beforeNextChapter: { chapter: 1, group: 'recommended' } }],
  [1, 18, 'Don Gone', 'Донни', 'Поездка к трейлеру Донни. PC Gamer скрывает название; gtadb и Leonipedia подтверждают Don Gone. В багажнике машины — уникальный H&L .38, в трейлере — авиаторы. Точки закрываются с главой.', ['Jason', 'Donnie'], { spoilerChapter: 1, missable: true, missableUntil: 'Конец главы 1', beforeNextChapter: { chapter: 1, group: 'missable' }, conflicts: 'PC Gamer заменяет название на redacted. Имя миссии подтверждено gtadb и Leonipedia.' }],
  [1, 19, 'Recalibration', 'Перекалибровка', 'Вечер с Кэлом.', ['Jason', 'Lucia', 'Cal']],
  [1, 20, 'Tourist Trap', 'Туристическая ловушка', 'Забрать Люсию с работы и выполнить заказ. Точка невозврата главы 1: дом Key Lento исчезает, наличные вне Family Savings теряются.', ['Jason', 'Lucia'], { missable: true, missableUntil: 'Старт миссии закрывает фрироам главы 1', beforeNextChapter: { chapter: 1, group: 'must' } }],
  [1, 21, 'Home Sweet Home', 'Дом, милый дом', 'Люсия возвращается. Можно незаметно вызвать друга и получить куртку Энди — одно из мелких дел главы 1.', ['Lucia', 'Jason'], { missable: true, missableUntil: 'Во время миссии', beforeNextChapter: { chapter: 1, group: 'missable' } }],
  [1, 22, 'Discharge Time', 'Выписка', 'Люсия проверяет Джейсона. Конец главы 1.', ['Lucia', 'Jason']],

  [2, 1, "What's in the Bag?", 'Что в сумке?', 'Прибытие в Port Gellhorn. Открывает главу 2 и трофей Paradise Lost.', ['Jason', 'Lucia']],
  [2, 2, 'Ambulance Chaser', 'Охотник за скорой', 'Люсия избавляется от скорой.', ['Lucia']],
  [2, 3, 'Just Moved In', 'Только заехали', 'Люсия ходит по магазинам.', ['Lucia']],
  [2, 4, "Girls' Trip", 'Девичья поездка', 'Люсия заводит подругу.', ['Lucia']],
  [2, 5, 'Moses', 'Моисей', 'Люсия получает slim jim. После миссии можно сдавать машины без трекера в гараж Мозеса.', ['Lucia', 'Moses']],
  [2, 6, 'Daily Driver', 'Ежедневный драйвер', 'Люсия угоняет машину. Открывает приложение Vice City Real Estate для гаражей.', ['Lucia']],
  [2, 7, 'Slam Dunk', 'Данк', 'Данк и Люсия работают вместе.', ['Lucia', 'Dunk']],
  [2, 8, 'Breakfast Run', 'Завтрак', 'Вафли. Трофей Trust.', ['Jason', 'Lucia']],
  [2, 9, 'Coffee Break', 'Кофе-брейк', 'Планирование. После миссии открывается совместный фрироам, квесты Билли и Брета.', ['Jason', 'Lucia']],
  [2, 10, 'Afternoon Delight', 'Дневное удовольствие', 'Стрип-клуб Delights. После миссии — пул в кабаре; доступность после переезда спорная.', ['Jason', 'Lucia'], { beforeNextChapter: { chapter: 2, group: 'recommended' } }],
  [2, 11, 'Checking Out', 'Выселение', 'Переезд в Vice City. Стартует от двери ванной в номере при $15 000. Мотель перестаёт быть домом.', ['Jason', 'Lucia'], { beforeNextChapter: { chapter: 2, group: 'must' } }],

  [3, 1, 'Welcome to Vice City', 'Добро пожаловать в Vice City', 'Знакомство с Dre’Quan. Открывает главу 3 и трофей Tits Ass Drug Money.', ['Jason', 'Lucia', "Dre'Quan"]],
  [3, 2, "Dealer's Choice", 'Выбор дилера', 'Джейсон проводит сделку.', ['Jason']],
  [3, 3, 'Meet the Heders', 'Знакомство с Хедерами', 'Двойное свидание.', ['Jason', 'Lucia']],
  [3, 4, 'Dubious Provenance', 'Сомнительное происхождение', 'Антикварный магазин. Если статую откажут Halifax, возьмите части 2–3 до конца главы — иначе пропадут.', ['Jason', 'Lucia'], { missable: true, missableUntil: 'Конец главы 3 для частей 2–3', beforeNextChapter: { chapter: 3, group: 'missable' } }],
  [3, 5, 'Mami Knows Best', 'Мами лучше знает', 'Люсия встречается с родственницей.', ['Lucia']],
  [3, 6, 'South Leonida Real Estate', 'Недвижимость Южной Леониды', 'Стычка Люсии с M7. У PC Gamer стоит раньше, у gtadb — позже в главе. Порядок в игре сверяйте по иконкам.', ['Lucia'], { conflicts: 'PC Gamer ставит миссию шестой в главе 3; gtadb — ближе к концу главы. Оба источника согласны, что миссия существует.' }],
  [3, 7, 'Tyrone', 'Тайрон', 'Джейсон просит работу у Тайрона.', ['Jason', 'Tyrone']],
  [3, 8, 'Here, Kitty Kitty', 'Киса-киса', 'Поиск Чарльза. После миссии у Джейсона открывается линия лабораторий Kitty Litter.', ['Jason', 'Tyrone']],
  [3, 9, 'Car Services', 'Автосервис', 'Ещё одно угон для Люсии. PC Gamer: Car Services; gtadb: Car Service.', ['Lucia']],
  [3, 10, 'Top Billing', 'Главный номер', 'Концерт с Dre’Quan.', ['Jason', 'Lucia', "Dre'Quan"]],
  [3, 11, 'Boobie Time', 'Время Буби', 'Джейсон возит Буби.', ['Jason', 'Boobie']],
  [3, 12, 'First Impressions', 'Первое впечатление', 'Знакомство с Раулем.', ['Jason', 'Lucia', 'Raul']],
  [3, 13, 'Caught Slipping', 'Поймали врасплох', 'Пара предотвращает ограбление.', ['Jason', 'Lucia']],
  [3, 14, 'Crosstown Traffic', 'Пробки Crosstown', 'Люсия ведёт хвост за гангстером.', ['Lucia']],
  [3, 15, 'Credit Check', 'Кредитная история', 'База Рауля. Открывает Dye Pack Jammer, банки и Payday Loans.', ['Jason', 'Lucia', 'Raul']],
  [3, 16, 'Steal the Zorruso for Randy', 'Угон Zorrusso для Рэнди', 'Угон спорткара и Key Cloner. В меню часто как Clonin’ Keys, Makin’ Gs.', ['Jason', 'Lucia', 'Randy']],
  [3, 17, 'Sinfrontera National Bank', 'Sinfrontera National Bank', 'Подготовка ограбления банка.', ['Jason', 'Lucia']],
  [3, 18, 'Security Expert', 'Эксперт по безопасности', 'Знакомство с Николь.', ['Jason', 'Lucia', 'Nicole']],
  [3, 19, 'Ride or Die', 'До конца', 'Джейсон помогает Dre’Quan.', ['Jason', "Dre'Quan"]],
  [3, 20, 'Company Property', 'Собственность компании', 'Партия оружия.', ['Jason', 'Lucia']],
  [3, 21, 'The Missing Link', 'Недостающее звено', 'Люсия на петушиных боях.', ['Lucia']],
  [3, 22, 'Safe Word', 'Стоп-слово', 'Люсия учится новому навыку.', ['Lucia']],
  [3, 23, 'Cooties', 'Детский сад', 'Клип.', ['Lucia']],
  [3, 24, 'Bricked Up', 'В кирпичах', 'Работа на Буби.', ['Jason', 'Lucia', 'Boobie']],
  [3, 25, 'Hidden Charges', 'Скрытые платежи', 'Подготовка к ограблению.', ['Jason', 'Lucia']],
  [3, 26, 'The Cartel Heist', 'Ограбление картеля', 'Ограбление банка. Трофей Break the Bank. Конец главы 3.', ['Jason', 'Lucia']],

  [4, 1, 'Ocean Beach', 'Ocean Beach', 'Новая база на пляже. Трофей Vice City, Baby! после этой и Another Life.', ['Jason', 'Lucia']],
  [4, 2, 'Another Life', 'Другая жизнь', 'Люсия вспоминает прошлое.', ['Lucia']],
  [4, 3, 'Company Cars', 'Служебные машины', 'Новый транспорт.', ['Jason', 'Lucia']],
  [4, 4, 'Lawyer Up', 'Адвокат', 'Встреча с юристом. После миссии у Люсии может появиться лимитированный Pick up Shayna.', ['Jason', 'Lucia']],
  [4, 5, 'Party Hard', 'Вечеринка', 'Охрана знаменитости. После миссии доступен Bad Driver! — закройте до Power Play.', ['Jason', 'Lucia'], { beforeNextChapter: { chapter: 4, group: 'recommended' } }],
  [4, 6, 'Heavy Lifting', 'Тяжёлая работа', 'Доставка.', ['Jason', 'Lucia']],
  [4, 7, 'Photo/Shoot', 'Фото/стрельба', 'Съёмка с Dre’Quan.', ['Jason', 'Lucia', "Dre'Quan"]],
  [4, 8, 'Making Gainz', 'Масса', 'Люсия сближается с кем-то.', ['Lucia']],
  [4, 9, 'Watch It', 'Смотри в оба', 'Джейсон и Dre’Quan знакомятся с владельцем клуба.', ['Jason', "Dre'Quan"]],
  [4, 10, 'Cash Injections', 'Денежные инъекции', 'Люсия помогает партнёру.', ['Lucia']],
  [4, 11, 'Amateur Hour', 'Час любителей', 'Люсия помогает Cisco против порнорежиссёра.', ['Lucia', 'Cisco']],
  [4, 12, 'Dirty Work', 'Грязная работа', 'Новые связи пары.', ['Jason', 'Lucia']],
  [4, 13, 'Too Much Baggage', 'Слишком много багажа', 'Джейсон на багажной ленте аэропорта.', ['Jason']],
  [4, 14, 'Adventures in Babysitting', 'Приключения няньки', 'Охрана ночного клуба.', ['Jason']],
  [4, 15, 'Fresh Evidence', 'Свежие улики', 'Компромат вместе с Dre’Quan.', ['Jason', "Dre'Quan"]],
  [4, 16, 'Power Play', 'Силовой приём', 'Джейсон собирает данные. С этого момента Bad Driver! уже недоступен.', ['Jason'], { missable: true, missableUntil: 'Старт миссии закрывает Bad Driver!' }],
  [4, 17, 'Child\'s Play', 'Детские игры', 'Помощь знакомому. Трофей Family Matters.', ['Jason', 'Lucia']],
  [4, 18, 'Headliners', 'Хедлайнеры', 'Выступление Dimez в VYB. Трофей DWNFALL.', ['Jason', 'Lucia']],
  [4, 19, 'Close Surveillance', 'Плотное наблюдение', 'Шпионский дрон.', ['Jason']],
  [4, 20, 'Delivery Method', 'Способ доставки', 'Джейсон под прикрытием.', ['Jason']],
  [4, 21, 'Team Building', 'Тимбилдинг', 'Люсия доказывает себя.', ['Lucia']],
  [4, 22, 'Fully Catered', 'Полный кейтеринг', 'Угон нужной машины.', ['Jason', 'Lucia']],
  [4, 23, 'VCIA Takedown', 'Штурм VCIA', 'Ограбление аэропорта. Трофей Hi-Jacked.', ['Jason', 'Lucia']],
  [4, 24, 'Sunset', 'Закат', 'Поиск ответов у стойки ресепшена. Ведёт в главу 5.', ['Jason', 'Lucia'], { beforeNextChapter: { chapter: 4, group: 'must' } }],
  [4, 25, 'Starting From Zero', 'С нуля', 'Финал главы 4. PC Gamer скрывает название; gtadb даёт Starting From Zero. Трофей Top Of The World, Ma.', ['Jason', 'Lucia'], { spoilerChapter: 4, conflicts: 'PC Gamer redacted; gtadb и трофейный гайд подтверждают финал главы 4 как Starting From Zero.' }],

  [5, 1, 'Bird in the Hand', 'Синица в руках', 'Угон машины. Начало главы 5.', ['Jason', 'Lucia']],
  [5, 2, 'Taking Liberties', 'Вольности', 'Новый план.', ['Jason', 'Lucia']],
  [5, 3, 'VC Baby', 'VC Baby', 'Кто-то просит помощь.', ['Jason', 'Lucia']],
  [5, 4, 'Doggie Bag', 'Собачий пакет', 'Поиск контрабанды.', ['Jason', 'Lucia']],
  [5, 5, 'Operation Savage Glory', 'Операция Savage Glory', 'Возврат груза. Трофей Snow Storm.', ['Jason', 'Lucia']],
  [5, 6, 'Protective Custody', 'Защитное заключение', 'Пара работает вместе. Точка невозврата главы 5: дальше две финальные миссии подряд.', ['Jason', 'Lucia'], { beforeNextChapter: { chapter: 5, group: 'must' } }],
  [5, 7, 'The End of the Road', 'Конец дороги', 'Финал. PC Gamer скрывает название; gtadb — The End of the Road. Трофей You Gotta Know When to Get Off. После титров — фрироам перед кабинетом Эйба.', ['Jason', 'Lucia'], { spoilerChapter: 5, conflicts: 'PC Gamer redacted; gtadb приводит The End of the Road.' }]
];

const missions = story.map(([chapter, order, nameEn, nameRu, summaryRu, characters, extra = {}]) => {
  const id = slug(nameEn);
  const item = {
    id,
    type: 'story-mission',
    nameRu,
    nameEn,
    category: 'Сюжетные задания',
    summaryRu,
    chapterAvailable: chapter,
    spoilerChapter: extra.spoilerChapter ?? chapter,
    characterRequired: characters.includes('Jason') && characters.includes('Lucia') ? 'either' : characters[0] === 'Lucia' && !characters.includes('Jason') ? 'Lucia' : characters[0] === 'Jason' && !characters.includes('Lucia') ? 'Jason' : 'either',
    walkthrough: [],
    sources: [SRC, PP],
    relatedIds: [`chapter-${chapter}`],
    notes: `Порядок ${order} в главе ${chapter} по списку PC Gamer (91 сюжетная миссия).`
  };
  if (extra.missable) {
    item.missable = true;
    item.missableUntil = extra.missableUntil;
    item.sources = [...item.sources, LEO];
  }
  if (extra.beforeNextChapter) item.beforeNextChapter = extra.beforeNextChapter;
  if (extra.conflicts) item.conflicts = extra.conflicts;
  if (extra.spoilerChapter) item.spoilerChapter = extra.spoilerChapter;
  item.features = [`Персонажи: ${characters.join(', ')}`];
  return item;
});

const side = [
  ['side-get-shirleys-rum', 'Get Shirley\'s Rum', 'Ром Ширли', 1, 'Побочное после Gear Up, Lab Fees, Just a Scratch и Unwanted Attention. Пропадает вместе с главой 1. Не нужно для 100% и трофеев.', 'missable', true],
  ['side-steal-the-scooter', 'Steal the Scooter', 'Украсть скутер', 1, 'Следом за ромом Ширли. Пропадает в конце главы 1.', 'missable', true],
  ['side-buy-flowers', 'Buy Flowers', 'Купить цветы', 1, 'Опциональная подготовка к возвращению Люсии. Пропуск не ломает 100%: опциональных задач больше 100.', 'recommended', false],
  ['side-buy-lucia-a-necklace', 'Buy Lucia a Necklace', 'Купить Люсии ожерелье', 1, 'Опциональный подарок до Coming Home.', 'recommended', false],
  ['side-get-lucias-clothes', 'Get Lucia\'s Clothes', 'Забрать одежду Люсии', 1, 'PowerPyx прямо называет сборы одежды до освобождения пропускаемыми и ненужными для 100%.', 'missable', true],
  ['side-get-the-chop', 'Get The Chop', 'Стрижка', 1, 'Опциональная задача главы 1 из чек-листа gtadb.', 'later', false],
  ['side-pick-up-groceries', 'Pick Up Groceries', 'Забрать продукты', 1, 'Бытовая опциональная задача Key Lento.', 'later', false],
  ['side-find-the-lost-drugs', 'Find the Lost Drugs', 'Найти потерянные наркотики', 1, 'Опциональный поиск. Связан с линией Донни.', 'recommended', false],
  ['side-clock-out', 'Clock Out', 'Конец смены', 1, 'Опциональная задача ближе к концу главы 1.', 'later', false],
  ['side-donnies-lost-drugs', 'Donnie\'s Lost Drugs', 'Потерянный товар Донни', 1, 'Отдельная опциональная задача, не путать с сюжетным Clean Up After Donnie.', 'recommended', false],
  ['side-meditate-with-lucia', 'Meditate with Lucia', 'Медитация с Люсией', 1, 'Утро после Down to Earth: принять предложение на балконе. Для 100% не обязательно; GamesRadar подтверждает замену звонком позже, если отказались.', 'missable', true],
  ['side-pick-up-a-gun', 'Pick Up a Gun', 'Взять пистолет', 2, 'Опциональная задача Port Gellhorn.', 'later', false],
  ['side-hit-avery-pawn', 'Hit Avery Pawn', 'Ударить по Avery Pawn', 2, 'Ограбление ломбарда в Gellhorn. Ломбарды полностью открываются после Coffee Break.', 'recommended', false],
  ['side-hit-kingpin-bowling', 'Hit Kingpin Bowling', 'Kingpin Bowling', 2, 'Опциональное ограбление. Для трофея Let’s Go Bowling нужны трое: часы в юго-восточном офисе, дробовик Gutterball Moreland 850 на столе в северо-восточном углу и сейф 0300. Если не всё взяли, иконка позже респавнится.', 'recommended', false],
  ['side-impounded-vehicle', 'Impounded Vehicle', 'Машина на штрафстоянке', 2, 'Опциональный угон со штрафстоянки.', 'later', false],
  ['side-prepare-for-vice-city', 'Prepare for Vice City', 'Подготовка к Vice City', 2, 'gtadb ставит задачу перед Checking Out. Нужно $15 000. Сама Checking Out стартует от двери ванной.', 'must', true],
  ['side-get-your-wheels', 'Get Your Wheels', 'Забрать колёса', 3, 'Опциональная задача Vice City.', 'later', false],
  ['side-yasmanis-jewelry-jobs', 'Yasmani\'s Jewelry Jobs', 'Ювелирка Ясмани', 3, 'Открывает Smash ’n’ Grabs ювелирок и Snap Gun. Нужна для тихих ограблений и трофея Sneakthief.', 'recommended', false],
  ['side-thats-where-the-money-is', 'That\'s Where The Money Is…', 'Вот где деньги…', 4, 'Ждать в кафе. Вводит хранилища крупных банков и засчитывает ограбление инкассаторского. Обязательно для 8/8 vaults.', 'recommended', false],
  ['side-bad-driver', 'Bad Driver!', 'Плохой водитель!', 4, 'Найти Фелипе после Party Hard. Пропадает со стартом Power Play. Пощада даёт машину вместо $20 000.', 'missable', true],
  ['side-pick-up-shayna', 'This Is a Free Call From…', 'Бесплатный звонок… / Забрать Шайну', 4, 'Лимитированная миссия Люсии после Lawyer Up. До ~$6500 на сбыт, если забрать все вещи.', 'missable', true],
  ['side-pool-day', 'Pool Day', 'День бильярда', 4, 'Опциональная задача gtadb.', 'later', false],
  ['side-its-a-date', "It's a Date!", 'Это свидание!', 4, 'Опциональная задача gtadb.', 'later', false]
];

const sideItems = side.map(([id, nameEn, nameRu, chapter, summaryRu, group, missable]) => ({
  id,
  type: 'side-mission',
  nameRu,
  nameEn,
  category: 'Дополнительные задания',
  summaryRu,
  chapterAvailable: chapter,
  spoilerChapter: chapter,
  missable,
  canDoLater: !missable,
  beforeNextChapter: { chapter, group },
  sources: [PP, { name: 'GTA DB', url: 'https://gtadb.io/tools/checklists/gta-6', checkedAt: '2026-12-05' }, LEO]
}));

const strangers = [
  ['stranger-andy-climbing', 'Climbing the Cellerichain', 'Восхождение по Cellerichain', 3, 'Lucia', 'Первая часть линии Энди. Только Люсия, дом в Belville после звонка в главе 3.'],
  ['stranger-andy-fee', 'Pay the Cellerica Fee', 'Плата Cellerica', 3, 'Lucia', 'Вторая часть линии Энди.'],
  ['stranger-andy-peach', 'Peach!', 'Peach!', 3, 'Lucia', 'Инициация Cellerica.'],
  ['stranger-andy-label', 'Read the Label', 'Читай этикетку', 3, 'Lucia', 'Забрать фургон Cellerica.'],
  ['stranger-andy-puff', 'Puff Puff Pass', 'Puff Puff Pass', 3, 'Lucia', 'Финал линии Энди, трофей Road to Rehabilitation. Встреча на складе.'],
  ['stranger-kenton-dives', 'Search the Dive Sites', 'Поиск мест погружения', 1, 'Jason', 'Клады Кентона после Island Dreams. Временно пропадает после главы 1, возвращается. Для 100% 5 из 7 наборов и все 33 подводных находки.'],
  ['stranger-kenton-checkin', 'Check in with Kenton', 'Зайти к Кентону', 1, 'Jason', 'Возврат сокровищ в лавку KR в Key Lento.'],
  ['stranger-kenton-maritime', 'Maritime Dispute', 'Морской спор', 3, 'Jason', 'Финал Кентона, трофей This Was No Boat Accident. Похоже, не раньше главы 3.'],
  ['stranger-billy-thrillbillies', 'Thrillbillies', 'Thrillbillies', 2, 'either', 'После Coffee Break, Thrillbilly Mudclub, Kelly County.'],
  ['stranger-billy-twist', 'Twist Wrist, Smash, Grab', 'Крути запястье, бей, хватай', 2, 'either', 'Работа с Билли.'],
  ['stranger-billy-mall', 'Mall Rats', 'Торговые крысы', 2, 'either', 'Ещё одна работа с Билли.'],
  ['stranger-billy-impaler', 'The Impaler', 'Импалер', 2, 'either', 'Угнать Impaler.'],
  ['stranger-billy-hometown', 'Hometown Heroes', 'Герои родного города', 2, 'either', 'Финал Билли, трофей The Lone Rider.'],
  ['stranger-randy-wishlist', "Randy's Wish List", 'Список желаний Рэнди', 3, 'either', '16 машин после Key Cloner. Карта → Robberies → Randy’s Wish List.'],
  ['stranger-randy-coquette', 'Steal the Coquette D10', 'Угнать Coquette D10', 3, 'either', 'Продолжение списка Рэнди.'],
  ['stranger-randy-mamba', 'Dale Mamba', 'Dale Mamba', 3, 'either', 'Угнать Declasse Mamba GT.'],
  ['stranger-randy-thrax', 'Mansion Thrax', 'Mansion Thrax', 3, 'either', 'Угнать Truffade Thrax.'],
  ['stranger-randy-delivery', 'Delivery Day', 'День доставки', 3, 'either', 'Финал Рэнди, трофей Supply & Demand.'],
  ['stranger-tyrone-labs', 'Take Out Kitty Litter', 'Крысиный яд', 3, 'Jason', 'Фиолетовые лаборатории Vice City. Только Джейсон.'],
  ['stranger-tyrone-spin', 'Spin On This', 'Крути это', 3, 'Jason', 'Финал Тайрона, трофей Spin On This!'],
  ['stranger-bret-veteran', 'Veteran Hunted', 'Охота ветерана', 2, 'Jason', 'После Coffee Break, Lummox County. Винтовка Killtelligence SM-69. 15 Target Decks для 100%.'],
  ['stranger-kirk-skunk', 'Search for the Skunk Ape', 'Поиск скунсового человека', 2, 'either', 'Линия Kirk / Mr. Mangrove. Считается для Strangers & Freaks.'],
  ['stranger-kirk-effigies', 'Search for Tree Effigies', 'Древесные идолы', 2, 'either', 'Вторая часть Кирка.'],
  ['stranger-kirk-mangrove', 'Help Kirk Find Mr. Mangrove', 'Помочь Кирку найти мистера Мангроув', 2, 'either', 'Финал Кирка, Advanced Skunk Apeonomics.'],
  ['stranger-kyle-farm', 'Check Out McKittrick Farm', 'Ферма МакКиттрик', 2, 'either', 'Линия Кайла. Перед миссией отдельный сейв: если пилот погибнет, поздние миссии могут сломаться.'],
  ['stranger-kyle-chemicals', 'Collect Chemicals for Kyle', 'Химикаты для Кайла', 2, 'either', 'Вторая часть Кайла.'],
  ['stranger-kyle-buddy', 'Buddy?', 'Приятель?', 2, 'either', 'Финал Кайла.'],
  ['stranger-alvan-tourists', "Gellhorn's Missing Tourists", 'Пропавшие туристы Геллхорна', 2, 'either', 'Линия Алвана.'],
  ['stranger-alvan-missing', 'Missing Person', 'Пропавший', 2, 'either', 'Вернуться в комнату трофеев.'],
  ['stranger-yago-street', 'Join a Street Race', 'Уличная гонка', 3, 'either', 'Первая гонка Яго.'],
  ['stranger-yago-bumper', 'Bumper to Bumper', 'Бампер к бамперу', 3, 'either', 'Наставничество Яго.'],
  ['stranger-yago-race', 'Race Against Yago', 'Гонка против Яго', 3, 'either', 'Песочные часы, несколько игровых дней после Bumper to Bumper. Влияние на трофей S&F не согласовано.', true],
  ['stranger-yago-brother', 'Brother to Brother', 'Брат к брату', 3, 'either', 'Прикрыть Яго.'],
  ['stranger-pete-torch', 'The Last Mile: Passing the Torch', 'Последняя миля: факел', 2, 'either', 'Самолёт Пилота Пита.'],
  ['stranger-pete-backseat', 'The Last Mile: Backseat Pilot', 'Последняя миля: второй пилот', 2, 'either', 'Доставки Пита.'],
  ['stranger-pete-southpoint', "Pete's Deliveries: Southpoint Airfield", 'Доставки: Southpoint', 2, 'either', 'Аэродром Southpoint.'],
  ['stranger-pete-avery', "Pete's Deliveries: Avery Allen & Co.", 'Доставки: Avery Allen', 2, 'either', 'Avery Allen & Co.'],
  ['stranger-merle-flush', 'The Final Flush', 'Последний смыв', 3, 'either', 'Доктор Мерл, встреча в Frank’s Waffles. Линия No Flushers.'],
  ['stranger-freddie-retest', "Retest Freddie's Defenses", 'Перепроверить защиту Фредди', 3, 'either', 'Линия Фредди.'],
  ['stranger-papa-stuntman', 'The Unknown Stuntman', 'Неизвестный каскадёр', 3, 'either', 'Папа Audacity, часть 1.'],
  ['stranger-papa-tire', 'Trial by Tire', 'Испытание шиной', 3, 'either', 'Инженер AudaCity.'],
  ['stranger-papa-quit', 'Quit Your Job, Sell Your House', 'Увольняйся и продавай дом', 3, 'either', 'Помощь Папе Audacity.'],
  ['stranger-papa-stunts', 'AudaCity Stunts', 'Трюки AudaCity', 3, 'either', 'Серия трюков.'],
  ['stranger-papa-whale', 'Catching a Whale', 'Поймать кита', 3, 'either', 'Продолжение линии.'],
  ['stranger-papa-audacity', 'The Audacity', 'The Audacity', 3, 'either', 'Вечеринка запуска.'],
  ['stranger-eddie-party', "Attend Eddie Acosta's Party", 'Вечеринка Эдди Акосты', 4, 'either', 'Опциональная вечеринка из списка gtadb.'],
  ['stranger-ufo', 'UFO Abduction', 'Похищение НЛО', 2, 'either', 'Случайное ночное событие к северо-западу от Starlet Motel после 2:00. Трофей The Truth Is Out There.'],
  ['stranger-tyrone-gift', "Collect Tyrone's Gift", 'Подарок Тайрона', 3, 'Jason', 'Финальная опциональная задача списка gtadb.']
];

const strangerItems = strangers.map(([id, nameEn, nameRu, chapter, character, summaryRu, missable = false]) => ({
  id,
  type: 'stranger',
  nameRu,
  nameEn,
  category: 'Незнакомцы и чудаки',
  summaryRu,
  chapterAvailable: chapter,
  spoilerChapter: chapter,
  characterRequired: character,
  missable,
  canDoLater: !missable,
  beforeNextChapter: { chapter, group: missable ? 'missable' : 'later' },
  sources: [PP, { name: 'GTA DB', url: 'https://gtadb.io/tools/checklists/gta-6', checkedAt: '2026-12-05' }]
}));

const out = path.resolve('content/missions.json');
fs.writeFileSync(out, JSON.stringify([...missions, ...sideItems, ...strangerItems], null, 2));
console.log('wrote', missions.length, 'story,', sideItems.length, 'side,', strangerItems.length, 'strangers');
