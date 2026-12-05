/** Companion translations for Open GTA 6 Map text. Original English stays in nameEn / summaryEn. */

const CATEGORY_RU: Record<string, string> = {
  'stunt jump': 'Трюк-прыжок',
  'basketball hoop': 'Баскетбольное кольцо',
  'knife flight': 'Полёт с ножом',
  'base jump': 'Бейс-джамп',
  'fishing spot': 'Рыбалка',
  hunting: 'Охота',
  'gang operation': 'Бандитская точка',
  'gang compound': 'Бандитская база',
  "smash 'n' grab": 'Ограбление витрины',
  race: 'Гонка',
  arcade: 'Аркада',
  pool: 'Бассейн / бильярд',
  parachuting: 'Парашют',
  'shooting range': 'Тир',
  'bus stop': 'Автобусная остановка',
  'under the bridge': 'Под мостом',
  atm: 'Банкомат',
  bar: 'Бар',
  'street food': 'Уличная еда',
  'café and takeout': 'Кафе навынос',
  'cafe takeout': 'Кафе навынос',
  'convenience store': 'Минимаркет',
  'gas station': 'Заправка',
  landmark: 'Ориентир',
  'clothes shop': 'Одежда',
  'unique weapon': 'Уникальное оружие',
  'weapon pickup': 'Подбор оружия',
  station: 'Станция',
  'ammu-nation': 'Ammu-Nation',
  garage: 'Гараж',
  'hair salon': 'Салон',
  'fire station': 'Пожарная',
  electronics: 'Электроника',
  "pay 'n' spray": "Pay 'n' Spray",
  'police station': 'Полиция',
  marina: 'Марина',
  'mod shop': 'Тюнинг',
  'liquor store': 'Алкоголь',
  'shoe shop': 'Обувь',
  'tattoo parlour': 'Тату',
  bank: 'Банк',
  airport: 'Аэродром',
  gym: 'Зал',
  'meditation spot': 'Медитация',
  hospital: 'Больница',
  fence: 'Скупщик',
  'payday loan': 'Микрозаймы',
  'car wash': 'Мойка',
  safehouse: 'Укрытие',
  nightclub: 'Клуб',
  'vehicle request': 'Заказ машины',
  'ev charger': 'Зарядка EV',
  golf: 'Гольф',
  'vehicle rental': 'Прокат',
  'phone store': 'Связь и гаджеты',
  cinema: 'Кинотеатр',
  ferry: 'Паром',
  comics: 'Комиксы',
  'food and drink': 'Еда и напитки',
  'random event': 'Случайное событие'
};

const EXACT: Record<string, string> = {
  ...CATEGORY_RU,
  'a clothes free resort': 'Курорт без одежды',
  'scouse gang': 'Банда из Ливерпуля',
  arcade: 'Аркада',
  'at the top of the tower.': 'На вершине башни.',
  'a chest of parachutes on the roof.': 'Ящик с парашютами на крыше.',
  'on top of the radio tower.': 'На радиовышке.',
  'unlocked in the final chapter.': 'Открывается в финальной главе.',
  'independent criminal operation.': 'Независимая криминальная точка.',
  'gang: m7': 'Банда: M7',
  'gang: la polilla negra': 'Банда: La Polilla Negra',
  'gang: san4san': 'Банда: San4San',
  'gang: ptt youngin$': 'Банда: PTT Youngin$',
  'gang: the guardia brothers': 'Банда: The Guardia Brothers',
  '2 parachutes au sommet du parking': 'Два парашюта на крыше парковки.',
  'sanglier unique': 'Уникальный кабан.',
  'fast food stall.': 'Киоск фастфуда.',
  'phone store.': 'Магазин электроники.',
  'parking spots: 2': 'Мест для машин: 2',
  'a garage you can buy. price and parking spots not confirmed yet.':
    'Гараж, который можно купить. Цена и число мест пока не подтверждены.',
  'garage offering repairs and resprays to lower recognition. they also buy and register vehicles with standard trackers.':
    'Гараж: ремонт и перекраска, чтобы снизить узнаваемость. Также скупают и регистрируют машины со стандартными трекерами.',
  'ammu-nation distributor that stocks guns, mods, ammo, and equipment.; inventory: standard':
    'Дистрибьютор Ammu-Nation: оружие, моды, патроны и снаряжение.; Ассортимент: стандартный',
  'ammu-nation distributor that stocks guns, mods, ammo, and equipment.; inventory: expanded':
    'Дистрибьютор Ammu-Nation: оружие, моды, патроны и снаряжение.; Ассортимент: расширенный',
  'ammu-nation distributor that stocks guns, mods, ammo, and equipment.; inventory: hunting':
    'Дистрибьютор Ammu-Nation: оружие, моды, патроны и снаряжение.; Ассортимент: охотничий',
  'electronics shop selling headphones, earbuds, and phone cases.':
    'Магазин электроники: наушники, вкладыши и чехлы.',
  'drive-thru car wash that offers a quick in-and-out service.': 'Мойка навыезд: быстрый заезд и выезд.',
  'liquor store selling beer, snacks, and smokes.; security: low; take value: $100 - $1,000':
    'Алкомаркет: пиво, снеки и сигареты.; Охрана: низкая; Добыча: $100 – $1 000',
  'liquor store selling beer, snacks, and smokes.; security: low; take value: $500 - $2,000':
    'Алкомаркет: пиво, снеки и сигареты.; Охрана: низкая; Добыча: $500 – $2 000',
  'liquor store selling beer, snacks, and smokes.; security: low; take value: $1,000 - $3,000':
    'Алкомаркет: пиво, снеки и сигареты.; Охрана: низкая; Добыча: $1 000 – $3 000',
  "pawn shop that buys collectibles, like cards, doubloons and meteorites.; security: medium; take value: $4,500 - $12,000":
    'Ломбард: скупает коллекционку — карточки, дублоны и метеориты.; Охрана: средняя; Добыча: $4 500 – $12 000',
  "pawn shop that buys collectibles, like cards, doubloons and meteorites.; security: low; take value: $4,500 - $12,000":
    'Ломбард: скупает коллекционку — карточки, дублоны и метеориты.; Охрана: низкая; Добыча: $4 500 – $12 000',
  "pawn shop that buys collectibles, like cards, doubloons and meteorites.; security: low; take value: $1,000 - $10,000":
    'Ломбард: скупает коллекционку — карточки, дублоны и метеориты.; Охрана: низкая; Добыча: $1 000 – $10 000',
  'small, high-end jewelry store with luxury pieces for wealthy clientele.; security: medium; take value: $9,000 - $20,000':
    'Небольшой дорогой ювелирный: люкс для богатых клиентов.; Охрана: средняя; Добыча: $9 000 – $20 000',
  'small, high-end jewelry store with luxury pieces for wealthy clientele.; security: medium; take value: $14,000 - $25,000':
    'Небольшой дорогой ювелирный: люкс для богатых клиентов.; Охрана: средняя; Добыча: $14 000 – $25 000',
  'small, low-end jewelry store with a range of merchandise.; security: low; take value: $1,000 - $10,000':
    'Небольшой недорогой ювелирный с разным ассортиментом.; Охрана: низкая; Добыча: $1 000 – $10 000',
  'small, low-end jewelry store with a range of merchandise.; security: medium; take value: $9,000 - $20,000':
    'Небольшой недорогой ювелирный с разным ассортиментом.; Охрана: средняя; Добыча: $9 000 – $20 000',
  'large, low-end jewelry store with a range of merchandise.; security: medium; take value: $14,000 - $25,000':
    'Крупный недорогой ювелирный с разным ассортиментом.; Охрана: средняя; Добыча: $14 000 – $25 000',
  'large, low-end jewelry store with a range of merchandise.; security: medium; take value: $4,500 - $12,000':
    'Крупный недорогой ювелирный с разным ассортиментом.; Охрана: средняя; Добыча: $4 500 – $12 000',
  'large, high-end jewelry store with luxury pieces for wealthy clientele.; security: medium; take value: $14,000 - $25,000':
    'Крупный дорогой ювелирный: люкс для богатых клиентов.; Охрана: средняя; Добыча: $14 000 – $25 000',
  'clothing store specializing in denim, selling everyday attire, footwear, and accessories.; style: casual':
    'Магазин джинсы: повседневная одежда, обувь и аксессуары.; Стиль: кэжуал',
  'vintage store selling clothing, footwear, and accessories at a bargain.; style: thrift':
    'Секонд-хенд: одежда, обувь и аксессуары по дешёвке.; Стиль: секонд',
  'loan store with marked bills on site. a viable robbery target now that you have a dye pack jammer.; security: medium; take value: $5,000 - $15,000':
    'Контора займов с мечеными купюрами. Имеет смысл грабить, если есть глушилка краски.; Охрана: средняя; Добыча: $5 000 – $15 000',
  'shoe store selling discount sneakers, boots, and sandals.': 'Обувной: уценённые кроссовки, ботинки и сандалии.',
  'shoe store specializing in sneakers and accessories.': 'Обувной: кроссовки и аксессуары.',
  'the compound of one of southside vice city\'s loudest gangs. raid it and get away to score special items and contraband. part of the ultimate edition.':
    'База одной из самых шумных банд Southside Vice City. Налёт и отход дают особые предметы и контрабанду. Часть Ultimate Edition.',
  'the kingfishers traffic cocaine from the privacy of this remote fishing shack in wetman bay.; gang: kingfishers; security: high; take value: $4,000 - $16,000':
    'Kingfishers гоняют кокаин из этой глухой рыбацкой хижины в Wetman Bay.; Банда: Kingfishers; Охрана: высокая; Добыча: $4 000 – $16 000',
  'the kingfishers use the sunrise rv park to handle cocaine shipments and breed exotic animals.; gang: kingfishers; security: high; take value: $23,800 - $42,200':
    'Kingfishers используют Sunrise RV Park под кокаин и разведение экзотических животных.; Банда: Kingfishers; Охрана: высокая; Добыча: $23 800 – $42 200',
  'the kingfishers use this run-down motel for their illegal exotic animal business.; gang: kingfishers; security: high; take value: $2,800 - $6,200':
    'Kingfishers держат в этом обшарпанном мотеле нелегальный бизнес с экзотическими животными.; Банда: Kingfishers; Охрана: высокая; Добыча: $2 800 – $6 200',
  'kolt & associates use the june warehouse to store vans they use to move pills.; gang: kolt & associates; security: high; take value: $5,800 - $10,200':
    'Kolt & Associates хранят в June Warehouse фургоны, на которых возят таблетки.; Банда: Kolt & Associates; Охрана: высокая; Добыча: $5 800 – $10 200',
  'kolt & associates use the abandoned la cascara motel as a base for a large pill dealing and weed farming operation.; gang: kolt & associates; security: high; take value: $21,600 - $47,200':
    'Kolt & Associates используют заброшенный La Cascara Motel как базу под таблетки и ферму травы.; Банда: Kolt & Associates; Охрана: высокая; Добыча: $21 600 – $47 200',
  'kolt & associates move prescription meds through the brooks boatworks docks.; gang: kolt & associates; security: high; take value: $30,100 - $42,600':
    'Kolt & Associates гоняют рецептурные препараты через доки Brooks Boatworks.; Банда: Kolt & Associates; Охрана: высокая; Добыча: $30 100 – $42 600',
  'vicki mentioned kolt & associates sell drugs here.; gang: kolt & associates':
    'Вики сказала, что Kolt & Associates продают здесь наркотики.; Банда: Kolt & Associates',
  'tyrone mentioned that m7 has a drug operation in this compound.; gang: m7':
    'Тайрон сказал, что у M7 здесь наркоточка.; Банда: M7',
  'the final chapter use irons building supply as a club house and hub for their cocaine distribution network.; unlocked: final chapter; security: high; take value: $9,400 - $24,600':
    'The Final Chapter держат в Irons Building Supply клубный дом и узел развоза кокаина.; Открывается: финальная глава; Охрана: высокая; Добыча: $9 400 – $24 600',
  'san4san use this studio to record tracks and move cocaine on the side.; gang: san4san; security: high; take value: $8,000 - $18,900':
    'San4San пишут здесь треки и заодно гоняют кокаин.; Банда: San4San; Охрана: высокая; Добыча: $8 000 – $18 900',
  'you saw criminal activity here.; gang: san4san': 'Вы видели здесь криминал.; Банда: San4San',
  'a man slipped into the back room of this store.; gang: san4san':
    'Мужчина прошёл в подсобку этого магазина.; Банда: San4San',
  'boobie mentioned ptt youngin$ keep stolen goods at this community center.; gang: ptt youngin$':
    'Буби сказал, что PTT Youngin$ держат краденое в этом community center.; Банда: PTT Youngin$',
  'this liquor store has an illegal exotic animal operation hidden in the back.; gang: independent; security: medium; take value: $5,000 - $7,000':
    'В подсобке алкомаркета прячут нелегальный бизнес с экзотическими животными.; Банда: независимые; Охрана: средняя; Добыча: $5 000 – $7 000',
  "there's an illegal chop shop operating out of the slator towing inc lot.; gang: independent; security: high; take value: $5,500 - $7,500":
    'На площадке Slator Towing Inc работает нелегальный разбор машин.; Банда: независимые; Охрана: высокая; Добыча: $5 500 – $7 500',
  'a criminal group use the chatfield storage & logistics dock to move high-end, stolen vehicles.; gang: independent; security: high; take value: $5,500 - $6,500':
    'Группировка гоняет краденые дорогие машины через док Chatfield Storage & Logistics.; Банда: независимые; Охрана: высокая; Добыча: $5 500 – $6 500',
  'an ex-military group are using a leonida carrier warehouse to export illegal firearms.; gang: independent; security: high; take value: $12,000 - $13,600':
    'Бывшие военные вывозят нелегальное оружие со склада Leonida Carrier.; Банда: независимые; Охрана: высокая; Добыча: $12 000 – $13 600',
  'this liquor store is a cover for an illegal cigar import operation.; gang: independent; security: low; take value: $9,500 - $10,500':
    'Алкомаркет прикрывает нелегальный ввоз сигар.; Банда: независимые; Охрана: низкая; Добыча: $9 500 – $10 500',
  'criminals are running a crystal meth operation in the back room of this convenience store.; gang: independent; security: low; take value: $8,100 - $14,400':
    'В подсобке минимаркета варят мет.; Банда: независимые; Охрана: низкая; Добыча: $8 100 – $14 400',
  'some criminals are using this salon as a front for their weed business.; gang: independent; security: low; take value: $7,000 - $13,500':
    'Салон прикрывает бизнес с травой.; Банда: независимые; Охрана: низкая; Добыча: $7 000 – $13 500',
  'a hunting magazine said this is a good place to find american alligators and black foxes.':
    'Охотничий журнал пишет, что здесь водятся американские аллигаторы и чёрные лисы.',
  'a hunting magazine said this is a good place to find black bears.':
    'Охотничий журнал пишет, что здесь водятся чёрные медведи.',
  'a hunting magazine said this is a good place to find leonida bobcats.':
    'Охотничий журнал пишет, что здесь водятся рыси Леониды.',
  'a hunting magazine marks this as a good spot for wild boars, wild white turkeys, leonida panthers and black foxes. recommended weapon: shrewsbury sm-69 rifle.':
    'Охотничий журнал отмечает кабанов, диких белых индеек, пантер Леониды и чёрных лис. Рекомендуемое оружие: винтовка Shrewsbury SM-69.',
  'a good place to find black bears and wild boars.': 'Хорошее место для чёрных медведей и кабанов.',
  'a good place to find black bears and black foxes.': 'Хорошее место для чёрных медведей и чёрных лис.',
  'knock out the man at the front and enter the room: a small weed farm, loot around $1,000.':
    'Вырубите человека у входа и зайдите в комнату: маленькая ферма травы, добыча около $1 000.',
  'at the top of the flash fm radio transmitter.': 'На вершине передатчика Flash FM.',
  'armed guards; can be robbed for a big payout.': 'Вооружённая охрана; можно ограбить на крупную сумму.',
  'lives in the power plant cooling basin.': 'Живёт в охлаждающем бассейне электростанции.',
  'a unique bear with a rope around its neck and a tranq dart in its back roams this area. hunt it and sell it.':
    'Здесь бродит уникальный медведь с верёвкой на шее и транквилизатором в спине. Добычу можно продать.',
  'good for deer, wild boar and albino gators (worth up to $3,650).':
    'Здесь водятся олени, кабаны и альбиносы-аллигаторы (до $3 650).',
  'shoot the caged tiger in the head and text bret vogel to pick it up.':
    'Застрелите тигра в клетке в голову и напишите Брету Фогелю, чтобы забрал.',
  'climb to the very top.': 'Заберитесь на самый верх.',
  'a huge unique croc roams here: selling it to bret vogel gives an achievement (worth ~$30,000).':
    'Здесь бродит огромный уникальный крокодил: продажа Брету Фогелю даёт достижение (около $30 000).',
  'on the way up the crane.': 'По пути наверх по крану.',
  'free parachute on the roof.': 'Бесплатный парашют на крыше.',
  'several mutated american crocodiles can be found in this area (members report).':
    'В районе водятся несколько мутировавших американских крокодилов (по сообщениям игроков).',
  'found swimming in the water of the plant cooling basin.': 'Плавает в охлаждающем бассейне станции.',
  "once you’ve completed the crab lab puzzle and have been attacked by the giant crab (karkinos.) come to this island to kill it. landing a perfect shot will get you $20,250 from brett.":
    'После головоломки Crab Lab и нападения гигантского краба (Karkinos) приезжайте на этот остров убить его. Идеальный выстрел даёт $20 250 от Бретта.',
  'pick up a parachute on top of the silver silo; ladders on the side.':
    'Парашют на серебряном силосе; лестницы сбоку.',
  "the albino american alligator can be found in the swamps around this area, you can't miss it because it's albino and stands out like s sore thumb in the murky swamp water":
    'Альбинос-аллигатор водится в болотах рядом: его не пропустишь — белый и резко выделяется в мутной воде.',
  'can be spotted around here.': 'Можно заметить поблизости.',
  'on top of the radio tower, next to the yellow loot box.': 'На радиовышке, рядом с жёлтым ящиком лута.',
  'in the water or along the shore.': 'В воде или вдоль берега.',
  'on top of the radio tower, next to a camping chair and an sm-69 rifle.':
    'На радиовышке, рядом со складным стулом и винтовкой SM-69.',
  'swims in the open sea here.': 'Плавает здесь в открытом море.',
  'roams the forest north of the street.': 'Бродит по лесу к северу от дороги.',
  'two blue peacocks.': 'Два синих павлина.',
  'can spawn here in the morning, to the left of the circle.': 'Может появиться утром слева от круга.',
  'a mutant creature in the water.': 'Мутант в воде.',
  'unique weapon, sold only at phil\'s ammu-nation.': 'Уникальное оружие, продаётся только в Phil\'s Ammu-Nation.',
  'unique weapon, sold only at black eagle.': 'Уникальное оружие, продаётся только в Black Eagle.',
  'unique weapon, sold only at big shots.': 'Уникальное оружие, продаётся только в Big Shots.',
  'threaten him and he tells you about a safe in the hallway.':
    'Пригрозите ему — расскажет про сейф в коридоре.',
  'weapon pickup': 'Подбор оружия',
  'a streetwear store in stockyard with exclusive looks for jason and lucia. only open with the ultimate edition.':
    'Магазин стритвира в Stockyard с эксклюзивными образами для Джейсона и Люсии. Открыт только с Ultimate Edition.',
  'a salon with signature styles for jason and lucia, including facial hair, makeup and nails. only open with the ultimate edition.':
    'Салон с фирменными стилями для Джейсона и Люсии, включая бороду, макияж и ногти. Открыт только с Ultimate Edition.',
  'a tattoo parlor in stockyard with over 50 signature tattoos by the artist collective faile. only open with the ultimate edition.':
    'Тату-салон в Stockyard: больше 50 фирменных тату коллектива FAILE. Открыт только с Ultimate Edition.',
  "jason's stilt house in key lento, lent to him by brian. jason and lucia's first safehouse, in chapter 1, until it goes up in flames in home sweet home.":
    'Дом Джейсона на сваях в Key Lento, который ему одолжил Брайан. Первое укрытие Джейсона и Люсии в главе 1, пока не сгорит в Home Sweet Home.',
  "boobie's apartment in bayside, near the jack of hearts. he lets jason and lucia stay in it from welcome to vice city (chapter 3) until valentina moves them out in chapter 4.":
    'Квартира Буби в Bayside, рядом с Jack of Hearts. Джейсон и Люсия живут там с Welcome to Vice City (глава 3), пока Валентина не выселит их в главе 4.',
  "jason and lucia's motel room in port gellhorn, kelly county: their safehouse in chapter 2, until checking out moves them to vice city for good.":
    'Номер мотеля в Port Gellhorn, Kelly County: укрытие главы 2, пока Checking Out не переезжает их в Vice City насовсем.'
};

const FISH_RU: Record<string, string> = {
  'tiger grouper': 'тигровый групер',
  'black grouper': 'чёрный групер',
  hogfish: 'губан',
  'largemouth bass': 'большеротый окунь',
  'stoplight parrotfish': 'попугай-светофор',
  'black drum': 'чёрный барабанщик',
  'sea rock bass': 'морской каменный окунь',
  'channel catfish': 'канальный сом',
  'yellowfin tuna': 'желтопёрый тунец',
  'atlantic spadefish': 'атлантический парусник',
  'redfin pickerel': 'краснопёрая щука',
  cobia: 'кобия',
  'mahi-mahi': 'махи-махи',
  'common snook': 'обыкновенный снук',
  'florida gar': 'флоридская панцирная щука',
  'salt fish': 'соляная рыба',
  'candy fish': 'конфетная рыба',
  'yellowtail snapper': 'желтохвостый луциан',
  'red northern snapper': 'красный северный луциан',
  'green moray eel': 'зелёная мурена',
  'red lionfish': 'красная крылатка',
  'great barracuda': 'большая барракуда',
  'spanish mackerel': 'испанская скумбрия',
  'littlehead porgy': 'малоголовый пагр',
  'redbreast sunfish': 'красногрудый солнечник',
  'blue striped grunt': 'синеполосый хрюкач',
  'atlantic herring': 'атлантическая сельдь',
  'lake chubsucker': 'озёрный чубусакер',
  'striped bass': 'полосатый окунь',
  'spotted moray eel': 'пятнистая мурена',
  permit: 'пермит',
  'american eel': 'американский угорь',
  bluegill: 'синежаберный солнечник',
  'atlantic tarpon': 'атлантический тарпон'
};

const LABEL_RU: Record<string, string> = {
  gang: 'Банда',
  security: 'Охрана',
  'take value': 'Добыча',
  inventory: 'Ассортимент',
  style: 'Стиль',
  robbery: 'Ограбление',
  unlocked: 'Открывается'
};

const VALUE_RU: Record<string, string> = {
  low: 'низкая',
  medium: 'средняя',
  high: 'высокая',
  standard: 'стандартный',
  expanded: 'расширенный',
  hunting: 'охотничий',
  casual: 'кэжуал',
  thrift: 'секонд',
  formal: 'формальный',
  streetwear: 'стритвир',
  sportswear: 'спорт',
  souvenir: 'сувениры',
  teller: 'касса',
  vault: 'хранилище',
  independent: 'независимые',
  'final chapter': 'финальная глава'
};

const PHRASES: Array<[RegExp, string]> = [
  [/pawn shop that buys collectibles, like cards, doubloons and meteorites/gi, 'ломбард: скупает коллекционку — карточки, дублоны и метеориты'],
  [/small, high-end jewelry store with luxury pieces for wealthy clientele/gi, 'небольшой дорогой ювелирный: люкс для богатых клиентов'],
  [/large, high-end jewelry store with luxury pieces for wealthy clientele/gi, 'крупный дорогой ювелирный: люкс для богатых клиентов'],
  [/small, low-end jewelry store with a range of merchandise/gi, 'небольшой недорогой ювелирный с разным ассортиментом'],
  [/large, low-end jewelry store with a range of merchandise/gi, 'крупный недорогой ювелирный с разным ассортиментом'],
  [/ammu-nation distributor that stocks guns, mods, ammo, and equipment/gi, 'дистрибьютор Ammu-Nation: оружие, моды, патроны и снаряжение'],
  [/liquor store selling beer, snacks, and smokes/gi, 'алкомаркет: пиво, снеки и сигареты'],
  [/electronics shop selling headphones, earbuds, and phone cases/gi, 'магазин электроники: наушники, вкладыши и чехлы'],
  [/drive-thru car wash that offers a quick in-and-out service/gi, 'мойка навыезд: быстрый заезд и выезд'],
  [/clothing store specializing in denim, selling everyday attire, footwear, and accessories/gi, 'магазин джинсы: повседневная одежда, обувь и аксессуары'],
  [/vintage store selling clothing, footwear, and accessories at a bargain/gi, 'секонд-хенд: одежда, обувь и аксессуары по дешёвке'],
  [/fashion retailer selling vibrant clubwear, footwear, and accessories/gi, 'магазин яркой клубной одежды, обуви и аксессуаров'],
  [/fashion retailer selling high-end clothes, footwear, and accessories/gi, 'магазин дорогой одежды, обуви и аксессуаров'],
  [/neighborhood clothing store selling streetwear and accessories/gi, 'районный магазин стритвира и аксессуаров'],
  [/boutique retailer selling everyday attire, footwear, and accessories/gi, 'бутик повседневной одежды, обуви и аксессуаров'],
  [/retail chain selling athletic clothing, footwear, and accessories/gi, 'сеть спортивной одежды, обуви и аксессуаров'],
  [/retail chain specializing in jerseys, selling team apparel, footwear, and accessories/gi, 'сеть джерси: командная форма, обувь и аксессуары'],
  [/souvenir store in a mall, selling accessories and summer wear/gi, 'сувенирный в молле: аксессуары и лето'],
  [/low-end souvenir store selling accessories and summer wear/gi, 'недорогой сувенирный: аксессуары и лето'],
  [/large souvenir store selling accessories and summer wear/gi, 'крупный сувенирный: аксессуары и лето'],
  [/classic burger chain and a leonida favorite, with dine-in and drive-thru options/gi, 'классическая бургерная сеть, любимая в Леониде: зал и окошко'],
  [/fast-food chain popular for its mexican-inspired culinary creations, with dine-in and drive-thru options/gi, 'сеть фастфуда в мексиканском стиле: зал и окошко'],
  [/south leonida's favorite fast food chain for latin-caribbean inspired dishes, with dine-in and drive-thru options/gi, 'любимая сеть южной Леониды: латино-карибская еда, зал и окошко'],
  [/high-end shoe store specializing in dress shoes, boots, and sandals/gi, 'дорогой обувной: туфли, ботинки и сандалии'],
  [/shoe store selling discount sneakers, boots, and sandals/gi, 'обувной: уценённые кроссовки, ботинки и сандалии'],
  [/shoe store specializing in sneakers and accessories/gi, 'обувной: кроссовки и аксессуары'],
  [/small bank with marked bills on site. a viable robbery target now that you have a dye pack jammer/gi, 'небольшой банк с мечеными купюрами. Имеет смысл грабить, если есть глушилка краски'],
  [/large bank with marked bills on site. a viable robbery target now that you have a dye pack jammer/gi, 'крупный банк с мечеными купюрами. Имеет смысл грабить, если есть глушилка краски'],
  [/loan store with marked bills on site. a viable robbery target now that you have a dye pack jammer/gi, 'контора займов с мечеными купюрами. Имеет смысл грабить, если есть глушилка краски'],
  [/an office tower in downtown vice city/gi, 'офисная башня в Downtown Vice City'],
  [/a metromover station in salton, vice city/gi, 'станция метромовера в Salton, Vice City'],
  [/a gas station in southside, vice city/gi, 'заправка в Southside, Vice City'],
  [/on top of the tower there is an sniper rifle/gi, 'на башне лежит снайперская винтовка'],
  [/check the middle of the ship wreck/gi, 'ищите в середине кораблекрушения'],
  [/next to a wrecked smuggler's boat/gi, 'рядом с разбитой лодкой контрабандистов'],
  [/inside a crate in the large block enclosure/gi, 'в ящике в большом огороженном блоке'],
  [/inside the warehouse behind pawn shop/gi, 'на складе за ломбардом'],
  [/on top of the radio tower/gi, 'на радиовышке'],
  [/at the top of the tower/gi, 'на вершине башни'],
  [/on top of the hay bales/gi, 'на стогах сена'],
  [/under the overpass/gi, 'под эстакадой'],
  [/in the water or along the shore/gi, 'в воде или вдоль берега'],
  [/weapon pickup/gi, 'подбор оружия'],
  [/unique weapon/gi, 'уникальное оружие'],
  [/random event/gi, 'случайное событие'],
  [/only open with the ultimate edition/gi, 'открыто только с Ultimate Edition'],
  [/recommended weapon/gi, 'рекомендуемое оружие']
];

function fold(value: string): string {
  return value.replace(/[’`]/g, "'").replace(/\s+/g, ' ').trim();
}

function hasCyrillic(value: string): boolean {
  return /[А-Яа-яЁё]/.test(value);
}

const EXACT_NORM: Record<string, string> = Object.fromEntries(
  Object.entries({ ...CATEGORY_RU, ...EXACT }).map(([key, value]) => [fold(key).toLowerCase(), value])
);

function lookupExact(value: string): string | undefined {
  return EXACT_NORM[fold(value).toLowerCase()];
}

export function translateCategory(type: string | undefined): string {
  if (!type) return '';
  return lookupExact(type) || type;
}

function translateLabeled(raw: string): string | undefined {
  const match = fold(raw).match(/^(gang|security|take value|inventory|style|robbery|unlocked):\s*(.+)$/i);
  if (!match) return undefined;
  const label = LABEL_RU[match[1].toLowerCase()] || match[1];
  const valueKey = match[2].toLowerCase();
  const value = VALUE_RU[valueKey] || match[2];
  return `${label}: ${value}`;
}

export function translatePoiText(text: string | undefined): string {
  if (!text) return '';
  const folded = fold(text);
  if (!folded) return '';
  const exact = lookupExact(folded);
  if (exact) return exact;
  if (folded.includes(';')) {
    return folded
      .split(';')
      .map((part) => translatePoiText(part.trim()))
      .filter(Boolean)
      .join('; ');
  }
  const labeled = translateLabeled(folded);
  if (labeled) return labeled;
  let out = folded;
  for (const [pattern, ru] of PHRASES) {
    out = out.replace(pattern, ru);
  }
  return out;
}

function translateFish(name: string): string {
  return FISH_RU[fold(name).toLowerCase()] || name;
}

const NAME_RULES: Array<{ re: RegExp; to: (...args: string[]) => string }> = [
  { re: /^Hoop (\d+)\s*[-–]\s*(.+)$/i, to: (_all, n, place) => `Кольцо ${n} — ${place}` },
  { re: /^Under the Bridge:\s*(.+)$/i, to: (_all, place) => `Под мостом: ${place}` },
  { re: /^(.+)\s+Stunt Jump$/i, to: (_all, place) => `Трюк-прыжок: ${place}` },
  { re: /^(.+)\s+Base Jump$/i, to: (_all, place) => `Бейс-джамп: ${place}` },
  { re: /^(.+)\s+Knife Flight$/i, to: (_all, place) => `Полёт с ножом: ${place}` },
  { re: /^Hotspot\s*[-–]\s*(.+)$/i, to: (_all, fish) => `Рыбное место — ${translateFish(fish)}` },
  { re: /^Pay ['’]n['’] Spray\s*[-–]\s*(.+)$/i, to: (_all, place) => `Pay 'n' Spray — ${place}` },
  { re: /^Parachute \((.+)\)$/i, to: (_all, where) => `Парашют (${translatePoiText(where)})` },
  { re: /^Robbery Opportunity\s*[-–]\s*(.+)$/i, to: (_all, who) => `Шанс на ограбление — ${who}` },
  { re: /^(.+)\s+Hunting Spot$/i, to: (_all, place) => `Охота: ${place}` },
  { re: /^Opponent Pool\s*[-–]\s*(.+)$/i, to: (_all, place) => `Бильярд с соперником — ${place}` },
  { re: /^Pool\s*[-–]\s*(.+)$/i, to: (_all, place) => `Бассейн — ${place}` },
  { re: /^(.+) Meditation$/i, to: (_all, place) => `Медитация: ${place}` },
  { re: /^ATM$/i, to: () => 'Банкомат' },
  { re: /^ATM\s*[-–]\s*(.+)$/i, to: (_all, place) => `Банкомат — ${place}` },
  { re: /^(.+)\s+Rooftop Bar$/i, to: (_all, place) => `Бар на крыше: ${place}` },
  { re: /^(.+)\s+Poolside Bar$/i, to: (_all, place) => `Бар у бассейна: ${place}` },
  { re: /^(.+)\s+Bar$/i, to: (_all, place) => `Бар ${place}` },
  { re: /^(.+)\s+Gas Station$/i, to: (_all, place) => `Заправка ${place}` },
  { re: /^(.+)\s+Police (Station|Department)$/i, to: (_all, place) => `Полиция ${place}` },
  { re: /^(.+)\s+Fire (Station|Dept|Rescue Station|Rescue Dept)$/i, to: (_all, place) => `Пожарная ${place}` },
  { re: /^(.+)\s+Train Station$/i, to: (_all, place) => `Вокзал ${place}` },
  { re: /^(.+)\s+Metro Station$/i, to: (_all, place) => `Метро ${place}` },
  { re: /^(.+)\s+Metromover Station$/i, to: (_all, place) => `Метромовер ${place}` },
  { re: /^(.+)\s+Hospital$/i, to: (_all, place) => `Больница ${place}` },
  { re: /^Sniper Rifle$/i, to: () => 'Снайперская винтовка' },
  { re: /^Pump Shotgun$/i, to: () => 'Помповый дробовик' },
  { re: /^Molotov Cocktails$/i, to: () => 'Коктейли Молотова' },
  { re: /^Sticky Bombs$/i, to: () => 'Липкие бомбы' },
  { re: /^Rocket Launcher$/i, to: () => 'Ракетница' },
  { re: /^Grenade Launcher$/i, to: () => 'Гранатомёт' },
  { re: /^Frag Grenades$/i, to: () => 'Осколочные гранаты' },
  { re: /^Flare Gun$/i, to: () => 'Сигнальный пистолет' },
  { re: /^Machete$/i, to: () => 'Мачете' },
  { re: /^Hammer$/i, to: () => 'Молоток' },
  { re: /^Wrench$/i, to: () => 'Ключ' },
  { re: /^Crowbar$/i, to: () => 'Лом' },
  { re: /^Cleaver$/i, to: () => 'Тесак' },
  { re: /^Golf Clubs$/i, to: () => 'Клюшки для гольфа' },
  { re: /^Pool Cue$/i, to: () => 'Кий' },
  { re: /^Gas Can$/i, to: () => 'Канистра' },
  { re: /^Jerry Can$/i, to: () => 'Канистра' },
  { re: /^Fuel$/i, to: () => 'Топливо' }
];

const BUS_STOP = /^(bus stop)$/i;

export function translatePoiName(name: string, type?: string): string {
  const folded = fold(name);
  const exact = lookupExact(folded);
  if (exact && folded.length < 40) return exact;
  for (const rule of NAME_RULES) {
    const match = folded.match(rule.re);
    if (match) return rule.to(...match);
  }
  if (type && BUS_STOP.test(type)) return `Остановка ${folded}`;
  const category = translateCategory(type);
  if (category && fold(name).toLowerCase() === fold(type || '').toLowerCase()) return category;
  if (category && hasCyrillic(category) && !hasCyrillic(name)) return `${category}: ${name}`;
  return name;
}

function cyrillicRatio(value: string): number {
  const letters = value.replace(/[^A-Za-zА-Яа-яЁё]/g, '');
  if (!letters) return 0;
  return [...letters].filter((ch) => /[А-Яа-яЁё]/.test(ch)).length / letters.length;
}

export function needsCompanionTranslation(en: string | undefined, ru: string | undefined): boolean {
  if (!en || !ru) return false;
  return fold(en) !== fold(ru) && cyrillicRatio(ru) >= 0.35;
}
