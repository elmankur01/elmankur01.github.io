// Фото статей: url, alt, credit (Wikimedia Commons, свободные лицензии CC BY-SA/CC0).
// Файл загружается и на главной (превью в карточках), и доступен в Node (generate_articles.js).
const IMAGES = {
    1: { url: "/images/art-01.jpg", alt: "Электромобили в 2026 году: гонка за запасом хода в 1000 км", credit: "CEphoto, Uwe Aranas, CC BY-SA 3.0 (Wikimedia Commons)" },
    2: { url: "/images/art-02.jpg", alt: "Премьеры года: главные авто, которые выйдут на рынок", credit: "Фото: АвтоТема" },
    3: { url: "/images/art-03.jpg", alt: "Toyota: путь от ткацкого станка до мирового лидера", credit: "Фото: АвтоТема" },
    4: { url: "/images/art-04.jpg", alt: "Бензин, дизель, гибрид или электро: что выбрать в 2026?", credit: "Ferdinand Reus, CC BY-SA 2.0 (Wikimedia Commons)" },
    5: { url: "/images/art-05.jpg", alt: "Автопром будущего: беспилотники, каршеринг и новые рынки", credit: "Alexander Migl, CC BY-SA 4.0 (Wikimedia Commons)" },
    6: { url: "/images/art-06.jpg", alt: "Зарядные станции: где заряжаться в дороге и сколько это стоит", credit: "Julian Herzog (Website), CC BY 4.0 (Wikimedia Commons)" },
    7: { url: "/images/art-07.jpg", alt: "Кроссоверы 2026: что выбирают семьи", credit: "Corvettec6r, CC0 (Wikimedia Commons)" },
    8: { url: "/images/art-08.jpg", alt: "Двигатель V8 4.0 TFSI с двойным турбонаддувом", credit: "Фото: Mario von Berg, CC BY-SA 4.0 (Wikimedia Commons)" },
    9: { url: "/images/ferrari.jpg", alt: "Ferrari 250 GTO — легендарная модель марки", credit: "Фото: Lothar Spurzem, CC BY-SA 2.0 (Wikimedia Commons)" },
    10: { url: "/images/art-10.jpg", alt: "Tesla vs китайские бренды: кто лидирует в электромобилях", credit: "Alexander-93, CC BY-SA 4.0 (Wikimedia Commons)" },
    11: { url: "/images/art-11.jpg", alt: "Экологические нормы: как автопром готовится к запрету ДВС", credit: "Ruben de Rijcke, CC BY-SA 3.0 (Wikimedia Commons)" },
    12: { url: "/images/art-12.jpg", alt: "Volkswagen: «народный автомобиль» и его наследие", credit: "Фото: АвтоТема" },
    13: { url: "/images/art-13.jpg", alt: "Гибриды против электричества: считаем, что выгоднее", credit: "Alexander-93, CC BY-SA 4.0 (Wikimedia Commons)" },
    14: { url: "/images/art-14.jpg", alt: "Дизель жив? Что происходит с дизельными моторами", credit: "Lemon3 at German Wikipedia, CC BY-SA 3.0 (Wikimedia Commons)" },
    15: { url: "/images/art-15.jpg", alt: "Батареи будущего: натрий, твёрдый электролит и LFP", credit: "Raimond Spekking, CC BY-SA 4.0 (Wikimedia Commons)" },
    16: { url: "/images/porsche-911.jpg", alt: "Porsche 911 GT3 (992)", credit: "Фото: Alexander Migl, CC BY-SA 4.0 (Wikimedia Commons)" },
    17: { url: "/images/art-17.jpg", alt: "Китайские бренды штурмуют рынок: HAVAL, EXEED и Geely в лидерах", credit: "Jengtingchen, CC BY-SA 4.0 (Wikimedia Commons)" },
    18: { url: "/images/art-18.jpg", alt: "Гибриды 2026: больше не «переходный этап», а самостоятельный класс", credit: "Alexander Migl, CC BY-SA 4.0 (Wikimedia Commons)" },
    19: { url: "/images/art-19.jpg", alt: "Быстрая зарядка важнее запаса хода: эпоха 800V и 900V", credit: "original: Michael Movchinedited by Felix Müller, CC BY-SA 3.0 (Wikimedia Commons)" },
    20: { url: "/images/art-20.jpg", alt: "Твёрдотельные батареи: прототип Mercedes проехал 1205 км", credit: "Alexander Migl, CC BY-SA 4.0 (Wikimedia Commons)" },
    21: { url: "/images/art-21.jpg", alt: "Li Auto: электронное шасси и запас хода до 1650 км", credit: "Evnerd, CC BY-SA 4.0 (Wikimedia Commons)" },
    22: { url: "/images/art-22.jpg", alt: "Надёжность китайских машин: почему сервисы загружены на 51%", credit: "Alexander-93, CC BY-SA 4.0 (Wikimedia Commons)" },
    23: { url: "/images/art-23.jpg", alt: "Рейтинг продаж в Китае: Geely EX2, Xiaomi SU7 и гонка BYD", credit: "John kwame westafrica, CC0 (Wikimedia Commons)" },
    24: { url: "/images/art-24.jpg", alt: "ESTEO V27: гибрид на 456 л.с. за 5,75 млн рублей", credit: "JustAnotherCarDesigner, CC BY-SA 4.0 (Wikimedia Commons)" },
    25: { url: "/images/art-25.jpg", alt: "Zeekr, BMW и гонка за 900-вольтовые платформы", credit: "Alexander Migl, CC BY-SA 4.0 (Wikimedia Commons)" },
    26: { url: "/images/art-26.jpg", alt: "Changan CS75 Plus AWD: локализация и полный привод", credit: "Jengtingchen, CC BY-SA 4.0 (Wikimedia Commons)" },
    27: { url: "/images/art-27.jpg", alt: "Xiaomi SU7: как телефонный гигант ворвался в автопром", credit: "Zoerides, CC0 (Wikimedia Commons)" },
    28: { url: "/images/art-28.jpg", alt: "Электромобиль зимой: теряем ли мы запас хода в мороз", credit: "John S Turner, CC BY-SA 2.0 (Wikimedia Commons)" },
    29: { url: "/images/art-29.jpg", alt: "LFP против тройного лития: какая батарея живёт дольше", credit: "Krzysztof Woźnica - KyloDee, Public domain (Wikimedia Commons)" },
    30: { url: "/images/art-30.jpg", alt: "Режим одной педали: что такое рекуперация и как ей пользоваться", credit: "Keanu4, CC BY-SA 3.0 (Wikimedia Commons)" },
    31: { url: "/images/art-31.jpg", alt: "Б/у электромобиль: на что смотреть при покупке", credit: " Dmitry Ivanov.., CC BY-SA 4.0 (Wikimedia Commons)" },
    32: { url: "/images/art-32.jpg", alt: "Спорткары 2026: электрические и гибридные бестселлеры", credit: "Matti Blume, CC BY-SA 4.0 (Wikimedia Commons)" },
    33: { url: "/images/art-33.jpg", alt: "Минивэны и семейные кроссоверы: обзор для больших семей", credit: "IFCAR, Public domain (Wikimedia Commons)" },
    34: { url: "/images/art-34.jpg", alt: "Бюджетные авто 2026: что купить до 2 млн рублей", credit: "JanekJankowski, CC BY-SA 4.0 (Wikimedia Commons)" },
    35: { url: "/images/art-35.jpg", alt: "Пикапы наступают: почему грузовые машины становятся модными", credit: "Sylvainbrousseau, CC BY-SA 3.0 (Wikimedia Commons)" },
    36: { url: "/images/art-36.jpg", alt: "Ремень ГРМ против цепи: что надёжнее и что дешевле", credit: "Criveros0248, CC BY-SA 3.0 (Wikimedia Commons)" },
    37: { url: "/images/art-37.jpg", alt: "Какое масло лить в двигатель и когда менять", credit: "Pittigrilli, CC0 (Wikimedia Commons)" },
    38: { url: "/images/art-38.jpg", alt: "Вариатор или АКПП: сравниваем коробки передач", credit: "Hoikka1, CC BY-SA 3.0 (Wikimedia Commons)" },
    39: { url: "/images/art-39.jpg", alt: "Как экономить топливо: 10 привычек водителя", credit: "Sonett72 at English Wikipedia, Public domain (Wikimedia Commons)" },
    40: { url: "/images/art-40.jpg", alt: "Робот против автомата: где подвох в «роботах»", credit: "Robbie Sproule from Montreal, Canada, CC BY 2.0 (Wikimedia Commons)" },
    41: { url: "/images/art-41.jpg", alt: "BMW: от авиационных двигателей до «тройки»", credit: "Jeroen Coebergh, CC0 (Wikimedia Commons)" },
    42: { url: "/images/art-42.jpg", alt: "Mercedes-Benz: рождение трёхлучевой звезды", credit: "Dietmar Rabich, CC BY-SA 4.0 (Wikimedia Commons)" },
    43: { url: "/images/art-43.jpg", alt: "Honda: от мопедов до легендарного NSX", credit: "ed g2s • talk, CC BY-SA 3.0 (Wikimedia Commons)" },
    44: { url: "/images/art-44.jpg", alt: "Лада: как АвтоВАЗ пережил эпохи", credit: "Throwawayacc222, CC0 (Wikimedia Commons)" },
    45: { url: "/images/art-45.jpg", alt: "Audi: четыре кольца и легенда quattro", credit: "M 93, CC BY-SA 3.0 de (Wikimedia Commons)" },
    46: { url: "/images/art-46.jpg", alt: "Утильсбор 2026: как меняются цены на новые авто", credit: "Roger Cornfoot , CC BY-SA 2.0 (Wikimedia Commons)" },
    47: { url: "/images/art-47.jpg", alt: "Китайские электрокары захватывают Европу", credit: "Navigator84, CC BY-SA 4.0 (Wikimedia Commons)" },
    48: { url: "/images/art-48.jpg", alt: "Беспилотные такси: где они уже возят пассажиров", credit: "Grendelkhan, CC BY-SA 4.0 (Wikimedia Commons)" },
    49: { url: "/images/art-49.jpg", alt: "Водород против батареи: второй шанс H2-технологий", credit: "Matti Blume, CC BY-SA 4.0 (Wikimedia Commons)" },
    50: { url: "/images/art-50.jpg", alt: "Куда уходит вторичный рынок: тренды Б/у автомобилей", credit: "Thomas R Machnitzki, CC BY 3.0 (Wikimedia Commons)" },
    51: { url: "/images/art-51.jpg", alt: "Домашняя зарядка: ставим зарядную станцию без лишних трат", credit: "Mariordo (Mario Roberto Durán Ortiz), CC BY-SA 4.0 (Wikimedia Commons)" },
    52: { url: "/images/art-52.jpg", alt: "Chevrolet: как Америка строила свои легенды", credit: "Berthold Werner, CC BY-SA 3.0 (Wikimedia Commons)" },
    53: { url: "/images/art-53.jpg", alt: "Лада Vesta 2026: что изменилось в главной модели АвтоВАЗа", credit: "Dmitry Racer, CC BY-SA 4.0 (Wikimedia Commons)" },
    54: { url: "/images/art-54.jpg", alt: "УАЗ «Патриот» и внедорожники: что нового в 2026", credit: "Dogs.barking.duster.rolling, CC BY-SA 4.0 (Wikimedia Commons)" },
    55: { url: "/images/art-55.jpg", alt: "АвтоВАЗ 2026: новые модели и планы концерна", credit: "Valera N. Ttrubin, CC BY-SA 3.0 (Wikimedia Commons)" },
    56: { url: "/images/art-56.jpg", alt: "Москвич и возрождение российских автобрендов", credit: "С. А. И., CC BY-SA 4.0 (Wikimedia Commons)" },
    57: { url: "/images/art-57.jpg", alt: "Локализация в России: что собирают на автозаводах", credit: "Albert duce, CC BY-SA 3.0 (Wikimedia Commons)" },
    58: { url: "/images/art-58.jpg", alt: "Льготы и субсидии: как выгодно купить российский автомобиль", credit: "chen chin (ducktail964) from taipei, taiwan, CC BY 2.0 (Wikimedia Commons)" },
    59: { url: "/images/art-59.jpg", alt: "Рынок новых автомобилей в России: итоги полугодия 2026", credit: "Stacey Harris , CC BY-SA 2.0 (Wikimedia Commons)" },
    60: { url: "/images/art-60.jpg", alt: "Автосалон и формирование цен на автомобили", credit: "Фото: Eirian Evans, CC BY-SA 2.0" },
    61: { url: "/images/art-61.jpg", alt: "Параллельный импорт автомобилей: что осталось от серых схем", credit: "DmitTrix, CC BY 4.0 (Wikimedia Commons)" },
    62: { url: "/images/art-62.jpg", alt: "Рейтинг марок по продажам в России 2026", credit: "Paul Harrop, CC BY-SA 2.0 (Wikimedia Commons)" },
    63: { url: "/images/art-63.jpg", alt: "Дилеры уходят в онлайн: как теперь покупают автомобили", credit: "Thomas Nugent, CC BY-SA 2.0 (Wikimedia Commons)" },
    64: { url: "/images/art-64.jpg", alt: "ОСАГО и каско для новых автомобилей: что изменилось", credit: "Jiří Sedláček, CC BY-SA 4.0 (Wikimedia Commons)" },
    65: { url: "/images/art-65.jpg", alt: "«Атом»: российский электромобиль выходит на дороги", credit: "Stolbovsky, CC BY-SA 4.0 (Wikimedia Commons)" },
    66: { url: "/images/art-66.jpg", alt: "Российский авторынок в июле 2026: рост, лидеры и доля китайцев", credit: "Eric Jones, CC BY-SA 2.0 (Wikimedia Commons)" },
    67: { url: "/images/art-67.jpg", alt: "Экологический стандарт Евро-7", credit: "Фото: Lyntha Scott Eiler, Public domain" },
    68: { url: "/images/nissan-gtr.jpg", alt: "Nissan GT-R (R35)", credit: "Фото: Dinkun Chen, CC BY-SA 4.0 (Wikimedia Commons)" },
    69: { url: "/images/art-69.jpg", alt: "Дорога в дальнюю поездку", credit: "Фото: Ludovic Gibert, CC BY-SA 3.0 (Wikimedia Commons)" },
    70: { url: "/images/art-70.jpg", alt: "Kia EV3 электрокроссовер", credit: "Пресс-служба Kia" },
    71: { url: "/images/art-71.jpg", alt: "Комплектации Kia EV3", credit: "Пресс-служба Kia" },
    72: { url: "/images/art-72.jpg", alt: "Avore EX2S электромотоцикл", credit: "Официальный фотобанк" },
    73: { url: "/images/art-73.jpg", alt: "Зарядная станция электромобиля", credit: "Unsplash" },
    74: { url: "/images/art-74.jpg", alt: "Завод Tesla в Европе", credit: "Unsplash" },
    75: { url: "/images/art-75.jpg", alt: "Обновленный Haval H3", credit: "Пресс-служба Haval" },
    76: { url: "/images/art-76.jpg", alt: "Mercedes-AMG Black Series V8", credit: "Пресс-служба Mercedes-Benz" },
    77: { url: "/images/art-77.jpg", alt: "Porsche Cayenne и Panamera", credit: "Unsplash" },
    78: { url: "/images/art-78.jpg", alt: "Spyker C8 Preliator XXV", credit: "Unsplash" },
    79: { url: "/images/art-79.jpg", alt: "Gordon Murray S1", credit: "Unsplash" },
    80: { url: "/images/art-80.jpg", alt: "Спорткар Porsche 911 Carrera S", credit: "Фото: Alexander-93, CC BY-SA 4.0" },
    81: { url: "/images/art-81.jpg", alt: "Рекордный суперкар Ferrari", credit: "Фото: Prova MO, CC BY-SA 4.0" },
    82: { url: "/images/art-82.jpg", alt: "Суперкар Mercedes-Benz SLR Stirling Moss", credit: "Фото: Matti Blume, CC BY-SA 4.0" },
    93: { url: "/images/auto/art-93.jpg", alt: "Genesis G70 теряет свой лучший двигатель", credit: "Фото: Alexander Migl, CC BY-SA 4.0" }
,
    94: { url: "/images/auto/art-94.jpg", alt: "BMW убила все надежды на новую 8-ю серию: «невозможно»", credit: "Фото: Diego Delso, CC BY-SA 3.0" }
,
    95: { url: "/images/auto/art-95.jpg", alt: "Новый рамный пикап Volkswagen Amarok", credit: "Фото: Alexander-93, CC BY-SA 4.0 (Wikimedia Commons)" }
,
    96: { url: "/images/auto/art-96.jpg", alt: "Беспилотная киберкабина Tesla Cybercab без руля и педалей", credit: "Фото: Steve Jurvetson, CC BY 2.0 (Wikimedia Commons)" }
,
    83: { url: "/images/auto/art-83.jpg", alt: "Новый Mercedes C-Class не вернет AMG C63 V8", credit: "Фото: user:AngMoKio, CC BY-SA 2.5 (Wikimedia Commons)" },
    84: { url: "/images/auto/art-84.jpg", alt: "Внедорожник Jeep Grand Cherokee нового поколения", credit: "Фото: MercurySable99, CC BY-SA 4.0 (Wikimedia Commons)" },
    85: { url: "/images/auto/art-85.jpg", alt: "Сделано всего 2500 экземпляров: Toyota Corolla, посвященная 60-летию Toyota, является гибридом", credit: "Фото: Petar Milošević, CC BY-SA 4.0 (Wikimedia Commons)" },
    86: { url: "/images/auto/art-86.jpg", alt: "Гибридное будущее Lamborghini обретает форму, и одна страна может сыграть более важную роль", credit: "Фото: Matti Blume, CC BY 2.0 de (Wikimedia Commons)" },
    87: { url: "/images/auto/art-87.jpg", alt: "BMW еще не закончила с M2. Предположительно выйдет новая версия", credit: "Фото: Matti Blume, CC BY-SA 4.0 (Wikimedia Commons)" },
    88: { url: "/images/auto/art-88.jpg", alt: "Калифорния утвердила новые правила эффективности замены шин. Вот что это значит", credit: "Фото: Ken Lund from Reno, Nevada, USA, CC BY-SA 2.0 (Wikimedia Commons)" },
    89: { url: "/images/auto/art-89.jpg", alt: "Lamborghini Temerario Tricolore зажёг краску на галечном пляже", credit: "Фото: Alexander Migl, CC BY-SA 4.0 (Wikimedia Commons)" },
    90: { url: "/images/auto/art-90.jpg", alt: "Почему главный дизайнер Tesla сохранил свой плед №001 Model S", credit: "Фото: Granada, CC BY-SA 4.0 (Wikimedia Commons)" },
    91: { url: "/images/auto/art-91.jpg", alt: "Ford рассматривает возможность создания дешевого раллийного автомобиля? Конечно, звучит так", credit: "Фото: Alexander Migl, CC BY-SA 4.0 (Wikimedia Commons)" },
    92: { url: "/images/auto/art-92.jpg", alt: "Федералы расширяют расследование проблемных двигателей V8 GM", credit: "Фото: Bryn Hughes, CC BY-SA 4.0 (Wikimedia Commons)" },
    97: { url: "/images/auto/art-97.jpg", alt: "Volvo хочет, чтобы ее PHEV двигались как электромобили", credit: "Фото: Dietmar Rabich, CC BY-SA 4.0" }
,
    98: { url: "/images/auto/art-98.jpg", alt: "Hyundai буквально поднимает крышу новым элитным Palisade", credit: "Фото: Alexander Migl, CC BY-SA 4.0" }
,
    99: { url: "/images/auto/art-99.jpg", alt: "Land Rover Дэниела Крейга 1959 года с рукописной запиской выставлен на аукцион", credit: "Фото: DeFacto, CC BY-SA 4.0" }
,
    100: { url: "/images/auto/art-100.jpg", alt: "Спорткар Lotus Emira", credit: "Фото: Alexander-93, CC BY-SA 4.0" }
,
    101: { url: "/images/auto/art-101.jpg", alt: "Lincoln Corsair возвращается в 2027 году как гибрид китайского производства", credit: "Фото: Andrew Jameson, CC BY-SA 3.0" }
,
    102: { url: "/images/auto/art-102.jpg", alt: "Пикап Ford Ranger Super Duty", credit: "Фото: Alexander-93, CC BY-SA 4.0" }
,
    103: { url: "/images/auto/art-103.jpg", alt: "Acura заявила, что не будет производить спортивные автомобили. Теперь дверь открыта", credit: "Фото: Alexander-93, CC BY-SA 4.0" }
,
    104: { url: "/images/auto/art-104.jpg", alt: "У Mitsubishi скоро появится 7 новых моделей. Вот они все", credit: "Фото: Kuha455405, CC BY-SA 3.0" }
,
    105: { url: "/images/auto/art-105.jpg", alt: "Суперкар Maserati MC20", credit: "Фото: Alexander-93, CC BY-SA 4.0" }
,
    106: { url: "/images/auto/art-106.jpg", alt: "Спорткупе Ford Mustang Dark Horse", credit: "Фото: Alexander Migl, CC BY-SA 4.0" }
,
    107: { url: "/images/auto/art-107.jpg", alt: "Lotus возвращает топливо с новым гибридным суперкаром", credit: "Фото: Yu Chu Chin, CC BY-SA 4.0" }
,
    108: { url: "/images/auto/art-108.jpg", alt: "Крупная сделка Honda и Nissan по программному обеспечению после их неудачного слияния", credit: "Фото: MattiPaavola, CC BY-SA 3.0" }
,
    109: { url: "/images/auto/art-109.jpg", alt: "Внедорожник Ford Bronco Sport", credit: "Фото: Alexander Migl, CC BY-SA 4.0" }
,
    110: { url: "/images/auto/art-110.jpg", alt: "Пикап Ram 1500", credit: "Фото: Ermell, CC BY-SA 4.0" }
,
    111: { url: "/images/auto/art-111.jpg", alt: "Спорткар Aston Martin Vantage", credit: "Фото: Alexander-93, CC BY-SA 4.0" }
,
    112: { url: "/images/auto/art-112.jpg", alt: "Мультимедийная система Tesla с голосовым ассистентом Grok", credit: "Фото: SirAsdof, CC BY-SA 4.0" }
,
    113: { url: "/images/auto/art-113.jpg", alt: "Subaru WRX демонстрирует огромный рост продаж", credit: "Фото: Jacek Halicki, CC BY-SA 3.0" }
,
    114: { url: "/images/auto/art-114.jpg", alt: "Цифровой салон автомобиля General Motors", credit: "Фото: Lothar Spurzem, CC BY-SA 2.0 de" }
,
    115: { url: "/images/auto/art-115.jpg", alt: "Бренд Volkswagen Seat может оказаться на плахе: отчет", credit: "Фото: Palauenc05, CC BY-SA 4.0" }
,
    116: { url: "/images/auto/art-116.jpg", alt: "Электрокроссовер Tesla Model Y", credit: "Фото: Alexander Migl, CC BY-SA 4.0" }
,
    117: { url: "/images/auto/art-117.jpg", alt: "Кроссовер Toyota Highlander", credit: "Фото: Alexander Migl, CC BY-SA 4.0" }
,
    118: { url: "/images/auto/art-118.jpg", alt: "Dodge Durango станет темнее в 2027 году с новой краской", credit: "Фото: Ermell, CC BY-SA 4.0" }
,
    119: { url: "/images/auto/art-119.jpg", alt: "Купе Bentley Continental GT", credit: "Фото: Alexander-93, CC BY-SA 4.0" }
,
    120: { url: "/images/auto/art-120.jpg", alt: "Внедорожник Mitsubishi Pajero", credit: "Фото: Alexander Migl, CC BY-SA 4.0" }
,
    121: { url: "/images/auto/art-121.jpg", alt: "Тяжелый пикап Ford Super Duty с прицепом", credit: "Фото: Calreyn88, CC BY-SA 4.0" }
,
    122: { url: "/images/auto/art-122.jpg", alt: "У Polestar новый облик, и это не напугает покупателей, говорит дизайнер", credit: "Фото: Matti Blume, CC BY-SA 4.0" }
,
    123: { url: "/images/auto/art-123.jpg", alt: "Концепт Mitsubishi Ralliart Pajero", credit: "Фото: © Gianni Lora Lamia - info@gianniloralamia.com, CC BY-SA 4.0" }
,
    124: { url: "/images/auto/art-124.jpg", alt: "Только один Ferrari Enzo был построен в матово-черном цвете и теперь выставлен на частную продажу", credit: "Фото: ermell, CC BY-SA 4.0" }
,
    125: { url: "/images/auto/art-125.jpg", alt: "Пикап Chevrolet Silverado HD", credit: "Фото: JoachimKohler-HB, CC BY-SA 4.0" }
,
    126: { url: "/images/auto/art-126.jpg", alt: "Спортивный электрокар Audi RS e-tron GT", credit: "Фото: Alexander-93, CC BY-SA 4.0" }
,
    127: { url: "/images/auto/art-127.jpg", alt: "Кроссовер Honda Passport TrailSport", credit: "Фото: HJUdall, CC0" }
,
    128: { url: "/images/auto/art-128.jpg", alt: "Электрический кроссовер Audi Q8 e-tron", credit: "Фото: Damian B Oh, CC BY-SA 4.0" }
,
    129: { url: "/images/auto/art-129.jpg", alt: "Надёжный внедорожник Toyota Land Cruiser", credit: "Фото: Dinkun Chen, CC BY-SA 4.0" }
,
    130: { url: "/images/auto/art-130.jpg", alt: "Stellantis задержался: Jeep EREV и Ram REV открывают новую хронологию", credit: "Фото: Ryan Sharpe, CC BY-SA 4.0" }
,
    131: { url: "/images/auto/art-131.jpg", alt: "Ford Mustang Shelby GT500", credit: "Фото: Dietmar Rabich, CC BY-SA 4.0" }
,
    132: { url: "/images/auto/art-132.jpg", alt: "Фургон Ram ProMaster", credit: "Фото: Bull-Doser, Public domain" }
,
    133: { url: "/images/auto/art-133.jpg", alt: "Спортивное купе Genesis Magma Concept", credit: "Фото: Calreyn88, CC BY-SA 4.0" }
,
    134: { url: "/images/auto/art-134.jpg", alt: "Двигатель V8 с двойным турбонаддувом", credit: "Фото: Thesupermat, CC BY-SA 3.0" }
,
    135: { url: "/images/auto/art-135.jpg", alt: "Позолоченный Cadillac 1953 года продан за 1 275 000 долларов, установив аукционный рекорд", credit: "Фото: Berthold Werner, CC BY-SA 3.0" }
,
    136: { url: "/images/auto/art-136.jpg", alt: "Китайский рамный внедорожник Yangwang U8", credit: "Фото: Alexander-93, CC BY-SA 4.0" }
,
    137: { url: "/images/auto/art-137.jpg", alt: "Спорткар Chevrolet Corvette C7 Grand Sport", credit: "Фото: Calreyn88, CC BY-SA 4.0" }
,
    138: { url: "/images/auto/art-138.jpg", alt: "Источники сообщают, что Jaguar Land Rover планирует построить в США пикап Defender с использованием Stellantis", credit: "Фото: DeFacto, CC BY-SA 4.0" }
,
    139: { url: "/images/auto/art-139.jpg", alt: "Кроссовер Porsche Cayenne GTS", credit: "Фото: Alexander-93, CC BY-SA 4.0" }
,
    140: { url: "/images/auto/art-140.jpg", alt: "Внедорожная резина Firestone", credit: "Фото: TaurusEmerald, CC BY-SA 4.0" }
,
    141: { url: "/images/auto/art-141.jpg", alt: "Компактный кроссовер Ford EcoSport", credit: "Фото: Mark Hillary, CC BY 2.0" }
,
    142: { url: "/images/auto/art-142.jpg", alt: "Двигатель Chevrolet Small Block V8", credit: "Фото: TruckMatt, CC0" }
,
    143: { url: "/images/auto/art-143.jpg", alt: "Кроссовер Maserati Grecale", credit: "Фото: Alexander Migl, CC BY-SA 4.0" }
,
    144: { url: "/images/auto/art-144.jpg", alt: "Цены на бензин и зарядка электромобилей", credit: "Фото: Ed the Editor, CC BY-SA 2.0" }
,
    145: { url: "/images/auto/art-145.jpg", alt: "Седан Audi A4", credit: "Фото: Alexander-93, CC BY-SA 4.0" }
,
    146: { url: "/images/auto/art-146.jpg", alt: "Классический спорткар Alfa Romeo", credit: "Фото: Alexander-93, CC BY-SA 4.0" }
,
    147: { url: "/images/auto/art-147.jpg", alt: "Электрический пикап Ford F-150 Lightning", credit: "Фото: Alexander-93, CC BY-SA 4.0" }
,
    148: { url: "/images/auto/art-148.jpg", alt: "Легендарный суперкар Porsche 959", credit: "Фото: Alexander-93, CC BY-SA 4.0" }
,
    149: { url: "/images/auto/art-149.jpg", alt: "Nissan Rogue Hybrid 2027 года дебютирует с расходом топлива 38 миль на галлон. Но это не традиционный гибрид", credit: "Фото: EurovisionNim, CC BY-SA 4.0" }
,
    150: { url: "/images/auto/art-150.jpg", alt: "Коробка передач Porsche PDK", credit: "Фото: David Villarreal Fernández, CC BY-SA 2.0" }
,
    151: { url: "/images/auto/art-151.jpg", alt: "Электрокроссовер Volkswagen ID.4", credit: "Фото: Alexander Migl, CC BY-SA 4.0" }
,
    152: { url: "/images/auto/art-152.jpg", alt: "Lexus LX 2027 года получит новые цвета, красные тормоза и другие стандартные технологии", credit: "Фото: TTTNIS, CC0" }
,
    153: { url: "/images/auto/art-153.jpg", alt: "Пикап Chevrolet Colorado с мотором TurboMax", credit: "Фото: MercurySable99, CC BY-SA 4.0" }
,
    154: { url: "/images/auto/art-154.jpg", alt: "Салон премиум-класса Bentley Flying Spur", credit: "Фото: Alexander Migl, CC BY-SA 4.0" }
,
    155: { url: "/images/auto/art-155.jpg", alt: "Внедорожник Bentley Bentayga", credit: "Фото: DeFacto, CC BY-SA 4.0" }
,
    156: { url: "/images/auto/art-156.jpg", alt: "Subaru возрождает базовую Impreza и снижает стартовую цену на 2027 год", credit: "Фото: Corpse Reviver, CC BY-SA 3.0" }
,
    157: { url: "/images/auto/art-157.jpg", alt: "Mini отправляет земляка с палаткой на крыше на ралли Rebelle", credit: "Фото: Dietmar Rabich, CC BY-SA 4.0" }
,
    158: { url: "/images/auto/art-158.jpg", alt: "Послушайте, как Jensen Interceptor мощностью 960 л.с. раскрывает свой V8 с наддувом", credit: "Фото: Mr.choppers, CC BY-SA 3.0" }
,
    159: { url: "/images/auto/art-159.jpg", alt: "Lamborghini продолжает намекать на временный Sterrato", credit: "Фото: Matti Blume, CC BY-SA 4.0" }
,
    160: { url: "/images/auto/art-160.jpg", alt: "Оригинальный Бэтмобиль Тима Бёртона (Batman Returns)", credit: "Фото: Ank Kumar, CC BY-SA 4.0 (Wikimedia Commons)" }
,
    161: { url: "/images/auto/art-161.jpg", alt: "Скоростной гоночный болид Honda Racing", credit: "Фото: Mike Roberts, CC BY-SA 2.0 (Wikimedia Commons)" }
,
    162: { url: "/images/auto/art-162.jpg", alt: "Китайский BYD близок к тому, чтобы превзойти Ford по продажам в Европе", credit: "Фото: Alexander-93, CC BY-SA 4.0" }
,
    163: { url: "/images/auto/art-163.jpg", alt: "Патент Tesla Roadster показывает скрытое крыло, которое может создавать 1543 фунта прижимной силы", credit: "Фото: Ralf Roletschek, GFDL 1.2" }
,
    164: { url: "/images/auto/art-164.jpg", alt: "Резвани сделал «ручной» комплект Ferrari за 25 000 долларов. Нет сцепления", credit: "Фото: Charles from Port Chester, New York, CC BY 2.0" }
,
    165: { url: "/images/auto/art-165.jpg", alt: "Nissan Rogue Hybrid 2027 появится в ноябре с совершенно другой трансмиссией", credit: "Фото: Alexander-93, CC BY-SA 4.0" }
,
    166: { url: "/images/auto/art-166.jpg", alt: "Тюнер BMW AC Schnitzer получает второй шанс после почти закрытия", credit: "Фото: Julien Bertrand, Public domain" }
,
    167: { url: "/images/auto/art-167.jpg", alt: "Американский бензовоз-цистерна для перевозки топлива Kenworth", credit: "Фото: Mark Holloway, CC BY 2.0 (Wikimedia Commons)" }
,
    168: { url: "/images/auto/art-168.jpg", alt: "BMW сокращает свой модельный ряд, чтобы освободить место для более крупного внедорожника", credit: "Фото: Matti Blume, CC BY-SA 4.0" }
,
    169: { url: "/images/auto/art-169.jpg", alt: "Цифровой сенсорный салон современного подключенного автомобиля", credit: "Фото: S5A-0043, CC BY-SA 4.0 (Wikimedia Commons)" }
,
    170: { url: "/images/auto/art-170.jpg", alt: "Hyundai Tucson 2027 станет больше и объемнее: его мощность достигнет 288 л.с.", credit: "Фото: Alexander-93, CC BY-SA 4.0" }
,
    171: { url: "/images/auto/art-171.jpg", alt: "Современный электрический пикап Ford F-150 Lightning", credit: "Фото: WMrapids, CC0 (Wikimedia Commons)" }
,
    172: { url: "/images/auto/art-172.jpg", alt: "BMW отмечает миллион автомобилей M, анонсируя следующий M3", credit: "Фото: John Trautt, Public domain" }
,
    173: { url: "/images/auto/art-173.jpg", alt: "Range Rover Sport отозван из-за задних подрамников, которые могут треснуть", credit: "Фото: Alexander-93, CC BY-SA 4.0" }
,
    174: { url: "/images/auto/art-174.jpg", alt: "Доступный компактный электромобиль Fiat 500e от концерна Stellantis", credit: "Фото: Mariordo, CC BY-SA 4.0 (Wikimedia Commons)" }
,
    175: { url: "/images/auto/art-175.jpg", alt: "Автосалон с рядами новых автомобилей в продаже", credit: "Фото: Coolcaesar, CC BY-SA 3.0 (Wikimedia Commons)" }
,
    176: { url: "/images/auto/art-176.jpg", alt: "Mercedes отказывается от трех моделей к 2027 году", credit: "Фото: Diego Delso, CC BY-SA 3.0" }
,
    177: { url: "/images/auto/art-177.jpg", alt: "Продажи Nissan в США растут 19-й месяц подряд", credit: "Фото: Hi-s24, CC0" }
,
    178: { url: "/images/auto/art-178.jpg", alt: "Электрический внедорожник Mazda позволяет выкрикивать ненормативную лексику через передний динамик", credit: "Фото: W.carter, CC0" }
,
    179: { url: "/images/auto/art-179.jpg", alt: "Полицейский патрульный автомобиль Ford Police Interceptor Utility", credit: "Фото: Raymond Wambsgans, CC BY-SA 2.0 (Wikimedia Commons)" }
,
    180: { url: "/images/auto/art-180.jpg", alt: "Украденный Corvette C7 Grand Sport найден после пяти лет под водой", credit: "Фото: M 93, CC BY-SA 3.0 de" }
,
    181: { url: "/images/auto/art-181.jpg", alt: "Суперкар Nissan GT-R Nismo на международной выставке", credit: "Фото: Ank Kumar, CC BY-SA 4.0 (Wikimedia Commons)" }
,
    182: { url: "/images/auto/art-182.jpg", alt: "Это Ford GT Дуга ДеМуро, и вы можете его купить", credit: "Фото: Mannequin- from Basking Ridge, NJ, USA, CC BY 2.0" }
,
    183: { url: "/images/auto/art-183.jpg", alt: "Самые дешевые внедорожники Chevrolet претерпят большие изменения в 2027 году", credit: "Фото: Bernard Spragg. NZ from Christchurch, New Zealand, CC0" }
,
    184: { url: "/images/auto/art-184.jpg", alt: "Современный тяжелый пикап Chevrolet Silverado 2500 HD", credit: "Фото: The Wikipeadian guy, CC BY-SA 4.0 (Wikimedia Commons)" }
,
    185: { url: "/images/auto/art-185.jpg", alt: "Corvette 2027 года уже получает повышение цен", credit: "Фото: Alexander Migl, CC BY-SA 4.0" }
,
    186: { url: "/images/auto/art-186.jpg", alt: "Интерьер концепт-кара Alfa Romeo Cuorerosso", credit: "Фото: Alfa Romeo / Stellantis" }
,
    187: { url: "/images/auto/art-187.jpg", alt: "Покупатели электромобилей по-прежнему хотят большего запаса хода, чем им нужно, показало исследование BMW", credit: "Фото: Motacilla, CC BY-SA 4.0" }
,
    188: { url: "/images/auto/art-188.jpg", alt: "Новый гиперкар Porsche демонстрирует красную черту на 8000 об/мин: видео", credit: "Фото: Alexander Migl, CC BY-SA 4.0" }
,
    189: { url: "/images/auto/art-189.jpg", alt: "Концепт-кар DS SM Tribute от бренда DS Automobiles", credit: "Фото: Y.Leclercq, CC BY-SA 4.0" }
,
    190: { url: "/images/auto/art-190.jpg", alt: "Hyundai Tucson N Line 2027 добавляет спортивный вид без большей мощности", credit: "Фото: Alexander-93, CC BY-SA 4.0" }
,
    191: { url: "/images/auto/art-191.jpg", alt: "BYD Atto 8 дебютирует с девятиминутной быстрой зарядкой", credit: "Фото: Alexander Migl, CC BY-SA 4.0" }
,
    192: { url: "/images/auto/art-192.jpg", alt: "Следующий маленький внедорожник Jeep может возродить свои корни Willys", credit: "Фото: CZmarlin — Christopher Ziemnowicz, releases all rights but a, Public domain" }
,
    193: { url: "/images/auto/art-193.jpg", alt: "Acura обещает три новых внедорожника, включая модель, готовую к приключениям", credit: "Фото: Dorothea Lange / Adam Cuerden, Public domain" }
,
    194: { url: "/images/auto/art-194.jpg", alt: "Помните спортивный автомобиль Zenos E10? оно вернулось", credit: "Фото: Calreyn88, CC BY-SA 4.0" }
,
    195: { url: "/images/auto/art-195.jpg", alt: "Электрический Lexus LFA может получить поддельную секвентальную коробку передач", credit: "Фото: skinnylawyer from Los Angeles, California, USA, CC BY-SA 2.0" }
,
    196: { url: "/images/auto/art-196.jpg", alt: "Сегодня вечером дебютирует Tesla Roadster: смотрите прямую трансляцию", credit: "Фото: Smnt, CC BY-SA 4.0" }
,
    197: { url: "/images/auto/art-197.jpg", alt: "Ford восстановил рекорд Нюрбургринга, но Corvette не будет сопротивляться", credit: "Фото: General Electric Company, Public domain" }
,
    198: { url: "/images/auto/art-198.jpg", alt: "Лучшие (и худшие) города для владения электромобилем: исследование", credit: "Фото: IFCAR, Public domain" }
,
    199: { url: "/images/auto/art-199.jpg", alt: "Послушайте загадочный двигатель Porsche Mission S Rev: видео", credit: "Фото: Matti Blume, CC BY-SA 4.0" }
,
    200: { url: "/images/auto/art-200.jpg", alt: "Представлен внедорожник Mercedes-AMG GT: до 1153 л.с. и три электродвигателя", credit: "Фото: Alexander Migl, CC BY-SA 4.0" }
,
    201: { url: "/images/auto/art-201.jpg", alt: "Porsche Mission S может получить руководство, если оно понадобится клиентам", credit: "Фото: Matti Blume, CC BY-SA 4.0" }
,
    202: { url: "/images/auto/art-202.jpg", alt: "Полиция Дубая пополнила свой автопарк Lamborghini мощностью 907 ​​л.с.", credit: "Фото: AngMoKio, CC BY-SA 3.0" }
,
    203: { url: "/images/auto/art-203.jpg", alt: "GTA VI выйдет ровно через месяц. Финальный трейлер выглядит потрясающе", credit: "Фото: Pedro Ribeiro Simões from Lisboa, Portugal, CC BY 2.0" }
,
    204: { url: "/images/auto/art-204.jpg", alt: "Mercedes заявляет, что внедорожники-купе никуда не денутся: «есть фанаты»", credit: "Фото: Charlie from United Kingdom, CC BY 2.0" }
,
    205: { url: "/images/auto/art-205.jpg", alt: "Bugatti восстанавливает уникальный Veyron с зеркальным алюминиевым кузовом", credit: "Фото: MrWalkr, CC BY-SA 4.0" }
,
    206: { url: "/images/auto/art-206.jpg", alt: "Фотографии: Концепт Porsche Mission S покоряет Нью-Йорк", credit: "Фото: mark.rider's, CC BY 2.0" }
,
    207: { url: "/images/auto/art-207.jpg", alt: "Родстер Tesla заново изобретает выдвижные фары. Типа", credit: "Фото: Editor928, CC BY-SA 4.0" }
,
    208: { url: "/images/auto/art-208.jpg", alt: "GM превращает OnStar в помощника с искусственным интеллектом для вашего автомобиля", credit: "Фото: Monja Klarić, CC BY-SA 4.0" }
,
    209: { url: "/images/auto/art-209.jpg", alt: "Отзыв Toyota Land Cruiser распространяется на 105 000 внедорожников из-за риска возгорания из-за утечки топлива", credit: "Фото: Christopher Crouzet, CC BY-SA 4.0" }
,
    210: { url: "/images/auto/art-210.jpg", alt: "Форд объясняет, почему так сложно давать названия автомобилям: «У каждого есть свое мнение»", credit: "Фото: FOTO:Fortepan — ID 16747 : Adományozó/Donor: Unknown. archiv, Public domain" }
,
    211: { url: "/images/auto/art-211.jpg", alt: "Едва управляемый Ferrari 499P Modificata выставлен на аукцион за более чем 8 миллионов долларов", credit: "Фото: MarcelX42, CC BY-SA 4.0" }
,
    212: { url: "/images/auto/art-212.jpg", alt: "Новый Hyundai Tucson может стать самым популярным", credit: "Фото: Alexander Migl, CC BY-SA 4.0" }
,
    213: { url: "/images/auto/art-213.jpg", alt: "Легендарный AMG Hammer может вернуться", credit: "Фото: nakhon100, CC BY 2.0" }
,
    214: { url: "/images/auto/art-214.jpg", alt: "Генеральный директор Ferrari хвалит родстер Tesla: «Мы должны продолжать мечтать»", credit: "Фото: Clemens Vasters from Viersen, Germany, Germany, CC BY 2.0" }
,
    215: { url: "/images/auto/art-215.jpg", alt: "Audi потратит 4 миллиарда долларов на новый завод в США по производству больших внедорожников", credit: "Фото: Photograph taken by: Thomas Wolf ( Der Wolf im Wald ) Retouc, CC BY-SA 3.0" }
,
    216: { url: "/images/auto/art-216.jpg", alt: "Каждая деталь упакована в первое издание Bentley Torcal", credit: "Фото: Alexander-93, CC BY-SA 4.0" }
,
    217: { url: "/images/auto/art-217.jpg", alt: "Mitsubishi превратила Outlander во внедорожный внедорожник для SEMA", credit: "Фото: Kzaral , cropped and altered by uploader Mr.choppers, CC BY 2.0" }
,
    218: { url: "/images/auto/art-218.jpg", alt: "Следующий четырехместный спортивный автомобиль Alpine откажется от ретро-стиля", credit: "Фото: Lothar Spurzem, CC BY-SA 2.0 de" }
,
    219: { url: "/images/auto/art-219.jpg", alt: "Toyota установила снежные гусеницы на пять своих грузовиков и внедорожников. Почему бы и нет?", credit: "Фото: Greg Gjerdingen from Willmar, USA, CC BY 2.0" }
,
    220: { url: "/images/auto/art-220.jpg", alt: "Koenigsegg отозвал все модели CC850 в Америке. Все семь из них", credit: "Фото: Ank Kumar, CC BY-SA 4.0" }
,
    221: { url: "/images/auto/art-221.jpg", alt: "Китайский бренд Zeekr хочет посоревноваться с BMW и Mercedes: интервью", credit: "Фото: DrUtrecht, CC0" }
,
    222: { url: "/images/auto/art-222.jpg", alt: "Цена на Jeep Compass 2027 года поднимется из-за улучшения стандартных функций", credit: "Фото: Alexander Migl, CC BY-SA 4.0" }
,
    223: { url: "/images/auto/art-223.jpg", alt: "Классический Datsun 240Z получит двигатель Twin-Turbo и кузов из углеродного волокна", credit: "Фото: Rankin Kennedy C.E., Public domain" }
,
    224: { url: "/images/auto/art-224.jpg", alt: "GM предположительно продала ваши данные о вождении. Теперь компания должна выплатить $220 млн.", credit: "Фото: Shixart1985, CC BY 2.0" }
,
    225: { url: "/images/auto/art-225.jpg", alt: "Nissan построил три потрясающих внедорожника для SEMA", credit: "Фото: Nana Kwadwo Safo Jnr, CC BY-SA 4.0" }
,
    226: { url: "/images/auto/art-226.jpg", alt: "Mazda отказывается позволить Mazda3 с механической коробкой передач умереть", credit: "Фото: Jeremy Kupfuwa (Remy Shoots), CC BY-SA 4.0" }
,
    227: { url: "/images/auto/art-227.jpg", alt: "GM отзывает 67 000 электромобилей Chevy Blazer и Cadillac Lyriq из-за опасной проблемы с тормозами", credit: "Фото: Matti Blume, CC BY-SA 4.0" }
,
    228: { url: "/images/auto/art-228.jpg", alt: "GM патентует камеру, которая следит за перетаскивающими полосами и автоматически запускает ваш автомобиль", credit: "Фото: Andy Dingley (scanner), Public domain" }
,
    229: { url: "/images/auto/art-229.jpg", alt: "Владелец F-150 Lightning перепродал свой грузовик и почти получил обратно свои деньги: «немного меньше, чем мы заплатили за новый»", credit: "Фото: A.Savin, FAL" }
,
    230: { url: "/images/auto/art-230.jpg", alt: "Водитель NASCAR купил настоящий танк. ТСЖ недоволен", credit: "Фото: Cress-Dale Photo Co., Public domain" }
,
    231: { url: "/images/auto/art-231.jpg", alt: "Святое дерьмо: Ford Mustang Cobra возвращается", credit: "Фото: Alexander Migl, CC BY-SA 4.0" }
,
    232: { url: "/images/auto/art-232.jpg", alt: "Электрический внедорожник Lucid стоимостью менее 50 000 долларов окажется в центре внимания в новом тизере", credit: "Фото: Jan Engelhardt, CC BY-SA 4.0" }
,
    233: { url: "/images/auto/art-233.jpg", alt: "Новый суперкар Porsche уже замечен на Нюрбургринге", credit: "Фото: Matti Blume, CC BY-SA 4.0" }
,
    234: { url: "/images/auto/art-234.jpg", alt: "Десятки тысяч долларов спустя эта перепроектированная реактивная турбина предотвращает попадание пыли в кузова грузовиков", credit: "Фото: Dllu, CC BY-SA 4.0" }
,
    235: { url: "/images/auto/art-235.jpg", alt: "Есть новый Джеймс Бонд", credit: "Фото: Jan Engelhardt, CC BY-SA 4.0" }
,
    236: { url: "/images/auto/art-236.jpg", alt: "Мы играли в GTA 6. Это рай для автолюбителей", credit: "Фото: Andy Dingley (scanner), Public domain" }
,
    237: { url: "/images/auto/art-237.jpg", alt: "Koenigsegg теперь стоит 1,4 миллиарда долларов после новых инвестиций", credit: "Фото: Retired electrician, CC0" }
,
    238: { url: "/images/auto/art-238.jpg", alt: "Квадратный внедорожник BYD запрещен в ЕС после решения о подражании Land Rover Defender", credit: "Фото: Retired electrician, CC0" }
,
    239: { url: "/images/auto/art-239.jpg", alt: "Новый Ferrari 296 Challenge Stradale — гоночный автомобиль мощностью 670 л.с., на котором можно ездить домой", credit: "Фото: ermell, CC BY-SA 4.0" }
,
    240: { url: "/images/auto/art-240.jpg", alt: "В этом массивном кемпере-внедорожнике есть стиральная машина. и две кухни", credit: "Фото: Retired electrician, CC0" }
,
    241: { url: "/images/auto/art-241.jpg", alt: "McLaren подает в суд на Гордона Мюррея из-за копирования дизайна автомобилей", credit: "Фото: Retired electrician, CC0" }
,
    242: { url: "/images/auto/art-242.jpg", alt: "Bentley придает Continental GT средиземноморский облик", credit: "Фото: DeFacto, CC BY-SA 4.0" }
,
    243: { url: "/images/auto/art-243.jpg", alt: "Kia Seltos 2027 года стоит менее 30 000 долларов и расходует 43 мили на галлон", credit: "Фото: Alexander Migl, CC BY-SA 4.0" }
,
    244: { url: "/images/auto/art-244.jpg", alt: "Он сломал двигатель Mercedes мощностью 375 л.с. Затем он обнаружил странную ошибку", credit: "Фото: Chris1287, Public domain" }
,
    245: { url: "/images/auto/art-245.jpg", alt: "Вот наш первый взгляд на новый седан Nissan Skyline", credit: "Фото: Matti Blume, CC BY-SA 4.0" }
,
    246: { url: "/images/auto/art-246.jpg", alt: "Porsche превращает 911 GT3 Cup в раллийный автомобиль с 75 модификациями", credit: "Фото: Shixart1985, CC BY 2.0" }
,
    247: { url: "/images/auto/art-247.jpg", alt: "Подделка одометра — проблема для американских водителей на 6 миллиардов долларов", credit: "Фото: Retired electrician, CC0" }
,
    248: { url: "/images/auto/art-248.jpg", alt: "Bugatti нашла хитрый способ скрыть всю аудиосистему турбийона", credit: "Фото: I would appreciate being notified if you use my work outside, CC BY-SA 3.0" }
,
    249: { url: "/images/auto/art-249.jpg", alt: "Что, если Ford создаст электромобиль с максимальной производительностью? Встречайте Mach-E GTD", credit: "Фото: Syced, CC0" }
,
    250: { url: "/images/auto/art-250.jpg", alt: "Honda прекращает 25-летнее партнерство с GM после смерти Пролога", credit: "Фото: René Cortin, CC BY-SA 4.0" }
,
    251: { url: "/images/auto/art-251.jpg", alt: "Lamborghini Murciélago: последнему из аналоговых суперкаров с двигателем V12 исполняется 25 лет", credit: "Фото: Hdbdp4, CC BY 4.0" }
,
    252: { url: "/images/auto/art-252.jpg", alt: "Этот Корвет 1981 года года простоял в гараже. Затем его вернули к жизни", credit: "Фото: Jernej Furman from Slovenia, CC BY 2.0" }
,
    253: { url: "/images/auto/art-253.jpg", alt: "Спешите, вы все еще можете купить новый Nissan Versa менее чем за 20 000 долларов.", credit: "Фото: Jernej Furman from Slovenia, CC BY 2.0" }

};

// ЧПУ-адреса статей (транслитерация заголовка). Ключ — номер статьи (1-based).
// При добавлении новой статьи добавляйте и слаг (или сгенерируйте его транслитерацией заголовка).
const SLUGS = {
    1: "elektromobili-v-2026-godu-gonka-za-zapasom-khoda-v-1000-km",
    2: "premery-goda-glavnye-avto-kotorye-vyydut-na-rynok",
    3: "toyota-put-ot-tkatskogo-stanka-do-mirovogo-lidera",
    4: "benzin-dizel-gibrid-ili-elektro-chto-vybrat-v-2026",
    5: "avtoprom-budushchego-bespilotniki-karshering-i-novye-rynki",
    6: "zaryadnye-stantsii-gde-zaryazhatsya-v-doroge-i-skolko-eto-stoit",
    7: "krossovery-2026-chto-vybirayut-semi",
    8: "turbo-ili-atmosfernik-chto-nadezhnee-na-samom-dele",
    9: "ferrari-kak-malenkaya-masterskaya-stala-simvolom-skorosti",
    10: "tesla-vs-kitayskie-brendy-kto-lidiruet-v-elektromobilyakh",
    11: "ekologicheskie-normy-kak-avtoprom-gotovitsya-k-zapretu-dvs",
    12: "volkswagen-narodnyy-avtomobil-i-ego-nasledie",
    13: "gibridy-protiv-elektrichestva-schitaem-chto-vygodnee",
    14: "dizel-zhiv-chto-proiskhodit-s-dizelnymi-motorami",
    15: "batarei-budushchego-natriy-tverdyy-elektrolit-i-lfp",
    16: "porsche-911-60-let-odnoy-legende",
    17: "kitayskie-brendy-shturmuyut-rynok-haval-exeed-i-geely-v-liderakh",
    18: "gibridy-2026-bolshe-ne-perekhodnyy-etap-a-samostoyatelnyy-klass",
    19: "bystraya-zaryadka-vazhnee-zapasa-khoda-epokha-800v-i-900v",
    20: "tverdotelnye-batarei-prototip-mercedes-proekhal-1205-km",
    21: "li-auto-elektronnoe-shassi-i-zapas-khoda-do-1650-km",
    22: "nadezhnost-kitayskikh-mashin-pochemu-servisy-zagruzheny-na-51",
    23: "reyting-prodazh-v-kitae-geely-ex2-xiaomi-su7-i-gonka-byd",
    24: "esteo-v27-gibrid-na-456-l-s-za-5-75-mln-rubley",
    25: "zeekr-bmw-i-gonka-za-900-voltovye-platformy",
    26: "changan-cs75-plus-awd-lokalizatsiya-i-polnyy-privod",
    27: "xiaomi-su7-kak-telefonnyy-gigant-vorvalsya-v-avtoprom",
    28: "elektromobil-zimoy-teryaem-li-my-zapas-khoda-v-moroz",
    29: "lfp-protiv-troynogo-litiya-kakaya-batareya-zhivet-dolshe",
    30: "rezhim-odnoy-pedali-chto-takoe-rekuperatsiya-i-kak-ey-polzovatsya",
    31: "b-u-elektromobil-na-chto-smotret-pri-pokupke",
    32: "sportkary-2026-elektricheskie-i-gibridnye-bestsellery",
    33: "miniveny-i-semeynye-krossovery-obzor-dlya-bolshikh-semey",
    34: "byudzhetnye-avto-2026-chto-kupit-do-2-mln-rubley",
    35: "pikapy-nastupayut-pochemu-gruzovye-mashiny-stanovyatsya-modnymi",
    36: "remen-grm-protiv-tsepi-chto-nadezhnee-i-chto-deshevle",
    37: "kakoe-maslo-lit-v-dvigatel-i-kogda-menyat",
    38: "variator-ili-akpp-sravnivaem-korobki-peredach",
    39: "kak-ekonomit-toplivo-10-privychek-voditelya",
    40: "robot-protiv-avtomata-gde-podvokh-v-robotakh",
    41: "bmw-ot-aviatsionnykh-dvigateley-do-troyki",
    42: "mercedes-benz-rozhdenie-trekhluchevoy-zvezdy",
    43: "honda-ot-mopedov-do-legendarnogo-nsx",
    44: "lada-kak-avtovaz-perezhil-epokhi",
    45: "audi-chetyre-koltsa-i-legenda-quattro",
    46: "utilsbor-2026-kak-menyayutsya-tseny-na-novye-avto",
    47: "kitayskie-elektrokary-zakhvatyvayut-evropu",
    48: "bespilotnye-taksi-gde-oni-uzhe-vozyat-passazhirov",
    49: "vodorod-protiv-batarei-vtoroy-shans-h2-tekhnologiy",
    50: "kuda-ukhodit-vtorichnyy-rynok-trendy-b-u-avtomobiley",
    51: "domashnyaya-zaryadka-stavim-zaryadnuyu-stantsiyu-bez-lishnikh-trat",
    52: "chevrolet-kak-amerika-stroila-svoi-legendy",
    53: "lada-vesta-2026-chto-izmenilos-v-glavnoy-modeli-avtovaza",
    54: "uaz-patriot-i-vnedorozhniki-chto-novogo-v-2026",
    55: "avtovaz-2026-novye-modeli-i-plany-kontserna",
    56: "moskvich-i-vozrozhdenie-rossiyskikh-avtobrendov",
    57: "lokalizatsiya-v-rossii-chto-sobirayut-na-avtozavodakh",
    58: "lgoty-i-subsidii-kak-vygodno-kupit-rossiyskiy-avtomobil",
    59: "rynok-novykh-avtomobiley-v-rossii-itogi-polugodiya-2026",
    60: "pochemu-dorozhayut-avtomobili-faktory-tsen-2026",
    61: "parallelnyy-import-avtomobiley-chto-ostalos-ot-serykh-skhem",
    62: "reyting-marok-po-prodazham-v-rossii-2026",
    63: "dilery-ukhodyat-v-onlayn-kak-teper-pokupayut-avtomobili",
    64: "osago-i-kasko-dlya-novykh-avtomobiley-chto-izmenilos",
    65: "atom-rossiyskiy-elektromobil-vykhodit-na-dorogi",
    66: "rossiyskiy-avtorynok-v-iyule-2026-rost-lidery-i-dolya-kitaytsev",
    67: "euro-7-novye-ekologicheskie-normy-dlya-avtomobiley",
    68: "nissan-ot-datsun-do-mirovogo-lidera-i-obratno",
    69: "podgotovka-k-dalney-poezdke-chek-list-iz-10-punktov",
    70: "kia-ev3-dostupnyy-elektrokrossover-s-zapasom-khoda-do-516-km",
    71: "tseny-i-komplektatsii-kia-ev3-novyy-lider-v-dostupnom-segmente",
    72: "avore-ex2s-dostupnyy-elektromototsikl-so-skorostyu-do-115-km-h",
    73: "trevoga-zapasa-khoda-pochemu-strakh-pered-batareyami-ukhodit-v-proshloe",
    74: "tesla-i-profsoyuzy-v-evrope-zavershenie-zabastovki-v-shvetsii",
    75: "haval-h3"
,
    76: "novaya-chernaya-seriya-mercedes-budet-ispol-zovat-dikiy-ploskiy-v8"
,
    77: "khotite-unikal-nyy-cayenne-ili-panamera-porsche-sdelaet-eto-vozmozhnym"
,
    78: "spyker-vozvrashchaetsya-debyut-c8-preliator-xxv-moshchnost-yu-789-l-s"
,
    79: "gordon-murray-s1-sovremennyy-mclaren-f1-kotorogo-my-zhdali"
,
    80: "pokupateli-911-gt3-pomogli-ubedit-porsche-dat-carrera-s-rukovodstvo",
    81: "ferrari-luce-prodan-za-40-millionov-dollarov",
    82: "mercedes-300-sls-protiv-slr-stirling-moss",
    83: "novyy-mercedes-c-class-ne-vernet-amg-c63-v8"
,
    84: "jeep-tol-ko-chto-predstavil-novyy-cherokee-no-eshche-odin-uzhe-v-puti"
,
    85: "sdelano-vsego-2500-ekzemplyarov-toyota-corolla-posvyashchennaya-60-letiyu-toyota"
,
    86: "gibridnoe-budushchee-lamborghini-obretaet-formu-i-odna-strana-mozhet-sygrat-bole"
,
    87: "bmw-eshche-ne-zakonchila-s-m2-predpolozhitel-no-vyydet-novaya-versiya"
,
    88: "kaliforniya-utverdila-novye-pravila-effektivnosti-zameny-shin-vot-chto-eto-znach"
,
    89: "lamborghini-temerario-tricolore-zazhyog-krasku-na-galechnom-plyazhe"
,
    90: "pochemu-glavnyy-dizayner-tesla-sokhranil-svoy-pled-001-model-s"
,
    91: "ford-rassmatrivaet-vozmozhnost-sozdaniya-deshevogo-ralliynogo-avtomobilya-konech"
,
    92: "federaly-rasshiryayut-rassledovanie-problemnykh-dvigateley-v8-gm"
,
    93: "genesis-g70-teryaet-svoy-luchshiy-dvigatel"
,
    94: "bmw-ubila-vse-nadezhdy-na-novuyu-8-yu-seriyu-nevozmozhno"
,
    95: "volkswagen-tukan-novyy-nebolshoy-pikap-kotorogo-v-ssa-ne-budet",
    96: "kiberkabina-tesla-bez-rulya-poyavitsya-v-ostine-3-sentyabrya"
,
    97: "volvo-khochet-chtoby-ee-phev-dvigalis-kak-elektromobili"
,
    98: "hyundai-bukval-no-podnimaet-kryshu-novym-elitnym-palisade"
,
    99: "land-rover-deniela-kreyga-1959-goda-s-rukopisnoy-zapiskoy-vystavlen-na-auktsion"
,
    100: "lotus-teper-odna-kompaniya-chto-eto-znachit-dlya-emira-i-elektromobiley"
,
    101: "lincoln-corsair-vozvrashchaetsya-v-2027-godu-kak-gibrid-kitayskogo-proizvodstva"
,
    102: "ford-ranger-super-duty-uzhe-stal-ogromnym-khitom-v-avstralii"
,
    103: "acura-zayavila-chto-ne-budet-proizvodit-sportivnye-avtomobili-teper-dver-otkryta"
,
    104: "u-mitsubishi-skoro-poyavitsya-7-novykh-modeley-vot-oni-vse"
,
    105: "istoriya-proiskhozhdeniya-maserati-poluchila-gollivudskoe-osveshchenie-v-novom-f"
,
    106: "eto-mustang-kotoryy-kak-my-khotim-postroil-ford"
,
    107: "lotus-vozvrashchaet-toplivo-s-novym-gibridnym-superkarom"
,
    108: "krupnaya-sdelka-honda-i-nissan-po-programmnomu-obespecheniyu-posle-ikh-neudachno"
,
    109: "ford-bronco-sport-i-maverick-poluchat-snizhenie-tsen-k-2027-godu-no-poteryayut-n"
,
    110: "ram-pridaet-svoim-rabochim-loshadyam-mrachnyy-novyy-vid-k-2027-godu"
,
    111: "aston-martin-poyman-na-testirovanii-svoego-konkurenta-porsche-911-gt3-video"
,
    112: "grok-ot-tesla-teper-vypolnyaet-116-golosovykh-komand-no-mnogie-vladel-tsy-zablok"
,
    113: "subaru-wrx-demonstriruet-ogromnyy-rost-prodazh"
,
    114: "novye-avtomobil-nye-kamery-gm-teper-zapisyvayut-passazhirov-posle-ota-obnovleniy"
,
    115: "brend-volkswagen-seat-mozhet-okazat-sya-na-plakhe-otchet"
,
    116: "tesla-nepravil-no-opredelila-diapazon-svoey-modeli-y-l-agentstvo-po-okhrane-okru"
,
    117: "toyota-highlander-ev-stalkivaetsya-s-novymi-zaderzhkami"
,
    118: "dodge-durango-stanet-temnee-v-2027-godu-s-novoy-kraskoy"
,
    119: "ran-she-bentley-prevoskhodil-rolls-royce-po-prodazham-v-sootnoshenii-3-k-1-bol-s"
,
    120: "za-rubezhom-novyy-pajero-na-udivlenie-dorog-eto-mozhet-byt-plokhoy-novost-yu-dly"
,
    121: "ford-ne-skazhet-smozhet-li-fathom-za-29-945-dollarov-buksirovat-vash-pritsep"
,
    122: "u-polestar-novyy-oblik-i-eto-ne-napugaet-pokupateley-govorit-dizayner"
,
    123: "mitsubishi-pokazala-kontsept-ralliart-pajero-no-zayavila-chto-on-ne-budet-proizv"
,
    124: "tol-ko-odin-ferrari-enzo-byl-postroen-v-matovo-chernom-tsvete-i-teper-vystavlen-"
,
    125: "gm-gotovit-masshtabnuyu-modernizatsiyu-transmissii-dlya-svoikh-gruzovikov-hd-otc"
,
    126: "audi-s-moshchnost-yu-bolee-987-l-s-debyutiruet-v-italii"
,
    127: "honda-passport-trailsport-2027-goda-stala-namnogo-bolee-funktsional-noy"
,
    128: "arendatory-audi-ev-poluchayut-do-10-000-dollarov-za-sokhranenie-svoikh-avtomobil"
,
    129: "eto-avtomobili-kotorye-skoree-vsego-proydut-250-000-mil"
,
    130: "stellantis-zaderzhalsya-jeep-erev-i-ram-rev-otkryvayut-novuyu-khronologiyu"
,
    131: "samyy-ekstremal-nyy-mustang-forda-vstrechaetsya-dazhe-rezhe-chem-vy-dumaete"
,
    132: "nebol-shoy-rabochiy-furgon-ram-vernetsya-v-2027-godu-po-tsene-menee-40-000-dolla"
,
    133: "video-genesis-magma-gt-zvuchit-kak-nastoyashchiy-superkar"
,
    134: "etot-dvigatel-v8-s-dvoynym-turbonadduvom-razvivaet-moshchnost-1200-l-s-bez-gonoc"
,
    135: "pozolochennyy-cadillac-1953-goda-prodan-za-1-275-000-dollarov-ustanoviv-auktsion"
,
    136: "etot-massivnyy-kitayskiy-vnedorozhnik-v-bukval-nom-smysle-yavlyaetsya-tankom"
,
    137: "u-pokupateley-corvette-grand-sport-yavno-est-lyubimyy-tsvet"
,
    138: "istochniki-soobshchayut-chto-jaguar-land-rover-planiruet-postroit-v-ssha-pikap-d"
,
    139: "porsche-cayenne-electric-2027-vykhodit-na-novyy-uroven-blagodarya-avtomaticheski"
,
    140: "noveyshaya-shina-firestone-obeshchaet-uvelichit-probeg-i-uluchshit-stseplenie-s-"
,
    141: "vy-mozhete-kupit-shestikolesnyy-ford-ecosport-2019-goda-bez-rezerva"
,
    142: "novye-dvigateli-chevy-v8-otkazalis-ot-shchupa-i-stali-tsifrovymi"
,
    143: "sleduyushchimi-elektromobilyami-maserati-mogut-stat-bol-shoy-gt-i-vnedorozhnik-o"
,
    144: "tseny-na-benzin-vyrosli-kak-i-prodazhi-elektromobiley"
,
    145: "sleduyushchiy-audi-a4-otlozhen-do-2029-goda-poskol-ku-novaya-platforma-elektromo"
,
    146: "dzheremi-klarkson-prodaet-tri-svoikh-samykh-znamenitykh-avtomobilya-grand-tour"
,
    147: "vpervye-za-shest-let-ford-ne-vyigraet-premiyu-gruzovik-goda-v-severnoy-amerike"
,
    148: "novyy-general-nyy-direktor-apple-avtomobil-nyy-paren-emu-prinadlezhit-odin-iz-sa"
,
    149: "nissan-rogue-hybrid-2027-goda-debyutiruet-s-raskhodom-topliva-38-mil-na-gallon-n"
,
    150: "porsche-rabotaet-nad-avtomaticheskoy-korobkoy-peredach-kotoraya-vydaet-sebya-za-"
,
    151: "zakazy-volkswagen-na-elektromobili-operezhayut-zakazy-na-benzinovye-avtomobili-v"
,
    152: "lexus-lx-2027-goda-poluchit-novye-tsveta-krasnye-tormoza-i-drugie-standartnye-te"
,
    153: "modernizatsiya-turbomax-ot-gm-daet-kolorado-i-kan-onu-350-l-s"
,
    154: "bentley-otkazyvaetsya-ot-ekranov-perednego-passazhira-tekhnologii-dolzhny-povysh"
,
    155: "bentley-otkazyvaetsya-ot-sroka-vypuska-elektromobiley-k-2030-godu-sokhranyaya-ga"
,
    156: "subaru-vozrozhdaet-bazovuyu-impreza-i-snizhaet-startovuyu-tsenu-na-2027-god"
,
    157: "mini-otpravlyaet-zemlyaka-s-palatkoy-na-kryshe-na-ralli-rebelle"
,
    158: "poslushayte-kak-jensen-interceptor-moshchnost-yu-960-l-s-raskryvaet-svoy-v8-s-na"
,
    159: "lamborghini-prodolzhaet-namekat-na-vremennyy-sterrato"
,
    160: "betmobil-1992-goda-ispol-zovannyy-v-ekrane-vystavyat-na-auktsion-i-mogut-prodat-"
,
    161: "honda-vozvrashchaetsya-k-svoemu-rekordu-kruga-so-skorost-yu-241-428-mil-v-chas-v"
,
    162: "kitayskiy-byd-blizok-k-tomu-chtoby-prevzoyti-ford-po-prodazham-v-evrope"
,
    163: "patent-tesla-roadster-pokazyvaet-skrytoe-krylo-kotoroe-mozhet-sozdavat-1543-funt"
,
    164: "rezvani-sdelal-ruchnoy-komplekt-ferrari-za-25-000-dollarov-net-stsepleniya"
,
    165: "nissan-rogue-hybrid-2027-poyavitsya-v-noyabre-s-sovershenno-drugoy-transmissiey"
,
    166: "tyuner-bmw-ac-schnitzer-poluchaet-vtoroy-shans-posle-pochti-zakrytiya"
,
    167: "belyy-dom-rassmatrivaet-vozmozhnost-90-dnevnogo-zapreta-na-eksport-dizel-nogo-to"
,
    168: "bmw-sokrashchaet-svoy-model-nyy-ryad-chtoby-osvobodit-mesto-dlya-bolee-krupnogo-"
,
    169: "vash-novyy-avtomobil-peredaet-vashi-lichnye-dannye-bez-tvoego-vedoma"
,
    170: "hyundai-tucson-2027-stanet-bol-she-i-ob-emnee-ego-moshchnost-dostignet-288-l-s"
,
    171: "ford-zayavlyaet-chto-ego-gruzovik-fathom-stoimost-yu-30-000-dollarov-potrebuet-c"
,
    172: "bmw-otmechaet-million-avtomobiley-m-anonsiruya-sleduyushchiy-m3"
,
    173: "range-rover-sport-otozvan-iz-za-zadnikh-podramnikov-kotorye-mogut-tresnut"
,
    174: "general-nyy-direktor-stellantis-vidit-ogromnye-vozmozhnosti-dlya-deshevykh-avtom"
,
    175: "pobediteli-i-proigravshie-sentyabr-skikh-prodazh-avtomobiley"
,
    176: "mercedes-otkazyvaetsya-ot-trekh-modeley-k-2027-godu"
,
    177: "prodazhi-nissan-v-ssha-rastut-19-y-mesyats-podryad"
,
    178: "elektricheskiy-vnedorozhnik-mazda-pozvolyaet-vykrikivat-nenormativnuyu-leksiku-c"
,
    179: "v-etom-godu-kolichestvo-ugonov-avtomobiley-snizilos-vo-vsekh-50-shtatakh"
,
    180: "ukradennyy-corvette-c7-grand-sport-nayden-posle-pyati-let-pod-vodoy"
,
    181: "nismo-otkryvaet-svoy-pervyy-kontsertnyy-tsentr-za-predelami-yaponii"
,
    182: "eto-ford-gt-duga-demuro-i-vy-mozhete-ego-kupit"
,
    183: "samye-deshevye-vnedorozhniki-chevrolet-preterpyat-bol-shie-izmeneniya-v-2027-god"
,
    184: "chevy-silverado-hd-v-2027-godu-stanet-namnogo-dorozhe"
,
    185: "corvette-2027-goda-uzhe-poluchaet-povyshenie-tsen"
,
    186: "novyy-sportivnyy-avtomobil-alfa-romeo-imeet-chetyrekhmestnuyu-komponovku-video"
,
    187: "pokupateli-elektromobiley-po-prezhnemu-khotyat-bol-shego-zapasa-khoda-chem-im-nu"
,
    188: "novyy-giperkar-porsche-demonstriruet-krasnuyu-chertu-na-8000-ob-min-video"
,
    189: "brend-stellantis-ds-automobiles-podaet-priznaki-zhizni-s-novym-kontsept-karom"
,
    190: "hyundai-tucson-n-line-2027-dobavlyaet-sportivnyy-vid-bez-bol-shey-moshchnosti"
,
    191: "byd-atto-8-debyutiruet-s-devyatiminutnoy-bystroy-zaryadkoy"
,
    192: "sleduyushchiy-malen-kiy-vnedorozhnik-jeep-mozhet-vozrodit-svoi-korni-willys"
,
    193: "acura-obeshchaet-tri-novykh-vnedorozhnika-vklyuchaya-model-gotovuyu-k-priklyuche"
,
    194: "pomnite-sportivnyy-avtomobil-zenos-e10-ono-vernulos"
,
    195: "elektricheskiy-lexus-lfa-mozhet-poluchit-poddel-nuyu-sekvental-nuyu-korobku-pere"
,
    196: "segodnya-vecherom-debyutiruet-tesla-roadster-smotrite-pryamuyu-translyatsiyu"
,
    197: "ford-vosstanovil-rekord-nyurburgringa-no-corvette-ne-budet-soprotivlyat-sya"
,
    198: "luchshie-i-khudshie-goroda-dlya-vladeniya-elektromobilem-issledovanie"
,
    199: "poslushayte-zagadochnyy-dvigatel-porsche-mission-s-rev-video"
,
    200: "predstavlen-vnedorozhnik-mercedes-amg-gt-do-1153-l-s-i-tri-elektrodvigatelya"
,
    201: "porsche-mission-s-mozhet-poluchit-rukovodstvo-esli-ono-ponadobitsya-klientam"
,
    202: "politsiya-dubaya-popolnila-svoy-avtopark-lamborghini-moshchnost-yu-907-l-s"
,
    203: "gta-vi-vyydet-rovno-cherez-mesyats-final-nyy-treyler-vyglyadit-potryasayushche"
,
    204: "mercedes-zayavlyaet-chto-vnedorozhniki-kupe-nikuda-ne-denutsya-est-fanaty"
,
    205: "bugatti-vosstanavlivaet-unikal-nyy-veyron-s-zerkal-nym-alyuminievym-kuzovom"
,
    206: "fotografii-kontsept-porsche-mission-s-pokoryaet-n-yu-york"
,
    207: "rodster-tesla-zanovo-izobretaet-vydvizhnye-fary-tipa"
,
    208: "gm-prevrashchaet-onstar-v-pomoshchnika-s-iskusstvennym-intellektom-dlya-vashego-"
,
    209: "otzyv-toyota-land-cruiser-rasprostranyaetsya-na-105-000-vnedorozhnikov-iz-za-ris"
,
    210: "ford-ob-yasnyaet-pochemu-tak-slozhno-davat-nazvaniya-avtomobilyam-u-kazhdogo-est"
,
    211: "edva-upravlyaemyy-ferrari-499p-modificata-vystavlen-na-auktsion-za-bolee-chem-8-"
,
    212: "novyy-hyundai-tucson-mozhet-stat-samym-populyarnym"
,
    213: "legendarnyy-amg-hammer-mozhet-vernut-sya"
,
    214: "general-nyy-direktor-ferrari-khvalit-rodster-tesla-my-dolzhny-prodolzhat-mechtat"
,
    215: "audi-potratit-4-milliarda-dollarov-na-novyy-zavod-v-ssha-po-proizvodstvu-bol-shi"
,
    216: "kazhdaya-detal-upakovana-v-pervoe-izdanie-bentley-torcal"
,
    217: "mitsubishi-prevratila-outlander-vo-vnedorozhnyy-vnedorozhnik-dlya-sema"
,
    218: "sleduyushchiy-chetyrekhmestnyy-sportivnyy-avtomobil-alpine-otkazhetsya-ot-retro-"
,
    219: "toyota-ustanovila-snezhnye-gusenitsy-na-pyat-svoikh-gruzovikov-i-vnedorozhnikov-"
,
    220: "koenigsegg-otozval-vse-modeli-cc850-v-amerike-vse-sem-iz-nikh"
,
    221: "kitayskiy-brend-zeekr-khochet-posorevnovat-sya-s-bmw-i-mercedes-interv-yu"
,
    222: "tsena-na-jeep-compass-2027-goda-podnimetsya-iz-za-uluchsheniya-standartnykh-funk"
,
    223: "klassicheskiy-datsun-240z-poluchit-dvigatel-twin-turbo-i-kuzov-iz-uglerodnogo-vo"
,
    224: "gm-predpolozhitel-no-prodala-vashi-dannye-o-vozhdenii-teper-kompaniya-dolzhna-vy"
,
    225: "nissan-postroil-tri-potryasayushchikh-vnedorozhnika-dlya-sema"
,
    226: "mazda-otkazyvaetsya-pozvolit-mazda3-s-mekhanicheskoy-korobkoy-peredach-umeret"
,
    227: "gm-otzyvaet-67-000-elektromobiley-chevy-blazer-i-cadillac-lyriq-iz-za-opasnoy-pr"
,
    228: "gm-patentuet-kameru-kotoraya-sledit-za-peretaskivayushchimi-polosami-i-avtomatic"
,
    229: "vladelets-f-150-lightning-pereprodal-svoy-gruzovik-i-pochti-poluchil-obratno-svo"
,
    230: "voditel-nascar-kupil-nastoyashchiy-tank-tszh-nedovolen"
,
    231: "svyatoe-der-mo-ford-mustang-cobra-vozvrashchaetsya"
,
    232: "elektricheskiy-vnedorozhnik-lucid-stoimost-yu-menee-50-000-dollarov-okazhetsya-v"
,
    233: "novyy-superkar-porsche-uzhe-zamechen-na-nyurburgringe"
,
    234: "desyatki-tysyach-dollarov-spustya-eta-pereproektirovannaya-reaktivnaya-turbina-p"
,
    235: "est-novyy-dzheyms-bond"
,
    236: "my-igrali-v-gta-6-eto-ray-dlya-avtolyubiteley"
,
    237: "koenigsegg-teper-stoit-1-4-milliarda-dollarov-posle-novykh-investitsiy"
,
    238: "kvadratnyy-vnedorozhnik-byd-zapreshchen-v-es-posle-resheniya-o-podrazhanii-land-"
,
    239: "novyy-ferrari-296-challenge-stradale-gonochnyy-avtomobil-moshchnost-yu-670-l-s-n"
,
    240: "v-etom-massivnom-kempere-vnedorozhnike-est-stiral-naya-mashina-i-dve-kukhni"
,
    241: "mclaren-podaet-v-sud-na-gordona-myurreya-iz-za-kopirovaniya-dizayna-avtomobiley"
,
    242: "bentley-pridaet-continental-gt-sredizemnomorskiy-oblik"
,
    243: "kia-seltos-2027-goda-stoit-menee-30-000-dollarov-i-raskhoduet-43-mili-na-gallon"
,
    244: "on-slomal-dvigatel-mercedes-moshchnost-yu-375-l-s-zatem-on-obnaruzhil-strannuyu-"
,
    245: "vot-nash-pervyy-vzglyad-na-novyy-sedan-nissan-skyline"
,
    246: "porsche-prevrashchaet-911-gt3-cup-v-ralliynyy-avtomobil-s-75-modifikatsiyami"
,
    247: "poddelka-odometra-problema-dlya-amerikanskikh-voditeley-na-6-milliardov-dollarov"
,
    248: "bugatti-nashla-khitryy-sposob-skryt-vsyu-audiosistemu-turbiyona"
,
    249: "chto-esli-ford-sozdast-elektromobil-s-maksimal-noy-proizvoditel-nost-yu-vstrecha"
,
    250: "honda-prekrashchaet-25-letnee-partnerstvo-s-gm-posle-smerti-prologa"
,
    251: "lamborghini-murci-lago-poslednemu-iz-analogovykh-superkarov-s-dvigatelem-v12-isp"
,
    252: "etot-korvet-1981-goda-goda-prostoyal-v-garazhe-zatem-ego-vernuli-k-zhizni"
,
    253: "speshite-vy-vse-eshche-mozhete-kupit-novyy-nissan-versa-menee-chem-za-20-000-dol"

};

if (typeof module !== 'undefined' && module.exports) module.exports = { IMAGES, SLUGS };
