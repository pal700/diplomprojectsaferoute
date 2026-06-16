'use strict';

// ══════════════════════════════════════════════════════════════
//  TRANSLATIONS
// ══════════════════════════════════════════════════════════════
const TR = {
  en:{
    title:'SafeRoute Kids',sub:'Almaty',tag:'Almaty — Safe School Routes',
    child_nm:'Child',child_ds:'Navigate safely to school',
    parent_nm:'Parent',parent_ds:"Track your child's journey",
    nl:'Your Name',pl:'PIN (4 digits)',pl_p:'Password',
    btn:'Enter App →',hint:'New name = new account · Existing name = sign in with PIN',
    so:'Sign out',ch_mode:'Child Mode',pa_mode:'Parent Mode',
    gps_lbl:'GPS Tracker',gps_off:'GPS Off',gps_on:'GPS Active',
    gps_hint:'Start a journey to activate',
    rp_lbl:'Route Planner',from:'FROM',to:'TO',
    uml:'📍 My Location',pm:'🗺 Pick on Map',
    ri_lbl:'Route Info',dist:'Distance',wt:'Walk time',
    trf_lbl:'Traffic & Safety',
    start_j:'🚶 Start Journey',stop_j:'⏹ Stop Journey',cr:'✕ Clear Route',
    fl_lbl:'Family Link',alr_lbl:'Active Alerts',
    ct_lbl:'Child Tracker',ls:'Last seen',rp:'Route progress',
    ov_lbl:'Overview',scl_stat:'Schools & Colleges',alr_stat:'Active Alerts',
    fl_p_lbl:'Family Link',alr_p_lbl:'Active Alerts',
    settings:'Settings',app_sec:'Appearance',dm:'Dark Mode',dm_s:'Switch to dark theme',
    lng_sec:'Language',lng_lbl:'Select Language',map_sec:'Map',
    sz:'School Zones',sz_s:'Highlight safety areas on map',
    tf:'Traffic Warnings',tf_s:'Show rush hour & traffic info',
    rep:'Report Alert',sub:'Submit Alert',
    spd_lbl:'Speed:',loc_lbl:'Location:',fc:'📍 Show on Map',
    no_child:'No linked child',offline:'⚫ Offline',
    en_route:'🔵 En Route',at_school:'🟢 At School',at_home:'🏠 At Home',
    gen_code:'🔗 Generate Family Code',enter_code:'Enter code from child:',
    link_btn:'Link Account',linked_to:'✅ Linked to',copy:'Copy',
    search_addr:'Search address...',from_lbl:'Home',to_lbl:'School',
    // Bus info
    bus_btn:'🚌 Bus & Transport Info',bus_ttl:'🚌 Bus & Transport',
    bus_live_tab:'🛰️ CityBus Live',bus_sch_tab:'🏫 School Buses',
    bus_sch_hint:'Contact the school to register for bus service',
    bus_tips_ttl:'Almaty Transport Tips',
    bus_tips_txt:'A valid bus card (e-ticket) is required. Available at metro stations and kiosks. Free transfer within 90 min.',
    bus_safe_ttl:'School Bus Safety Rules',
    bus_safe_txt:'Wait at the designated stop. Never run after a moving bus. Keep your pass visible. Call school if you miss the bus.',
    bus_rec:'⭐ Recommended for your route',bus_all:'All Routes',
    pickup_lbl:'Pick-up',dropoff_lbl:'Drop-off',
    // Traffic
    trf_speed:'Speed Limits',
    trf_speed_txt:'School zone <span class="spdbdg sg">20 km/h</span> &nbsp;·&nbsp; Residential <span class="spdbdg sa">40 km/h</span> &nbsp;·&nbsp; Main road <span class="spdbdg sr">60 km/h</span>',
    trf_rush:'Rush Hour Active',trf_rush_txt:'High traffic now (7–9 AM or 4–6 PM). Stay on sidewalks. Cross only at signals.',
    trf_clear:'Light Traffic',trf_clear_txt:'Roads are clear. Good time to travel safely.',
    trf_zone:'School Zone',trf_zone_txt:'School zone ahead — drivers must yield to pedestrians. Use the marked crosswalk.',
    trf_pub:'Live transit nearby',
    trf_haz1:'Al-Farabi / Dostyk intersection',trf_haz1_txt:'High-speed crossroads. Use pedestrian underpass.',
    trf_haz2:'Rozybakiev / Abay junction',trf_haz2_txt:'Busy junction — drivers may ignore red lights. Wait for full stop.',
    trf_dark:'Low Visibility',trf_dark_txt:'It is dark outside. Wear bright or reflective clothing. Stay on well-lit paths.',
    trf_safe:'Safety Reminder',trf_safe_txt:'Walk on sidewalks. Never cross on red. Make eye contact with drivers before crossing.',
    // Messages
    need_start:'Set a start point first!',need_school:'Select a school first!',
    j_started:'🚶 Journey started! GPS active.',j_stopped:'✅ Journey stopped. GPS off.',
    pick_msg:'Tap the map to set your start point',start_set:'📍 Start point set!',loc_found:'📍 Location found!',
    gps_acquiring:'Acquiring GPS…',gps_wait:'Please wait…',
    gps_denied_msg:'GPS denied — check browser permissions',
    gps_unavail_msg:'GPS position unavailable',gps_timeout_msg:'GPS timed out',
    gps_sim:'📍 Simulation active',gps_sim_info:'GPS unavailable — simulating movement along your route.',
    gps_not_sup:'GPS not supported by this browser',
    alr_pick:'Select an alert type',alr_ok:'🚨 Alert submitted! Stay safe.',
    alr_reported:'Reported',alr_tap:'· tap to view on map',alr_none:'No active alerts. All clear!',
    alr_acc:'Accident',alr_haz:'Road Hazard',alr_pol:'Police',
    alr_sus:'Suspicious',alr_blk:'Blocked Road',alr_con:'Construction',
    code_share:'Share this code with your child:',code_exp_lbl:'Expires:',
    code_bad:'Invalid or expired code',code_short:'Enter a valid code',code_copied:'Code copied!',
    child_gps_wait:'Child GPS not active yet',
    map_streets:'Streets',map_dark:'Dark',map_sat:'Satellite',map_2gis:'2GIS',
    w_clear:'Clear',w_cloudy:'Cloudy',w_foggy:'Foggy',w_mixed:'Mixed',
    w_city:'Almaty',w_wind:'Wind',w_loading:'Loading...',w_err:'Weather unavailable',
    open_2gis_walk:'🗺 Walk in 2GIS',open_2gis_bus:'🚌 Transit in 2GIS',
    mob_search:'Search or build a route…',mob_route:'Route',mob_buses:'Buses',mob_alerts:'Alerts',
    mob_route_info:'Route info',mob_tracker:'Tracker',mob_report:'Report',mob_weather:'Weather',
    mob_profile:'Profile',mob_go:'Go!',mob_stop:'Stop',app_lbl:'App',
    institutions:'Schools & Colleges',college_lbl:'College',school_lbl:'School',special_lbl:'Featured IT college',
    sync_live:'Live',sync_local:'Local-only',sync_mode:'sync mode',
    sharing_location:'Sharing location',since_lbl:'since',live_tracking_active:'Live tracking active',
    waiting_child:'Waiting for child to enter the code…',initializing:'Initializing…',
    unlink:'Unlink',new_code:'New code',new_code_generated:'New code generated',this_account:'this account',
    unlink_confirm:'Unlink from',unlinked:'Unlinked',
    nav_follow:'Follow the highlighted walking line',nav_start:'Start the route',
    nav_arrive:'Arrive at',nav_school_ahead:'School ahead',nav_turn_left:'Turn left',
    nav_turn_right:'Turn right',nav_continue:'Continue',nav_continue_straight:'Continue straight',
    nav_roundabout:'Use the roundabout',nav_keep_right:'Keep right soon',nav_keep_left:'Keep left soon',
    nav_walk_straight:'Walk straight',nav_stay_route:'Stay on the walking route',nav_next:'Next',nav_in:'In',
    parent_route:'Child route',sos:'SOS',sos_sent:'SOS sent to parent',sos_parent:'SOS: child asks for help',
    coords_lbl:'Coordinates',time_lbl:'Time',safe_walk:'Start Safe Walk',safe_walk_on:'Safe Walk active',
    route_deviation:'Child deviated from the safe route',back_on_route:'Back on safe route',
    arrived_school:'Child arrived at school',left_school:'Child left school',arrived_home:'Child arrived home',left_home:'Child left home',
    school_zone:'School geofence',home_zone:'Home geofence',movement_history:'Movement history',
    safety_score:'Safety Score',score_near_school:'+ near school zone',score_route:'+ walking line built',
    score_alerts:'+ few active alerts',score_alerts_bad:'- active alerts nearby',score_distance_bad:'- long walking distance',
    score_hazard_bad:'- busy intersection nearby',realtime_nav:'Realtime Navigator',live_transit:'Live transit',
    sidewalk_ahead:'Sidewalk route ahead',busy_crossing:'Busy road crossing ahead',school_zone_ahead:'School zone ahead',
    gps_online:'Online',gps_weak:'GPS signal weak',gps_offline_5:'Offline for 5 minutes',
    add_photo:'Add photo',photo_added:'Photo attached',qr_link:'QR link',scan_qr:'Scan QR',
    qr_scan_fallback:'QR scanner unavailable. Enter code manually.',voice_hint:'Voice guidance active',
    min_lbl:'min',km_away:'km away',
  },
  ru:{
    title:'SafeRoute Kids',sub:'Алматы',tag:'Алматы — Безопасные маршруты',
    child_nm:'Ребёнок',child_ds:'Безопасный маршрут в школу',
    parent_nm:'Родитель',parent_ds:'Отслеживайте путь ребёнка',
    nl:'Ваше имя',pl:'PIN (4 цифры)',pl_p:'Пароль',
    btn:'Войти →',hint:'Новое имя — новый аккаунт · Существующее — введите PIN',
    so:'Выйти',ch_mode:'Режим ребёнка',pa_mode:'Режим родителя',
    gps_lbl:'GPS-трекер',gps_off:'GPS выкл.',gps_on:'GPS активен',
    gps_hint:'Начните маршрут для активации',
    rp_lbl:'Планировщик маршрута',from:'ОТКУДА',to:'КУДА',
    uml:'📍 Моё место',pm:'🗺 Выбрать на карте',
    ri_lbl:'Информация',dist:'Расстояние',wt:'Время пешком',
    trf_lbl:'Трафик и безопасность',
    start_j:'🚶 Начать маршрут',stop_j:'⏹ Остановить',cr:'✕ Сбросить маршрут',
    fl_lbl:'Семейная связь',alr_lbl:'Активные сигналы',
    ct_lbl:'Трекер ребёнка',ls:'Последний раз',rp:'Прогресс маршрута',
    ov_lbl:'Обзор',scl_stat:'Школы и колледжи',alr_stat:'Активные сигналы',
    fl_p_lbl:'Семейная связь',alr_p_lbl:'Активные сигналы',
    settings:'Настройки',app_sec:'Вид',dm:'Тёмный режим',dm_s:'Переключить тёмную тему',
    lng_sec:'Язык',lng_lbl:'Выбрать язык',map_sec:'Карта',
    sz:'Школьные зоны',sz_s:'Выделить зоны безопасности',
    tf:'Предупреждения о трафике',tf_s:'Показывать пробки и предупреждения',
    rep:'Сообщить о ситуации',sub:'Отправить сигнал',
    spd_lbl:'Скорость:',loc_lbl:'Место:',fc:'📍 Показать на карте',
    no_child:'Ребёнок не подключён',offline:'⚫ Не в сети',
    en_route:'🔵 В пути',at_school:'🟢 В школе',at_home:'🏠 Дома',
    gen_code:'🔗 Создать код связи',enter_code:'Введите код ребёнка:',
    link_btn:'Связать аккаунты',linked_to:'✅ Подключён к',copy:'Копировать',
    search_addr:'Поиск адреса...',from_lbl:'Дом',to_lbl:'Школа',
    // Bus info
    bus_btn:'🚌 Информация об автобусах',bus_ttl:'🚌 Автобусы и транспорт',
    bus_live_tab:'🛰️ CityBus Live',bus_sch_tab:'🏫 Школьные автобусы',
    bus_sch_hint:'Свяжитесь со школой для записи на автобус',
    bus_tips_ttl:'Транспорт Алматы',
    bus_tips_txt:'Требуется электронный проездной. Продаётся на станциях метро и в киосках. Бесплатная пересадка в течение 90 мин.',
    bus_safe_ttl:'Правила безопасности в школьном автобусе',
    bus_safe_txt:'Ожидайте на остановке. Не бегите за движущимся автобусом. Держите проездной на виду. Звоните в школу при пропуске.',
    bus_rec:'⭐ Рекомендуется для вашего маршрута',bus_all:'Все маршруты',
    pickup_lbl:'Посадка',dropoff_lbl:'Высадка',
    // Traffic
    trf_speed:'Скоростные ограничения',
    trf_speed_txt:'Школьная зона <span class="spdbdg sg">20 км/ч</span> &nbsp;·&nbsp; Жилые: <span class="spdbdg sa">40 км/ч</span> &nbsp;·&nbsp; Главная дорога: <span class="spdbdg sr">60 км/ч</span>',
    trf_rush:'Час пик',trf_rush_txt:'Высокий трафик сейчас (7–9 или 16–18). Держитесь тротуаров. Переходите только на зелёный.',
    trf_clear:'Свободная дорога',trf_clear_txt:'Дороги свободны. Хорошее время для безопасной поездки.',
    trf_zone:'Школьная зона',trf_zone_txt:'Школьная зона впереди — водители обязаны уступать пешеходам. Используйте переход.',
    trf_pub:'Живой транспорт рядом',
    trf_haz1:'Перекрёсток Аль-Фараби / Достык',trf_haz1_txt:'Скоростной перекрёсток. Используйте подземный переход.',
    trf_haz2:'Перекрёсток Розыбакиева / Абая',trf_haz2_txt:'Оживлённый перекрёсток — водители могут игнорировать красный. Ждите полной остановки.',
    trf_dark:'Плохая видимость',trf_dark_txt:'На улице темно. Носите яркую или светоотражающую одежду. Держитесь освещённых путей.',
    trf_safe:'Напоминание о безопасности',trf_safe_txt:'Идите по тротуару. Не переходите на красный. Смотрите в глаза водителям.',
    // Messages
    need_start:'Сначала укажите начальную точку!',need_school:'Сначала выберите школу!',
    j_started:'🚶 Маршрут начат! GPS активен.',j_stopped:'✅ Маршрут остановлен. GPS выкл.',
    pick_msg:'Нажмите на карту для установки начальной точки',start_set:'📍 Начальная точка установлена!',loc_found:'📍 Местоположение найдено!',
    gps_acquiring:'Поиск GPS…',gps_wait:'Пожалуйста, подождите…',
    gps_denied_msg:'GPS запрещён — проверьте разрешения браузера',
    gps_unavail_msg:'Позиция GPS недоступна',gps_timeout_msg:'GPS не отвечает',
    gps_sim:'📍 Симуляция активна',gps_sim_info:'GPS недоступен — симуляция движения по маршруту.',
    gps_not_sup:'GPS не поддерживается браузером',
    alr_pick:'Выберите тип сигнала',alr_ok:'🚨 Сигнал отправлен! Будьте осторожны.',
    alr_reported:'Сообщено',alr_tap:'· нажмите для просмотра',alr_none:'Активных сигналов нет. Всё в порядке!',
    alr_acc:'Авария',alr_haz:'Опасность на дороге',alr_pol:'Полиция',
    alr_sus:'Подозрительное',alr_blk:'Перекрытая дорога',alr_con:'Строительство',
    code_share:'Отправьте этот код ребёнку:',code_exp_lbl:'Истекает:',
    code_bad:'Неверный или истёкший код',code_short:'Введите действительный код',code_copied:'Код скопирован!',
    child_gps_wait:'GPS ребёнка ещё не активен',
    map_streets:'Улицы',map_dark:'Тёмная',map_sat:'Спутник',map_2gis:'2ГИС',
    w_clear:'Ясно',w_cloudy:'Облачно',w_foggy:'Туман',w_mixed:'Переменно',
    w_city:'Алматы',w_wind:'Ветер',w_loading:'Загрузка...',w_err:'Погода недоступна',
    open_2gis_walk:'🗺 Пешком в 2ГИС',open_2gis_bus:'🚌 Транспорт в 2ГИС',
    mob_search:'Найти или построить маршрут…',mob_route:'Маршрут',mob_buses:'Автобусы',mob_alerts:'Сигналы',
    mob_route_info:'Инфо маршрута',mob_tracker:'Трекер',mob_report:'Сообщить',mob_weather:'Погода',
    mob_profile:'Профиль',mob_go:'В путь!',mob_stop:'Стоп',app_lbl:'Приложение',
    institutions:'Школы и колледжи',college_lbl:'Колледж',school_lbl:'Школа',special_lbl:'Особый IT-колледж',
    sync_live:'Онлайн',sync_local:'Локально',sync_mode:'режим синхронизации',
    sharing_location:'Геолокация передаётся',since_lbl:'с',live_tracking_active:'Отслеживание активно',
    waiting_child:'Ждём, пока ребёнок введёт код…',initializing:'Инициализация…',
    unlink:'Отвязать',new_code:'Новый код',new_code_generated:'Новый код создан',this_account:'этого аккаунта',
    unlink_confirm:'Отвязать от',unlinked:'Связь отключена',
    nav_follow:'Идите по выделенной линии маршрута',nav_start:'Начало маршрута',
    nav_arrive:'Прибытие в',nav_school_ahead:'Учебное заведение впереди',nav_turn_left:'Поверните налево',
    nav_turn_right:'Поверните направо',nav_continue:'Продолжайте движение',nav_continue_straight:'Идите прямо',
    nav_roundabout:'Используйте круговое движение',nav_keep_right:'Скоро держитесь правее',nav_keep_left:'Скоро держитесь левее',
    nav_walk_straight:'Идите прямо',nav_stay_route:'Оставайтесь на пешем маршруте',nav_next:'Далее',nav_in:'Через',
    parent_route:'Маршрут ребёнка',sos:'SOS',sos_sent:'SOS отправлен родителю',sos_parent:'SOS: ребёнок просит помощи',
    coords_lbl:'Координаты',time_lbl:'Время',safe_walk:'Начать безопасную прогулку',safe_walk_on:'Безопасная прогулка активна',
    route_deviation:'Ребёнок отклонился от безопасного маршрута',back_on_route:'Вернулся на безопасный маршрут',
    arrived_school:'Ребёнок прибыл в школу',left_school:'Ребёнок покинул школу',arrived_home:'Ребёнок прибыл домой',left_home:'Ребёнок вышел из дома',
    school_zone:'Геозона школы',home_zone:'Геозона дома',movement_history:'История движения',
    safety_score:'Оценка безопасности',score_near_school:'+ рядом учебное заведение',score_route:'+ построена пешая линия',
    score_alerts:'+ мало активных сигналов',score_alerts_bad:'- рядом активные сигналы',score_distance_bad:'- длинная пешая дистанция',
    score_hazard_bad:'- рядом опасный перекрёсток',realtime_nav:'Навигатор онлайн',live_transit:'Живой транспорт',
    sidewalk_ahead:'Впереди безопасный тротуарный маршрут',busy_crossing:'Впереди оживлённый переход',school_zone_ahead:'Впереди школьная зона',
    gps_online:'Онлайн',gps_weak:'Слабый GPS-сигнал',gps_offline_5:'Не в сети 5 минут',
    add_photo:'Добавить фото',photo_added:'Фото прикреплено',qr_link:'QR-связь',scan_qr:'Сканировать QR',
    qr_scan_fallback:'QR-сканер недоступен. Введите код вручную.',voice_hint:'Голосовые подсказки активны',
    min_lbl:'мин',km_away:'км',
  },
  kk:{
    title:'SafeRoute Kids',sub:'Алматы',tag:'Алматы — Қауіпсіз мектеп жолдары',
    child_nm:'Бала',child_ds:'Мектепке қауіпсіз жол',
    parent_nm:'Ата-ана',parent_ds:'Баланың жолын бақылаңыз',
    nl:'Атыңыз',pl:'PIN (4 сан)',pl_p:'Құпиясөз',
    btn:'Кіру →',hint:'Жаңа аты — жаңа аккаунт · Бар атқа PIN енгізіңіз',
    so:'Шығу',ch_mode:'Бала режимі',pa_mode:'Ата-ана режимі',
    gps_lbl:'GPS бақылау',gps_off:'GPS өшірулі',gps_on:'GPS белсенді',
    gps_hint:'Маршрутты бастаңыз',
    rp_lbl:'Маршрут жоспарлағышы',from:'ҚАЙДАН',to:'ҚАЙДА',
    uml:'📍 Менің орным',pm:'🗺 Картадан таңда',
    ri_lbl:'Маршрут ақпараты',dist:'Қашықтық',wt:'Жаяу уақыт',
    trf_lbl:'Жол жағдайы',
    start_j:'🚶 Маршрутты бастау',stop_j:'⏹ Тоқтату',cr:'✕ Маршрутты жою',
    fl_lbl:'Отбасылық байланыс',alr_lbl:'Белсенді хабарлар',
    ct_lbl:'Бала бақылағышы',ls:'Соңғы рет',rp:'Маршрут прогресі',
    ov_lbl:'Шолу',scl_stat:'Мектептер мен колледждер',alr_stat:'Белсенді хабарлар',
    fl_p_lbl:'Отбасылық байланыс',alr_p_lbl:'Белсенді хабарлар',
    settings:'Параметрлер',app_sec:'Сыртқы көрініс',dm:'Күңгірт режим',dm_s:'Күңгірт тақырыпқа ауысу',
    lng_sec:'Тіл',lng_lbl:'Тілді таңда',map_sec:'Карта',
    sz:'Мектеп аймақтары',sz_s:'Қауіпсіздік аймақтарын белгілеу',
    tf:'Жол ескертулері',tf_s:'Кептеліс ескертулерін көрсету',
    rep:'Хабарлау',sub:'Хабар жіберу',
    spd_lbl:'Жылдамдық:',loc_lbl:'Орналасу:',fc:'📍 Картада көрсету',
    no_child:'Бала жалғанбаған',offline:'⚫ Желіде жоқ',
    en_route:'🔵 Жолда',at_school:'🟢 Мектепте',at_home:'🏠 Үйде',
    gen_code:'🔗 Байланыс коды жасау',enter_code:'Баланың кодын енгізіңіз:',
    link_btn:'Аккаунттарды байланыстыру',linked_to:'✅ Байланыстырылды',copy:'Көшіру',
    search_addr:'Мекенжай іздеу...',from_lbl:'Үй',to_lbl:'Мектеп',
    // Bus info
    bus_btn:'🚌 Автобус туралы ақпарат',bus_ttl:'🚌 Автобустар мен көлік',
    bus_live_tab:'🛰️ CityBus Live',bus_sch_tab:'🏫 Мектеп автобустары',
    bus_sch_hint:'Автобусқа жазылу үшін мектепке хабарласыңыз',
    bus_tips_ttl:'Алматы көлігі',
    bus_tips_txt:'Электрондық жол карточкасы қажет. Метро станцияларында және дүңгіршектерде сатылады. 90 минут ішінде тегін ауысу.',
    bus_safe_ttl:'Мектеп автобусындағы қауіпсіздік',
    bus_safe_txt:'Аялдамада күтіңіз. Жүріп бара жатқан автобустың артынан жүгірмеңіз. Жол картаңызды ұстаңыз.',
    bus_rec:'⭐ Маршрутыңыз үшін ұсынылады',bus_all:'Барлық маршруттар',
    pickup_lbl:'Мінісу',dropoff_lbl:'Түсу',
    // Traffic
    trf_speed:'Жылдамдық шектеулері',
    trf_speed_txt:'Мектеп аймағы <span class="spdbdg sg">20 км/сағ</span> &nbsp;·&nbsp; Тұрғын: <span class="spdbdg sa">40 км/сағ</span> &nbsp;·&nbsp; Бас жол: <span class="spdbdg sr">60 км/сағ</span>',
    trf_rush:'Шыңы сағат',trf_rush_txt:'Қазір жол тығын (7–9 немесе 16–18). Тротуарда жүріңіз. Тек жасыл шамда өтіңіз.',
    trf_clear:'Жол бос',trf_clear_txt:'Жолдар бос. Қауіпсіз жолға шығуға жақсы уақыт.',
    trf_zone:'Мектеп аймағы',trf_zone_txt:'Алда мектеп аймағы — жүргізушілер жаяу жүргіншілерге жол беруге міндетті.',
    trf_pub:'Жақын тірі көлік',
    trf_haz1:'Әл-Фараби / Достык қиылысы',trf_haz1_txt:'Жылдамдықты қиылыс. Жер астылық өтпелі жолды пайдаланыңыз.',
    trf_haz2:'Розыбақиев / Абай қиылысы',trf_haz2_txt:'Тығын қиылыс — жүргізушілер қызыл шамды елемеуі мүмкін. Толық тоқтауды күтіңіз.',
    trf_dark:'Нашар көріну',trf_dark_txt:'Сыртта қараңғы. Жарқын киіңіз. Жарық жерлерде жүріңіз.',
    trf_safe:'Қауіпсіздік ескертуі',trf_safe_txt:'Тротуарда жүріңіз. Қызыл шамда өтпеңіз. Жүргізушілермен көз контактісін жасаңыз.',
    // Messages
    need_start:'Алдымен бастапқы нүктені белгілеңіз!',need_school:'Алдымен мектепті таңдаңыз!',
    j_started:'🚶 Маршрут басталды! GPS белсенді.',j_stopped:'✅ Маршрут тоқтатылды. GPS өшті.',
    pick_msg:'Бастапқы нүктені белгілеу үшін картаға басыңыз',start_set:'📍 Бастапқы нүкте белгіленді!',loc_found:'📍 Орналасу табылды!',
    gps_acquiring:'GPS іздеуде…',gps_wait:'Күте тұрыңыз…',
    gps_denied_msg:'GPS тыйым салынды — браузер рұқсаттарын тексеріңіз',
    gps_unavail_msg:'GPS орналасуы анықталмады',gps_timeout_msg:'GPS уақыты өтті',
    gps_sim:'📍 Симуляция белсенді',gps_sim_info:'GPS қол жетімді емес — маршрут бойынша қозғалыс симуляциясы.',
    gps_not_sup:'GPS бұл браузерде қолдау көрсетілмейді',
    alr_pick:'Хабар түрін таңдаңыз',alr_ok:'🚨 Хабар жіберілді! Сақ болыңыз.',
    alr_reported:'Хабарланды',alr_tap:'· картада көру үшін басыңыз',alr_none:'Белсенді хабарлар жоқ. Бәрі жақсы!',
    alr_acc:'Авария',alr_haz:'Жол қауіпі',alr_pol:'Полиция',
    alr_sus:'Күдікті',alr_blk:'Жол бекітілген',alr_con:'Құрылыс',
    code_share:'Бұл кодты балаңызға жіберіңіз:',code_exp_lbl:'Мерзімі:',
    code_bad:'Жарамсыз немесе мерзімі өткен код',code_short:'Жарамды кодты енгізіңіз',code_copied:'Код көшірілді!',
    child_gps_wait:'Баланың GPS әлі белсенді емес',
    map_streets:'Көшелер',map_dark:'Күңгірт',map_sat:'Жер серігі',map_2gis:'2ГИС',
    w_clear:'Ашық',w_cloudy:'Бұлтты',w_foggy:'Тұман',w_mixed:'Өзгермелі',
    w_city:'Алматы',w_wind:'Жел',w_loading:'Жүктелуде...',w_err:'Ауа райы жоқ',
    open_2gis_walk:'🗺 2ГИС-та жаяу',open_2gis_bus:'🚌 2ГИС-та көлік',
    mob_search:'Маршрут іздеу немесе құру…',mob_route:'Маршрут',mob_buses:'Автобустар',mob_alerts:'Хабарлар',
    mob_route_info:'Маршрут ақпараты',mob_tracker:'Бақылау',mob_report:'Хабарлау',mob_weather:'Ауа райы',
    mob_profile:'Профиль',mob_go:'Бастау!',mob_stop:'Тоқта',app_lbl:'Қолданба',
    institutions:'Мектептер мен колледждер',college_lbl:'Колледж',school_lbl:'Мектеп',special_lbl:'Ерекше IT колледж',
    sync_live:'Онлайн',sync_local:'Жергілікті',sync_mode:'синхрондау режимі',
    sharing_location:'Орналасу жіберілуде',since_lbl:'бастап',live_tracking_active:'Бақылау белсенді',
    waiting_child:'Баланың код енгізуін күтеміз…',initializing:'Дайындалуда…',
    unlink:'Ажырату',new_code:'Жаңа код',new_code_generated:'Жаңа код жасалды',this_account:'осы аккаунттан',
    unlink_confirm:'Мына аккаунттан ажырату',unlinked:'Байланыс ажыратылды',
    nav_follow:'Белгіленген жаяу маршрутпен жүріңіз',nav_start:'Маршрут басы',
    nav_arrive:'Келу орны',nav_school_ahead:'Оқу орны алда',nav_turn_left:'Солға бұрылыңыз',
    nav_turn_right:'Оңға бұрылыңыз',nav_continue:'Жалғастырыңыз',nav_continue_straight:'Тура жүріңіз',
    nav_roundabout:'Айналма жолды пайдаланыңыз',nav_keep_right:'Жақында оң жақпен жүріңіз',nav_keep_left:'Жақында сол жақпен жүріңіз',
    nav_walk_straight:'Тура жүріңіз',nav_stay_route:'Жаяу маршрутта қалыңыз',nav_next:'Келесі',nav_in:'Кейін',
    parent_route:'Баланың маршруты',sos:'SOS',sos_sent:'SOS ата-анаға жіберілді',sos_parent:'SOS: бала көмек сұрайды',
    coords_lbl:'Координаттар',time_lbl:'Уақыт',safe_walk:'Қауіпсіз жүруді бастау',safe_walk_on:'Қауіпсіз жүру белсенді',
    route_deviation:'Бала қауіпсіз маршруттан ауытқыды',back_on_route:'Қауіпсіз маршрутқа оралды',
    arrived_school:'Бала мектепке келді',left_school:'Бала мектептен шықты',arrived_home:'Бала үйге келді',left_home:'Бала үйден шықты',
    school_zone:'Мектеп геоаймағы',home_zone:'Үй геоаймағы',movement_history:'Қозғалыс тарихы',
    safety_score:'Қауіпсіздік бағасы',score_near_school:'+ оқу орны жақын',score_route:'+ жаяу жол салынды',
    score_alerts:'+ белсенді хабар аз',score_alerts_bad:'- жақында белсенді хабарлар бар',score_distance_bad:'- жаяу қашықтық ұзақ',
    score_hazard_bad:'- қауіпті қиылыс жақын',realtime_nav:'Нақты уақыт навигаторы',live_transit:'Тірі көлік',
    sidewalk_ahead:'Алда қауіпсіз тротуар маршруты',busy_crossing:'Алда қозғалысы көп өткел',school_zone_ahead:'Алда мектеп аймағы',
    gps_online:'Онлайн',gps_weak:'GPS сигналы әлсіз',gps_offline_5:'5 минут желіде жоқ',
    add_photo:'Фото қосу',photo_added:'Фото тіркелді',qr_link:'QR байланыс',scan_qr:'QR сканерлеу',
    qr_scan_fallback:'QR сканер қолжетімсіз. Кодты қолмен енгізіңіз.',voice_hint:'Дауыстық нұсқау белсенді',
    min_lbl:'мин',km_away:'км',
  }
};

// ══════════════════════════════════════════════════════════════
//  STATE
// ══════════════════════════════════════════════════════════════
let lang = 'en';
let dark = false;
let role = 'child';
let uname = '';
let fromCoords = null;
let fromLabel = '';
let activeSchool = null;
let routingCtrl = null;
let journeyOn = false;
let gpsWid = null;
let zonesOn = true;
let trfWarn = true;
let pickingMap = false;
let familyCode = null;
let linkedChild = null;
let linkedParent = null;
let alerts = [];
let alertMarkers = [];
let alertType = null;
let myMk = null;
let myAcc = null;
let childMk = null;
let pollTimer = null;
let schoolZones = [];
let fromDebounce = null;
let simTimer = null;
let simStep = 0;
let simPath = [];
let childLinkedCode = null; // Child side: the code used to link with a parent
let parentDiscoverTimer = null; // Parent side: timer to discover linked child

let routeDistanceKm = 0;
let routeTimeMin = 0;
let lastRouteCoords = [];
let lastRouteInstructions = [];
let navPointerMk = null;
let parentRouteLayer = null;
let parentRouteData = null;
let parentRouteId = null;
let busFilter = '';
let alertPoint = null;
let pickingAlert = false;
let alertPreviewMk = null;
let alertSyncTimer = null;
let navLastPoint = null;
let childTrail = [];
let trailLayer = null;
let parentTrailLayer = null;
let geofenceLayer = null;
let parentSosLayer = null;
let lastSafetyEventId = null;
let lastDeviationAt = 0;
let deviationActive = false;
let geofenceState = {school:false, home:false};
let safeCompanion = false;
let lastVoiceText = '';
let lastVoiceAt = 0;
let alertPhotoData = null;


const UX = {
  en:{
    busSearch:'Search route number, stop, district, or school…', busAllCity:'CityBus route directory', busRecTitle:'Live transit for this route',
    busDirect:'Live route planner', busTransfer:'Live transfer options', busWalk:'walk', busTransferAt:'transfer details in 2GIS', busShow:'CityBus Live', bus2gis:'Open transit in 2GIS',
    busNoMatch:'No route number matched. Open CityBus or 2GIS for the live city planner.', busUpdated:'CityBus Live, 2GIS transit links, and safety notes updated for the selected school.',
    navTitle:'Realtime Navigator', navProgress:'Progress', navRemain:'Remaining', navEta:'ETA', navSpeed:'Child speed', navAhead:'Ahead', navCars:'Cars nearby', navAlerts:'Alert ahead',
    navReady:'Start Journey to see live navigator data.', alertPlace:'Alert location', alertPick:'Pick on map', alertCenter:'Use map center', alertGps:'Use my GPS', alertSet:'Alert location selected', alertExact:'Exact point visible to linked parents',
    dataNote:'Official live vehicles, stops, routes, and changes open through CityBus, 2GIS, and Yandex.'
  },
  ru:{
    busSearch:'Поиск номера маршрута, остановки, района или школы…', busAllCity:'Каталог CityBus', busRecTitle:'Живой транспорт для маршрута',
    busDirect:'Живой планировщик', busTransfer:'Варианты пересадки', busWalk:'пешком', busTransferAt:'детали пересадки в 2ГИС', busShow:'CityBus Live', bus2gis:'Открыть транспорт в 2ГИС',
    busNoMatch:'Маршрут не найден. Откройте CityBus или 2ГИС для живого планировщика.', busUpdated:'CityBus Live, ссылки 2ГИС и безопасность обновлены под выбранную школу.',
    navTitle:'Навигатор онлайн', navProgress:'Прогресс', navRemain:'Осталось', navEta:'ETA', navSpeed:'Скорость ребёнка', navAhead:'Впереди', navCars:'Машины рядом', navAlerts:'Сигнал впереди',
    navReady:'Начните маршрут, чтобы увидеть данные навигатора.', alertPlace:'Место сигнала', alertPick:'Выбрать на карте', alertCenter:'Центр карты', alertGps:'Мой GPS', alertSet:'Место сигнала выбрано', alertExact:'Точная точка видна связанным родителям',
    dataNote:'Живой транспорт, остановки, маршруты и официальные изменения открываются через CityBus, 2ГИС и Yandex.'
  },
  kk:{
    busSearch:'Маршрут нөмірін, аялдаманы, ауданды немесе мектепті іздеу…', busAllCity:'CityBus каталогы', busRecTitle:'Осы маршрутқа тірі көлік',
    busDirect:'Тірі жоспарлаушы', busTransfer:'Ауысу нұсқалары', busWalk:'жаяу', busTransferAt:'ауысу мәліметі 2ГИС-та', busShow:'CityBus Live', bus2gis:'2ГИС-та көлікпен ашу',
    busNoMatch:'Маршрут нөмірі табылмады. Тірі жоспарлау үшін CityBus немесе 2ГИС ашыңыз.', busUpdated:'CityBus Live, 2ГИС сілтемелері және қауіпсіздік ақпараты таңдалған мектепке жаңартылды.',
    navTitle:'Нақты уақыт навигаторы', navProgress:'Прогресс', navRemain:'Қалды', navEta:'ETA', navSpeed:'Баланың жылдамдығы', navAhead:'Алда', navCars:'Жақын көліктер', navAlerts:'Алда ескерту',
    navReady:'Навигатор деректерін көру үшін маршрутты бастаңыз.', alertPlace:'Хабар орны', alertPick:'Картадан таңдау', alertCenter:'Карта ортасы', alertGps:'Менің GPS', alertSet:'Хабар орны таңдалды', alertExact:'Нақты нүкте байланысқан ата-анаға көрінеді',
    dataNote:'Тірі көлік, аялдамалар, маршруттар және ресми өзгерістер CityBus, 2ГИС және Yandex арқылы ашылады.'
  }
};
function ux(k){ return (UX[lang]&&UX[lang][k]) || UX.en[k] || k; }

// ─── REALTIME SYNC (Supabase) ───────────────────────────────────
// Optional cross-device sync. Configure Project URL + anon key in Settings → Sync.
// Table required: public.sync_store(path text primary key, data jsonb, updated_at timestamptz)
// Same-browser sync still works via localStorage + storage event.
let SYNC_URL = '';
let SUPABASE_KEY = '';
let sbClient = null;
try {
  SYNC_URL = localStorage.getItem('sr_supabase_url') || '';
  SUPABASE_KEY = localStorage.getItem('sr_supabase_key') || '';
} catch(e) {}

function initSupabaseSync(){
  if(!SYNC_URL || !SUPABASE_KEY) return false;
  if(!window.supabase || !window.supabase.createClient) return false;
  try{
    sbClient = window.supabase.createClient(SYNC_URL, SUPABASE_KEY);
    return true;
  }catch(e){
    console.error('Supabase init error', e);
    sbClient = null;
    return false;
  }
}
initSupabaseSync();

function buildTreeFromRows(basePath, rows){
  const root = {};
  for(const row of rows || []){
    if(!row.path || !row.path.startsWith(basePath + '/')) continue;
    const rel = row.path.slice(basePath.length + 1);
    if(!rel) continue;
    const parts = rel.split('/');
    let cur = root;
    for(let i=0;i<parts.length;i++){
      const key = parts[i];
      if(i === parts.length - 1) cur[key] = row.data;
      else cur = cur[key] || (cur[key] = {});
    }
  }
  return Object.keys(root).length ? root : null;
}

async function syncPut(path, data){
  if(!sbClient && !initSupabaseSync()) return false;
  try{
    if(data === null){
      const { error } = await sbClient.from('sync_store').delete().eq('path', path);
      return !error;
    }
    const { error } = await sbClient
      .from('sync_store')
      .upsert({ path, data, updated_at: new Date().toISOString() }, { onConflict: 'path' });
    if(error) console.error('Supabase syncPut error:', error);
    return !error;
  }catch(e){
    console.error('Supabase syncPut exception:', e);
    return false;
  }
}

async function syncGet(path){
  if(!sbClient && !initSupabaseSync()) return null;
  try{
    const exact = await sbClient.from('sync_store').select('data').eq('path', path).maybeSingle();
    if(exact.error) console.error('Supabase syncGet exact error:', exact.error);
    if(exact.data) return exact.data.data;

    const pref = await sbClient.from('sync_store').select('path,data').like('path', path + '/%');
    if(pref.error){
      console.error('Supabase syncGet prefix error:', pref.error);
      return null;
    }
    return buildTreeFromRows(path, pref.data);
  }catch(e){
    console.error('Supabase syncGet exception:', e);
    return null;
  }
}
// Write GPS data to localStorage + remote (if linked)
function writeGpsData(d){
  try{ localStorage.setItem('sr_gps', JSON.stringify(d)); }catch(e){}
  if(childLinkedCode) syncPut(`shares/${childLinkedCode}/gps`, d);
}
// Read GPS: prefer remote when a code is known, else localStorage
async function readGpsData(code){
  if(SYNC_URL && code){
    const remote = await syncGet(`shares/${code}/gps`);
    if(remote && remote.lat) return remote;
  }
  try{
    const r = localStorage.getItem('sr_gps');
    return r ? JSON.parse(r) : null;
  }catch(e){ return null; }
}

const CHILD_ROUTE_KEY = 'sr_child_route';
function writeRouteData(d){
  try{ localStorage.setItem(CHILD_ROUTE_KEY, JSON.stringify(d)); }catch(e){}
  if(childLinkedCode) syncPut(`shares/${childLinkedCode}/route`, d);
}
function clearRouteData(){
  try{ localStorage.removeItem(CHILD_ROUTE_KEY); }catch(e){}
  if(childLinkedCode) syncPut(`shares/${childLinkedCode}/route`, null);
}
async function readRouteData(code){
  if(SYNC_URL && code){
    const remote = await syncGet(`shares/${code}/route`);
    if(remote && remote.coords && remote.coords.length) return remote;
  }
  try{
    const r = localStorage.getItem(CHILD_ROUTE_KEY);
    return r ? JSON.parse(r) : null;
  }catch(e){ return null; }
}

const SAFETY_EVENT_KEY = 'sr_safety_event';
function writeSafetyEvent(e){
  try{ localStorage.setItem(SAFETY_EVENT_KEY, JSON.stringify(e)); }catch(err){}
  if(childLinkedCode) syncPut(`shares/${childLinkedCode}/safety`, e);
}
async function readSafetyEvent(code){
  if(SYNC_URL && code){
    const remote = await syncGet(`shares/${code}/safety`);
    if(remote && remote.id) return remote;
  }
  try{
    const r = localStorage.getItem(SAFETY_EVENT_KEY);
    return r ? JSON.parse(r) : null;
  }catch(e){ return null; }
}

// ─── ACCOUNT SYSTEM (persistent local accounts) ─────────────────
const ACCT_KEY = 'sr_accounts_v1';
let currentAccount = null;

function loadAccts(){ try{return JSON.parse(localStorage.getItem(ACCT_KEY)||'[]')}catch(e){return []} }
function saveAccts(a){ try{localStorage.setItem(ACCT_KEY, JSON.stringify(a))}catch(e){} }
function findAcct(name, r){ return loadAccts().find(a => a.name===name && a.role===r); }
function findAcctById(id){ return loadAccts().find(a => a.id===id); }
function upsertAcct(acc){
  const a = loadAccts();
  const i = a.findIndex(x => x.id===acc.id);
  if(i>=0) a[i]=acc; else a.push(acc);
  saveAccts(a);
}
function deleteAcctById(id){ saveAccts(loadAccts().filter(a => a.id !== id)); }
function genUserId(){ return 'u_' + Math.random().toString(36).slice(2,10) + Date.now().toString(36); }
function genInviteCode(){
  const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  return Array.from({length:6},()=>chars[Math.floor(Math.random()*chars.length)]).join('');
}

const t = () => TR[lang] || TR.en;

// ══════════════════════════════════════════════════════════════
//  SCHOOLS & SAFE STOPS
// ══════════════════════════════════════════════════════════════
const SCHOOLS = [
  {id:1,name:{en:'School No.165',ru:'Школа №165',kk:'№165 мектеп'},lat:43.2389,lng:76.8897,clr:'#6366f1'},
  {id:2,name:{en:'School No.91',ru:'Школа №91',kk:'№91 мектеп'},lat:43.2520,lng:76.9130,clr:'#8b5cf6'},
  {id:3,name:{en:'Gymnasium No.7',ru:'Гимназия №7',kk:'№7 гимназия'},lat:43.2310,lng:76.9050,clr:'#ec4899'},
  {id:4,name:{en:'School No.59',ru:'Школа №59',kk:'№59 мектеп'},lat:43.2450,lng:76.8780,clr:'#f59e0b'},
  {id:5,name:{en:'School No.44',ru:'Школа №44',kk:'№44 мектеп'},lat:43.2600,lng:76.9270,clr:'#10b981'},
  {id:6,name:{en:'NIS Almaty',ru:'НИШ Алматы',kk:'НЗМ Алматы'},lat:43.2195,lng:76.8980,clr:'#3b82f6'},
  {id:7,name:{en:'School No.119',ru:'Школа №119',kk:'№119 мектеп'},lat:43.2680,lng:76.8650,clr:'#ef4444'},
  {id:8,name:{en:'School No.132',ru:'Школа №132',kk:'№132 мектеп'},lat:43.2750,lng:76.9400,clr:'#14b8a6'},
  {id:9,name:{en:'School No.15',ru:'Школа №15',kk:'№15 мектеп'},lat:43.2576,lng:76.9428,clr:'#0ea5e9'},
  {id:10,name:{en:'School No.22',ru:'Школа №22',kk:'№22 мектеп'},lat:43.2609,lng:76.9535,clr:'#84cc16'},
  {id:11,name:{en:'School No.33',ru:'Школа №33',kk:'№33 мектеп'},lat:43.2475,lng:76.9497,clr:'#f97316'},
  {id:12,name:{en:'School No.56',ru:'Школа №56',kk:'№56 мектеп'},lat:43.2322,lng:76.9540,clr:'#06b6d4'},
  {id:13,name:{en:'School No.73',ru:'Школа №73',kk:'№73 мектеп'},lat:43.2240,lng:76.9280,clr:'#a855f7'},
  {id:14,name:{en:'School No.81',ru:'Школа №81',kk:'№81 мектеп'},lat:43.2153,lng:76.8718,clr:'#22c55e'},
  {id:15,name:{en:'School No.95',ru:'Школа №95',kk:'№95 мектеп'},lat:43.2358,lng:76.8525,clr:'#eab308'},
  {id:16,name:{en:'School No.101',ru:'Школа №101',kk:'№101 мектеп'},lat:43.2502,lng:76.8382,clr:'#0f766e'},
  {id:17,name:{en:'School No.110',ru:'Школа №110',kk:'№110 мектеп'},lat:43.2755,lng:76.8535,clr:'#be123c'},
  {id:18,name:{en:'School No.123',ru:'Школа №123',kk:'№123 мектеп'},lat:43.2920,lng:76.9000,clr:'#7c3aed'},
  {id:19,name:{en:'School No.128',ru:'Школа №128',kk:'№128 мектеп'},lat:43.3005,lng:76.9385,clr:'#0891b2'},
  {id:20,name:{en:'School No.134',ru:'Школа №134',kk:'№134 мектеп'},lat:43.2896,lng:76.9820,clr:'#65a30d'},
  {id:21,name:{en:'School No.145',ru:'Школа №145',kk:'№145 мектеп'},lat:43.2628,lng:76.9914,clr:'#ea580c'},
  {id:22,name:{en:'School No.146',ru:'Школа №146',kk:'№146 мектеп'},lat:43.2355,lng:76.9905,clr:'#2563eb'},
  {id:23,name:{en:'School No.149',ru:'Школа №149',kk:'№149 мектеп'},lat:43.2055,lng:76.9565,clr:'#db2777'},
  {id:24,name:{en:'School No.153',ru:'Школа №153',kk:'№153 мектеп'},lat:43.1906,lng:76.9080,clr:'#059669'},
  {id:25,name:{en:'School No.159',ru:'Школа №159',kk:'№159 мектеп'},lat:43.1982,lng:76.8442,clr:'#d97706'},
  {id:26,name:{en:'RPHMS Almaty',ru:'РФМШ Алматы',kk:'РФММ Алматы'},lat:43.2178,lng:76.9437,clr:'#1d4ed8'},
  {id:27,name:{en:'Haileybury Almaty',ru:'Haileybury Almaty',kk:'Haileybury Almaty'},lat:43.2272,lng:76.9134,clr:'#9333ea'},
  {id:28,name:{en:'KTL Almaty',ru:'КТЛ Алматы',kk:'ҚТЛ Алматы'},lat:43.2120,lng:76.9340,clr:'#16a34a'},
  {id:29,name:{en:'School No.2',ru:'Школа №2',kk:'№2 мектеп'},lat:43.2737898,lng:76.9630803,clr:'#0ea5e9'},
  {id:30,name:{en:'School No.16',ru:'Школа №16',kk:'№16 мектеп'},lat:43.2592846,lng:76.9211690,clr:'#22c55e'},
  {id:31,name:{en:'School No.48',ru:'Школа №48',kk:'№48 мектеп'},lat:43.2082139,lng:76.9715759,clr:'#f43f5e'},
  {id:32,name:{en:'School No.55',ru:'Школа №55',kk:'№55 мектеп'},lat:43.2496433,lng:76.9031005,clr:'#14b8a6'},
  {id:33,name:{en:'School-Gymnasium No.68',ru:'Школа-гимназия №68',kk:'№68 мектеп-гимназия'},lat:43.1974758,lng:76.8842688,clr:'#84cc16'},
  {id:34,name:{en:'Physics-Math Lyceum No.90',ru:'Физико-математический лицей №90',kk:'№90 физика-математика лицейі'},lat:43.2673643,lng:76.9372267,clr:'#7c3aed'},
  {id:35,name:{en:'Gymnasium No.120',ru:'Гимназия №120',kk:'№120 гимназия'},lat:43.2436300,lng:76.9385802,clr:'#2563eb'},
  {id:36,kind:'college',special:true,name:{en:'Almaty Polytechnic College',ru:'Алматинский политехнический колледж',kk:'Алматы политехникалық колледжі'},note:{en:'Featured IT college · Tastak-1, 1V',ru:'Особый IT-колледж · Тастак-1, 1В',kk:'Ерекше IT колледж · Тастақ-1, 1В'},lat:43.249425,lng:76.862418,clr:'#f97316'},
  {id:37,kind:'college',name:{en:'Almaty Transport & Communications College',ru:'Алматинский колледж транспорта и коммуникаций',kk:'Алматы көлік және коммуникациялар колледжі'},lat:43.2464072,lng:76.9288048,clr:'#0891b2'},
  {id:38,kind:'college',name:{en:'Energy & Electronic Technologies College',ru:'Колледж энергетики и электронных технологий',kk:'Энергетика және электрондық технологиялар колледжі'},lat:43.2115599,lng:76.8675089,clr:'#dc2626'},
  {id:39,kind:'college',name:{en:'Almaty State Business College',ru:'Алматинский государственный бизнес колледж',kk:'Алматы мемлекеттік бизнес колледжі'},lat:43.2457271,lng:76.9312205,clr:'#9333ea'},
  {id:40,kind:'college',name:{en:'Almaty College of Fashion and Design',ru:'Алматинский колледж моды и дизайна',kk:'Алматы сән және дизайн колледжі'},lat:43.2678525,lng:76.9204280,clr:'#db2777'},
  {id:41,kind:'college',name:{en:'Construction and Folk Crafts College',ru:'Колледж строительства и народных промыслов',kk:'Құрылыс және халық кәсіпшілігі колледжі'},lat:43.2248179,lng:76.9004505,clr:'#65a30d'},
  {id:42,kind:'college',name:{en:'Almaty Medical College',ru:'Алматинский медицинский колледж',kk:'Алматы медициналық колледжі'},lat:43.2171234,lng:76.9684358,clr:'#ef4444'},
  {id:43,kind:'college',name:{en:'Almaty College of New Technologies',ru:'Алматинский колледж новых технологий',kk:'Алматы жаңа технологиялар колледжі'},lat:43.2499958,lng:76.8767052,clr:'#0f766e'},
  {id:44,kind:'college',name:{en:'Almaty College of Printing',ru:'Алматинский полиграфический колледж',kk:'Алматы полиграфиялық колледжі'},lat:43.2418421,lng:76.8919153,clr:'#1d4ed8'},
];
function sName(s){ return s.name[lang]||s.name.en; }
function sNote(s){ return s.note ? (s.note[lang]||s.note.en) : ''; }
function placeKindLabel(s){ return s.kind==='college' ? t().college_lbl : t().school_lbl; }
function placeDescription(s){
  const T=t();
  const note=sNote(s);
  const base=s.special ? T.special_lbl : placeKindLabel(s);
  return `<b>${escHtml(sName(s))}</b><br>${escHtml(base)}${note?' · '+escHtml(note):''}<br>${T.school_zone}: 300m`;
}
const SAFE_STOPS = [
  {id:101,name:{en:'Police Post',   ru:'Пост полиции',     kk:'Полиция бекеті'}, lat:43.2410,lng:76.8950,type:'police'},
  {id:102,name:{en:'Medical Center',ru:'Медцентр',          kk:'Медициналық орталық'}, lat:43.2350,lng:76.9100,type:'medical'},
];

// ══════════════════════════════════════════════════════════════
//  MAP INIT
// ══════════════════════════════════════════════════════════════
const TILES = {
  voyager:{url:'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',lbl:'🗺️'},
  dark:   {url:'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',lbl:'🌙'},
  sat:    {url:'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',lbl:'🛰️'},
  twoGIS: {url:'https://tile2.maps.2gis.com/tiles?x={x}&y={y}&z={z}&v=1&lang=ru_RU',lbl:'🏙️',noSubdomains:true},
};
const tileKeys = ['voyager','dark','sat','twoGIS'];
let tileIdx = 0;

const map = L.map('map',{zoomControl:false,attributionControl:false}).setView([43.2389,76.8897],13);
L.control.scale({position:'bottomright',maxWidth:120}).addTo(map);
let tileLayer = L.tileLayer(TILES.voyager.url,{maxZoom:19}).addTo(map);

// ── MARKER FACTORIES ──────────────────────────────────────────
function mkSchool(s,active=false){
  const isCollege=s.kind==='college', isSpecial=!!s.special;
  const c = s.clr, sz = active?(isSpecial?[50,64]:[42,54]):(isSpecial?[42,54]:[34,44]), an = [sz[0]/2,sz[1]];
  const icon = isSpecial?'💻':(isCollege?'🎓':'🏫');
  const ring = active||isSpecial?`<circle cx="${sz[0]/2}" cy="${sz[1]*0.35}" r="${sz[0]*0.45}" fill="${c}" opacity="${isSpecial?.24:.18}"/>`:''
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${sz[0]}" height="${sz[1]}" viewBox="0 0 ${sz[0]} ${sz[1]}">
    <defs><filter id="ds${s.id}${active?'a':''}"><feDropShadow dx="0" dy="2" stdDeviation="${active?3:2}" flood-color="${c}" flood-opacity="${active?.5:.35}"/></filter></defs>
    ${ring}
    <path d="M${sz[0]/2} 2C${sz[0]*.24} 2 2 ${sz[0]*.24} 2 ${sz[0]/2}c0 ${sz[0]*.32} ${sz[0]/2-2} ${sz[1]-sz[0]/2-2} ${sz[0]/2-2} ${sz[1]-sz[0]/2-2}S${sz[0]-2} ${sz[0]/2+sz[0]*.32} ${sz[0]-2} ${sz[0]/2}C${sz[0]-2} ${sz[0]*.24} ${sz[0]*.76} 2 ${sz[0]/2} 2z" fill="${c}" filter="url(#ds${s.id}${active?'a':''})"/>
    <circle cx="${sz[0]/2}" cy="${sz[0]/2}" r="${sz[0]*.29}" fill="white" opacity="0.96"/>
    <text x="${sz[0]/2}" y="${sz[0]/2+4}" text-anchor="middle" font-size="${isSpecial?13:(active?12:10)}" font-family="sans-serif">${icon}</text>
    ${isSpecial?`<circle cx="${sz[0]-8}" cy="9" r="5" fill="#facc15" stroke="white" stroke-width="1.5"/><text x="${sz[0]-8}" y="12" text-anchor="middle" font-size="7" font-family="sans-serif">★</text>`:''}
    ${active?`<circle cx="${sz[0]/2}" cy="${sz[0]/2}" r="${sz[0]*.4}" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="4,3" opacity=".5"/>`:''}</svg>`;
  return L.divIcon({html:svg,className:'',iconSize:sz,iconAnchor:an,popupAnchor:[0,-an[1]-2]});
}

function mkStop(s){
  const icos={police:'👮',medical:'🏥',bus:'🚌'};
  const clrs={police:'#3b82f6',medical:'#ef4444',bus:'#f59e0b'};
  const c=clrs[s.type]||'#64748b',ico=icos[s.type]||'📍';
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">
    <circle cx="14" cy="14" r="13" fill="${c}" opacity="0.15"/>
    <circle cx="14" cy="14" r="10" fill="${c}" stroke="white" stroke-width="1.5"/>
    <text x="14" y="18" text-anchor="middle" font-size="10" font-family="sans-serif">${ico}</text></svg>`;
  return L.divIcon({html:svg,className:'',iconSize:[28,28],iconAnchor:[14,14]});
}

function mkMyLoc(){
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22">
    <circle cx="11" cy="11" r="9" fill="#2563EB" opacity="0.18"/>
    <circle cx="11" cy="11" r="6.5" fill="#2563EB" stroke="white" stroke-width="2.5"/>
    <circle cx="11" cy="11" r="2.5" fill="white"/></svg>`;
  return L.divIcon({html:svg,className:'',iconSize:[22,22],iconAnchor:[11,11]});
}

function mkChild(){
  const svg=`<div style="animation:childPulse 2s ease infinite"><svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 38 38">
    <circle cx="19" cy="19" r="17" fill="#16A34A" opacity="0.2"/>
    <circle cx="19" cy="19" r="12" fill="#16A34A" stroke="white" stroke-width="2.5"/>
    <text x="19" y="23" text-anchor="middle" font-size="13" font-family="sans-serif">🧒</text></svg></div>`;
  return L.divIcon({html:svg,className:'',iconSize:[38,38],iconAnchor:[19,19]});
}

function mkAlert(type){
  const ics={accident:'🚗',hazard:'⚠️',police:'👮',suspicious:'👀',blocked:'🚫',construction:'🚧'};
  const ico=ics[type]||'⚠️';
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30">
    <circle cx="15" cy="15" r="13" fill="#DC2626" opacity="0.18"/>
    <circle cx="15" cy="15" r="10" fill="#DC2626" stroke="white" stroke-width="1.5"/>
    <text x="15" y="19" text-anchor="middle" font-size="10" font-family="sans-serif">${ico}</text></svg>`;
  return L.divIcon({html:svg,className:'',iconSize:[30,30],iconAnchor:[15,15]});
}

function mkSos(){
  return L.divIcon({
    className:'sos-marker-icon',
    iconSize:[46,46],
    iconAnchor:[23,43],
    html:`<div class="sos-marker">🚨</div>`
  });
}

let schoolMks={}, stopMks={};

function initMarkers(){
  SCHOOLS.forEach(s=>{
    const m=L.marker([s.lat,s.lng],{icon:mkSchool(s)}).addTo(map).on('click',()=>selSchool(s.id));
    m.bindTooltip(placeDescription(s),{className:'tt school-tt',direction:'top'});
    schoolMks[s.id]=m;
  });
  SAFE_STOPS.forEach(s=>{
    const m=L.marker([s.lat,s.lng],{icon:mkStop(s)}).addTo(map);
    m.bindTooltip(sName(s),{className:'tt'});
    stopMks[s.id]=m;
  });
  if(zonesOn) drawZones();
}

function drawZones(){
  schoolZones.forEach(c=>map.removeLayer(c));
  schoolZones=[];
  if(!zonesOn)return;
  SCHOOLS.forEach(s=>{
    const c=L.circle([s.lat,s.lng],{radius:200,color:s.clr,fillColor:s.clr,fillOpacity:.06,weight:1.5,dashArray:'6,4',opacity:.4}).addTo(map);
    schoolZones.push(c);
  });
}

// ══════════════════════════════════════════════════════════════
//  LOGIN
// ══════════════════════════════════════════════════════════════
function selRole(r){
  role=r;
  document.getElementById('r-child').classList.toggle('sel',r==='child');
  document.getElementById('r-parent').classList.toggle('sel',r==='parent');
  const T=t();
  document.getElementById('lt-pl').textContent=r==='child'?T.pl:T.pl_p;
  document.getElementById('ln-pass').maxLength=r==='child'?4:20;
  renderSavedAccounts();
}

function renderSavedAccounts(){
  const wrap = document.getElementById('ln-saved');
  const list = document.getElementById('ln-saved-list');
  if(!wrap || !list) return;
  const accts = loadAccts().sort((a,b)=>(b.lastLogin||0)-(a.lastLogin||0));
  if(accts.length === 0){ wrap.style.display='none'; return; }
  wrap.style.display='';
  list.innerHTML = accts.map(a=>{
    const linked = a.linkedName ? ` · <b>↔ ${a.linkedName}</b>` : '';
    const av = a.role==='child'?'🧒':'👨‍👩‍👧';
    const rl = a.role==='child'?'Child':'Parent';
    return `<div class="ln-acct" onclick="selectSavedAcct('${a.id}')">
      <div class="ln-acct-av">${av}</div>
      <div class="ln-acct-info">
        <div class="ln-acct-nm">${a.name}</div>
        <div class="ln-acct-rl">${rl}${linked}</div>
      </div>
      <span class="ln-acct-del" onclick="event.stopPropagation();deleteSavedAcct('${a.id}')" title="Delete account">×</span>
    </div>`;
  }).join('');
}

function selectSavedAcct(id){
  const acc = findAcctById(id);
  if(!acc) return;
  role = acc.role;
  document.getElementById('r-child').classList.toggle('sel', role==='child');
  document.getElementById('r-parent').classList.toggle('sel', role==='parent');
  const T=t();
  document.getElementById('lt-pl').textContent = role==='child'?T.pl:T.pl_p;
  document.getElementById('ln-pass').maxLength = role==='child'?4:20;
  document.getElementById('ln-name').value = acc.name;
  document.getElementById('ln-pass').value = '';
  document.getElementById('ln-pass').focus();
}

function deleteSavedAcct(id){
  const acc = findAcctById(id);
  if(!acc) return;
  if(!confirm(`Delete account "${acc.name}" from this device? This cannot be undone.`)) return;
  // Also break link from the linked counterpart's account
  if(acc.linkedTo){
    const o = findAcctById(acc.linkedTo);
    if(o){
      o.linkedTo=null; o.linkedName=null; o.linkedSince=null;
      if(o.role==='child') o.linkedCode=null;
      upsertAcct(o);
    }
  }
  deleteAcctById(id);
  renderSavedAccounts();
  toast('Account deleted');
}

function clearAllAccts(){
  if(!confirm('Delete ALL saved accounts on this device?')) return;
  try{ localStorage.removeItem(ACCT_KEY); }catch(e){}
  renderSavedAccounts();
  toast('All accounts cleared');
}

function doLogin(){
  const nm=document.getElementById('ln-name').value.trim();
  const pw=document.getElementById('ln-pass').value.trim();
  if(!nm){toast('Enter your name');return;}
  if(!pw){toast('Enter PIN/password');return;}
  if(role==='child' && pw.length<4){toast('PIN must be 4 digits');return;}

  let acc = findAcct(nm, role);
  if(acc){
    if(acc.pin !== pw){toast('Wrong PIN/password for this account');return;}
  } else {
    // Auto-create new account
    acc = {
      id: genUserId(),
      name: nm,
      role,
      pin: pw,
      inviteCode: role==='parent' ? genInviteCode() : null,
      linkedTo: null, linkedName: null, linkedCode: null, linkedSince: null,
      createdAt: Date.now(), lastLogin: Date.now()
    };
    upsertAcct(acc);
    toast('✨ Account created — ' + nm);
  }
  acc.lastLogin = Date.now();
  upsertAcct(acc);
  currentAccount = acc;
  uname = nm;

  // Restore persistent link state
  linkedParent = null; linkedChild = null; childLinkedCode = null;
  if(acc.linkedTo){
    if(role==='child'){
      linkedParent = acc.linkedName;
      childLinkedCode = acc.linkedCode;
    } else {
      linkedChild = acc.linkedName;
    }
  }
  if(role==='parent' && acc.inviteCode){
    familyCode = {code: acc.inviteCode, exp: Number.MAX_SAFE_INTEGER};
  }

  document.getElementById('s-login').classList.add('hide');
  setTimeout(boot,420);
}

function boot(){
  document.getElementById('s-login').style.display='none';
  document.getElementById('s-app').classList.add('on');
  map.invalidateSize();
  // Mobile: init 2GIS-style UI after layout settles
  if(window.innerWidth<=700){
    setTimeout(()=>{map.invalidateSize();mobInit();},120);
    setTimeout(()=>map.invalidateSize(),600);
  }

  const T=t();
  document.getElementById('u-av').textContent=role==='child'?'🧒':'👨‍👩‍👧';
  document.getElementById('u-nm').textContent=uname;
  document.getElementById('u-rl').textContent=role==='child'?T.ch_mode:T.pa_mode;
  document.getElementById('ch-cnt').style.display=role==='child'?'':'none';
  document.getElementById('pa-cnt').style.display=role==='parent'?'':'none';

  initMarkers();
  const scCnt=document.getElementById('school-count'); if(scCnt)scCnt.textContent=SCHOOLS.length;
  renderSchools();
  renderLink();
  loadLocalAlerts();
  renderAlerts();
  fetchSharedAlerts();
  fetchWeather();
  applyTrans();

  // Parent: ensure invite code is registered on remote for cross-device discovery
  if(role==='parent' && currentAccount?.inviteCode && SYNC_URL){
    syncPut(`shares/${currentAccount.inviteCode}/meta`,
      {parent: uname, parentId: currentAccount.id, ts: Date.now()});
  }

  if(alertSyncTimer)clearInterval(alertSyncTimer);
  alertSyncTimer=setInterval(fetchSharedAlerts,10000);
  if(role==='parent') startPoll();
  setTimeout(()=>toast('👋 '+(role==='child'?'Stay safe, ':'Watching over ')+uname+'!'),600);
}

function signOut(){
  if(journeyOn)stopJourney();
  if(gpsWid){navigator.geolocation.clearWatch(gpsWid);gpsWid=null}
  if(pollTimer){clearInterval(pollTimer);pollTimer=null}
  if(alertSyncTimer){clearInterval(alertSyncTimer);alertSyncTimer=null}
  if(typeof closeMobPanel==='function') closeMobPanel();
  if(role==='child') clearRouteData();
  if(role==='parent') clearParentRouteLine();
  // Keep accounts + link in storage; just clear session state
  currentAccount=null; uname='';
  linkedParent=null; linkedChild=null; familyCode=null; childLinkedCode=null;
  try{localStorage.removeItem('sr_gps')}catch(e){}
  try{localStorage.removeItem(SAFETY_EVENT_KEY)}catch(e){}
  clearRoute();
  [myMk,myAcc,childMk].forEach(m=>{if(m)map.removeLayer(m)});
  myMk=myAcc=childMk=null;
  schoolMks={};stopMks={};schoolZones.forEach(c=>map.removeLayer(c));schoolZones=[];
  document.getElementById('s-app').classList.remove('on');
  document.getElementById('s-login').classList.remove('hide');
  document.getElementById('s-login').style.display='';
  document.getElementById('ln-name').value='';
  document.getElementById('ln-pass').value='';
  renderSavedAccounts();
}

// ══════════════════════════════════════════════════════════════
//  SCHOOLS LIST
// ══════════════════════════════════════════════════════════════
function renderSchools(){
  const el=document.getElementById('school-list');
  if(!el)return;
  el.innerHTML=SCHOOLS.map(s=>{
    const note=sNote(s);
    return `
    <div class="schi${activeSchool===s.id?' act':''}${s.special?' special':''}" id="si-${s.id}" onclick="selSchool(${s.id})">
      <div class="sdot" style="background:${s.clr}"></div>
      <div style="min-width:0">
        <div class="snm">${sName(s)}</div>
        <div class="sdst" id="sd-${s.id}">${placeKindLabel(s)}${s.special?' · '+t().special_lbl:''}${note?' · '+note:''}${fromCoords?' · '+dist2(fromCoords,s):''}</div>
      </div>
      <span style="margin-left:auto;color:var(--muted);font-size:14px">›</span>
    </div>`;
  }).join('');
}

function dist2(a,b){
  const R=6371,dLat=(b.lat-a.lat)*Math.PI/180,dLng=(b.lng-a.lng)*Math.PI/180;
  const x=Math.sin(dLat/2)**2+Math.cos(a.lat*Math.PI/180)*Math.cos(b.lat*Math.PI/180)*Math.sin(dLng/2)**2;
  const d=R*2*Math.atan2(Math.sqrt(x),Math.sqrt(1-x));
  return d<1?Math.round(d*1000)+'m':d.toFixed(1)+'km';
}


function pObj(p){ return Array.isArray(p)?{lat:p[0],lng:p[1]}:p; }
function havKm(a,b){
  a=pObj(a); b=pObj(b);
  const R=6371,dLat=(b.lat-a.lat)*Math.PI/180,dLng=(b.lng-a.lng)*Math.PI/180;
  const x=Math.sin(dLat/2)**2+Math.cos(a.lat*Math.PI/180)*Math.cos(b.lat*Math.PI/180)*Math.sin(dLng/2)**2;
  return R*2*Math.atan2(Math.sqrt(x),Math.sqrt(1-x));
}
function fmtKm(km){return km<1?Math.round(km*1000)+'m':km.toFixed(1)+'km'}
function escHtml(v){
  return String(v ?? '').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}
function roundPt(p){ p=pObj(p); return {lat:+p.lat.toFixed(6),lng:+p.lng.toFixed(6)}; }
function compactRouteCoords(coords,max=140){
  const pts=(coords||[]).map(pObj).filter(p=>Number.isFinite(p.lat)&&Number.isFinite(p.lng));
  if(pts.length<=max) return pts.map(roundPt);
  const out=[]; const step=Math.ceil(pts.length/max);
  for(let i=0;i<pts.length;i+=step) out.push(roundPt(pts[i]));
  const last=roundPt(pts[pts.length-1]);
  const prev=out[out.length-1];
  if(!prev||prev.lat!==last.lat||prev.lng!==last.lng) out.push(last);
  return out;
}
function bearingDeg(a,b){
  a=pObj(a); b=pObj(b);
  const lat1=a.lat*Math.PI/180,lat2=b.lat*Math.PI/180,dLng=(b.lng-a.lng)*Math.PI/180;
  const y=Math.sin(dLng)*Math.cos(lat2);
  const x=Math.cos(lat1)*Math.sin(lat2)-Math.sin(lat1)*Math.cos(lat2)*Math.cos(dLng);
  return (Math.atan2(y,x)*180/Math.PI+360)%360;
}
function angleDelta(a,b){ return ((b-a+540)%360)-180; }
function routeDistanceBetweenIndices(a,b){
  if(!lastRouteCoords.length)return 0;
  const start=Math.max(0,Math.min(a,b,lastRouteCoords.length-1));
  const end=Math.min(lastRouteCoords.length-1,Math.max(a,b));
  let d=0; for(let i=start+1;i<=end;i++) d+=havKm(lastRouteCoords[i-1],lastRouteCoords[i]);
  return d;
}
function nearestRouteState(point){
  if(!lastRouteCoords.length)return null;
  point=pObj(point);
  const refLat=point.lat*Math.PI/180;
  const kx=111.320*Math.cos(refLat), ky=110.574;
  const toXY=p=>({x:p.lng*kx,y:p.lat*ky});
  const toLL=p=>({lat:p.y/ky,lng:p.x/kx});
  const q=toXY(point);
  let total=0,best=null;
  for(let i=1;i<lastRouteCoords.length;i++){
    const a=pObj(lastRouteCoords[i-1]),b=pObj(lastRouteCoords[i]);
    const ax=toXY(a),bx=toXY(b);
    const vx=bx.x-ax.x,vy=bx.y-ax.y;
    const len2=vx*vx+vy*vy;
    const t=len2?Math.max(0,Math.min(1,((q.x-ax.x)*vx+(q.y-ax.y)*vy)/len2)):0;
    const snap={x:ax.x+vx*t,y:ax.y+vy*t};
    const dist=Math.hypot(q.x-snap.x,q.y-snap.y);
    const seg=havKm(a,b);
    if(!best||dist<best.dist){
      best={dist,segIndex:i-1,nextIndex:i,t,snap:toLL(snap),doneKm:total+seg*t,bearing:bearingDeg(a,b)};
    }
    total+=seg;
  }
  if(!best){
    best={dist:0,segIndex:0,nextIndex:0,t:0,snap:pObj(lastRouteCoords[0]),doneKm:0,bearing:0};
  }
  best.totalKm=total;
  best.remainKm=Math.max(0,total-best.doneKm);
  best.progress=total?Math.max(0,Math.min(100,Math.round(best.doneKm/total*100))):0;
  return best;
}
function routeProgressOnLine(lat,lng){
  const state=nearestRouteState({lat,lng});
  return state?state.progress:null;
}
function formatRouteInstruction(inst,school){
  if(!inst)return null;
  const T=t();
  const raw=String(inst.type||inst.modifier||inst.direction||'').toLowerCase();
  const road=inst.road ? ' · ' + inst.road : '';
  if(raw.includes('destination')) return T.nav_arrive + ' ' + sName(school);
  if(raw.includes('left')) return T.nav_turn_left + road;
  if(raw.includes('right')) return T.nav_turn_right + road;
  if(raw.includes('straight')||raw.includes('continue')) return T.nav_continue_straight + road;
  if(raw.includes('roundabout')) return T.nav_roundabout + road;
  return T.nav_continue + road;
}
function nextWalkStep(state,school){
  const T=t();
  if(!state)return {icon:'&uarr;',text:T.nav_follow,meta:T.nav_start};
  if(state.remainKm<0.08)return {icon:'OK',text:T.nav_school_ahead,meta:T.nav_arrive+' '+sName(school)};
  const inst=(lastRouteInstructions||[]).find(i=>typeof i.index==='number'&&i.index>state.segIndex+1&&routeDistanceBetweenIndices(state.segIndex,i.index)>0.02);
  if(inst){
    const txt=formatRouteInstruction(inst,school);
    const dist=routeDistanceBetweenIndices(state.segIndex,inst.index);
    const raw=String(inst.type||inst.modifier||inst.direction||'').toLowerCase();
    const icon=raw.includes('left')?'&larr;':raw.includes('right')?'&rarr;':'&uarr;';
    return {icon,text:txt,meta:T.nav_in+' '+fmtKm(dist)};
  }
  const look=Math.min(lastRouteCoords.length-1,state.segIndex+8);
  const next=lastRouteCoords[look]||lastRouteCoords[state.nextIndex]||school;
  const future=bearingDeg(state.snap,next);
  const delta=angleDelta(state.bearing,future);
  if(delta>35)return {icon:'&rarr;',text:T.nav_keep_right,meta:T.nav_stay_route};
  if(delta<-35)return {icon:'&larr;',text:T.nav_keep_left,meta:T.nav_stay_route};
  return {icon:'&uarr;',text:T.nav_walk_straight,meta:T.nav_next+' '+fmtKm(Math.min(.25,state.remainKm))};
}
function navPointerIcon(deg){
  return L.divIcon({
    className:'nav-pointer-icon',
    iconSize:[42,42],
    iconAnchor:[21,21],
    html:`<div class="nav-pointer-shell"><div class="nav-pointer-arrow" style="transform:rotate(${Math.round(deg)}deg)"></div></div>`
  });
}
function clearNavPointer(){
  if(navPointerMk){map.removeLayer(navPointerMk);navPointerMk=null;}
}
function updateNavPointer(lat,lng){
  if(role!=='child'||!lastRouteCoords.length){clearNavPointer();return null;}
  const state=nearestRouteState({lat,lng});
  if(!state)return null;
  const pos=state.snap||{lat,lng};
  const icon=navPointerIcon(state.bearing||0);
  if(navPointerMk){navPointerMk.setLatLng([pos.lat,pos.lng]);navPointerMk.setIcon(icon);}
  else navPointerMk=L.marker([pos.lat,pos.lng],{icon,zIndexOffset:2600,interactive:false}).addTo(map);
  if(journeyOn&&typeof isMob==='function'&&isMob()) map.panTo([pos.lat,pos.lng],{animate:true,duration:.55});
  return state;
}
function routeSharePayload(school){
  if(!school||!fromCoords)return null;
  const coords=lastRouteCoords.length?lastRouteCoords:[fromCoords,school];
  return {
    id:`${currentAccount?.id||uname||'child'}_${school.id}_${Date.now()}`,
    childName:uname,
    schoolId:school.id,
    schoolName:sName(school),
    from:{...roundPt(fromCoords),label:fromLabel||t().from_lbl},
    to:{lat:+school.lat.toFixed(6),lng:+school.lng.toFixed(6),label:sName(school)},
    coords:compactRouteCoords(coords),
    distanceKm:+routeDistanceKm.toFixed(3),
    timeMin:routeTimeMin,
    ts:Date.now()
  };
}
function publishChildRoute(school){
  if(role!=='child')return;
  const payload=routeSharePayload(school);
  if(payload) writeRouteData(payload);
}
function routeSummaryHtml(route){
  if(!route||!route.coords||route.coords.length<2)return '';
  const T=t();
  const from=route.from?.label||T.from_lbl;
  const to=route.to?.label||route.schoolName||T.to_lbl;
  const dist=route.distanceKm?fmtKm(route.distanceKm):T.mob_route;
  const mins=route.timeMin?`${route.timeMin} ${T.min_lbl}`:'';
  return `<div class="parent-route-summary"><strong>${T.parent_route}</strong><span>${escHtml(from)} -> ${escHtml(to)}</span><em>${dist}${mins?' / '+mins:''}</em></div>`;
}
function ensureParentRouteSummaryBox(){
  let box=document.getElementById('parent-route-summary');
  if(box)return box;
  const loc=document.getElementById('ct-loc');
  const anchor=loc?.parentElement;
  if(!anchor)return null;
  box=document.createElement('div');
  box.id='parent-route-summary';
  anchor.insertAdjacentElement('afterend',box);
  return box;
}
function clearParentRouteLine(){
  if(parentRouteLayer){map.removeLayer(parentRouteLayer);parentRouteLayer=null;}
  parentRouteData=null; parentRouteId=null;
  const box=document.getElementById('parent-route-summary');
  if(box) box.innerHTML='';
  document.getElementById('t-from-lbl')?.replaceChildren(document.createTextNode(t().from_lbl));
  document.getElementById('t-to-lbl')?.replaceChildren(document.createTextNode(t().to_lbl));
}
function renderSharedChildRoute(route){
  const box=ensureParentRouteSummaryBox();
  if(!route||!route.coords||route.coords.length<2){
    clearParentRouteLine();
    return;
  }
  parentRouteData=route;
  if(box) box.innerHTML=routeSummaryHtml(route);
  document.getElementById('t-from-lbl')?.replaceChildren(document.createTextNode(route.from?.label||t().from_lbl));
  document.getElementById('t-to-lbl')?.replaceChildren(document.createTextNode(route.to?.label||route.schoolName||t().to_lbl));
  if(parentRouteId===route.id&&parentRouteLayer)return;
  if(parentRouteLayer)map.removeLayer(parentRouteLayer);
  const pts=route.coords.map(p=>[+p.lat,+p.lng]).filter(p=>Number.isFinite(p[0])&&Number.isFinite(p[1]));
  if(pts.length<2)return;
  parentRouteLayer=L.layerGroup([
    L.polyline(pts,{color:'#f59e0b',weight:11,opacity:.18,interactive:false}),
    L.polyline(pts,{color:'#f59e0b',weight:5,opacity:.95,dashArray:'10,8',lineCap:'round',lineJoin:'round',interactive:false}),
    L.circleMarker(pts[0],{radius:5,color:'#2563eb',fillColor:'#2563eb',fillOpacity:1,weight:2,interactive:false}),
    L.circleMarker(pts[pts.length-1],{radius:6,color:'#16a34a',fillColor:'#16a34a',fillOpacity:1,weight:2,interactive:false})
  ]).addTo(map);
  parentRouteId=route.id;
  const bounds=L.latLngBounds(pts);
  if(bounds.isValid()) map.fitBounds(bounds,{padding:[42,42],maxZoom:16});
}
function make2GisRouteUrl(mode,a,b){
  a=pObj(a); b=pObj(b);
  const m=mode==='bus'?'masstransit':'pedestrian';
  return `https://2gis.kz/almaty/routes/${m}/${a.lng.toFixed(6)},${a.lat.toFixed(6)}/${b.lng.toFixed(6)},${b.lat.toFixed(6)}`;
}
function pathLengthKm(path){
  let d=0; for(let i=1;i<path.length;i++)d+=havKm(pObj(path[i-1]),pObj(path[i])); return d;
}
function makeYandexTransitUrl(a,b){
  a=pObj(a); b=pObj(b);
  return `https://yandex.kz/maps/162/almaty/?rtext=${a.lat.toFixed(6)}%2C${a.lng.toFixed(6)}~${b.lat.toFixed(6)}%2C${b.lng.toFixed(6)}&rtt=mt`;
}
function liveTransitLinks(a,b){
  return {
    citybus: LIVE_BUS_SOURCES.citybus,
    twoGis: make2GisRouteUrl('bus',a,b),
    yandex: makeYandexTransitUrl(a,b)
  };
}
function renderBusRecommendations(){
  const el=document.getElementById('bus-rec-panel');
  if(!el)return;
  if(!fromCoords||!activeSchool){el.innerHTML='';return;}
  const school=SCHOOLS.find(s=>s.id===activeSchool); if(!school)return;
  const links=liveTransitLinks(fromCoords,school);
  el.innerHTML=`<div class="bus-rec-title">${ux('busRecTitle')}</div>
    <div class="bus-rec-card">
      <div><strong>🛰️ ${ux('busDirect')}</strong><span>${ux('dataNote')}</span></div>
      <div class="bus-rec-actions">
        <button onclick="openLiveBusHub()">${ux('busShow')}</button>
        <a target="_blank" rel="noopener" href="${links.twoGis}">2GIS</a>
      </div>
    </div>`;
}
function renderRouteUpdateSummary(){
  const el=document.getElementById('route-update-panel'); if(!el)return;
  if(!activeSchool||!fromCoords){el.innerHTML='';return;}
  el.innerHTML=`<div class="route-update">✅ ${ux('busUpdated')}<br><span>${ux('dataNote')}</span></div>`;
}
function updateNavigator(lat,lng,spd,acc){
  const el=document.getElementById('nav-panel'); if(!el)return;
  const school=activeSchool?SCHOOLS.find(s=>s.id===activeSchool):null;
  if(!school||!fromCoords){el.innerHTML=`<div class="nav-empty">${ux('navReady')}</div>`;return;}
  const here={lat,lng};
  const state=updateNavPointer(lat,lng);
  const progress=state?state.progress:routeProgressOnLine(lat,lng); const prog=progress==null?routeProg(lat,lng):progress;
  const remain=state?state.remainKm:havKm(here,school);
  const step=nextWalkStep(state,school);
  const speedNum=parseFloat(spd)||4.5;
  const etaMin=Math.max(1,Math.round((remain/Math.max(3.5,speedNum))*60));
  const hour=new Date().getHours(); const rush=(hour>=7&&hour<=9)||(hour>=16&&hour<=18);
  const carText=rush?'30–45 km/h · busy crossings':'35–55 km/h · normal flow';
  const liveAlerts=alerts.filter(a=>a.exp>Date.now()).map(a=>({...a,dist:havKm(here,a)})).filter(a=>a.dist<0.7).sort((a,b)=>a.dist-b.dist);
  const ahead=remain<0.25?`${sName(school)} · ${t().school_zone_ahead}`:(rush?t().busy_crossing:t().sidewalk_ahead);
  el.innerHTML=`<div class="nav-grid"><div><b>${prog}%</b><span>${ux('navProgress')}</span></div><div><b>${fmtKm(remain)}</b><span>${ux('navRemain')}</span></div><div><b>${etaMin} ${t().min_lbl}</b><span>${ux('navEta')}</span></div></div>
  <div class="nav-next"><div class="nav-turn">${step.icon}</div><div><b>${escHtml(step.text)}</b><span>${escHtml(step.meta)}</span></div></div>
  <div class="nav-row"><span>🚶 ${ux('navSpeed')}</span><b>${spd?spd+' km/h':'~4.5 km/h'}</b></div>
  <div class="nav-row"><span>🚗 ${ux('navCars')}</span><b>${carText}</b></div>
  <div class="nav-row"><span>➡️ ${ux('navAhead')}</span><b>${ahead}</b></div>
  ${liveAlerts.length?`<div class="nav-alert">⚠️ ${ux('navAlerts')}: ${liveAlerts[0].type} · ${fmtKm(liveAlerts[0].dist)}</div>`:''}`;
  navLastPoint=here;
  if(journeyOn) speakSafe(step.text + '. ' + step.meta);
  if(typeof mobRefreshPanel==='function'&&window.innerWidth<=700) setTimeout(mobRefreshPanel,0);
}

function playNotifySound(){
  try{
    const Ctx=window.AudioContext||window.webkitAudioContext;
    if(!Ctx)return;
    const ctx=new Ctx();
    [0,180,360].forEach(delay=>{
      const osc=ctx.createOscillator();
      const gain=ctx.createGain();
      osc.type='sine'; osc.frequency.value=delay===180?880:660;
      gain.gain.setValueAtTime(.0001,ctx.currentTime+delay/1000);
      gain.gain.exponentialRampToValueAtTime(.22,ctx.currentTime+delay/1000+.03);
      gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+delay/1000+.18);
      osc.connect(gain).connect(ctx.destination);
      osc.start(ctx.currentTime+delay/1000);
      osc.stop(ctx.currentTime+delay/1000+.22);
    });
  }catch(e){}
}

function speakSafe(text){
  if(!safeCompanion||!('speechSynthesis' in window)||!text)return;
  const now=Date.now();
  if(text===lastVoiceText&&now-lastVoiceAt<25000)return;
  lastVoiceText=text; lastVoiceAt=now;
  try{
    const u=new SpeechSynthesisUtterance(text);
    u.lang=lang==='ru'?'ru-RU':lang==='kk'?'kk-KZ':'en-US';
    u.rate=.95; u.volume=.9;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }catch(e){}
}

function pushTrail(lat,lng,ts=Date.now()){
  childTrail.push({lat:+lat,lng:+lng,ts});
  const cutoff=Date.now()-15*60*1000;
  childTrail=childTrail.filter(p=>p.ts>=cutoff).slice(-180);
  drawChildTrail();
}
function drawChildTrail(){
  if(trailLayer){map.removeLayer(trailLayer);trailLayer=null;}
  if(childTrail.length<2)return;
  trailLayer=L.polyline(childTrail.map(p=>[p.lat,p.lng]),{color:'#16a34a',weight:4,opacity:.65,lineCap:'round'}).addTo(map);
}
function drawParentTrail(trail){
  if(parentTrailLayer){map.removeLayer(parentTrailLayer);parentTrailLayer=null;}
  if(!trail||trail.length<2)return;
  parentTrailLayer=L.polyline(trail.map(p=>[p.lat,p.lng]),{color:'#ef4444',weight:4,opacity:.7,lineCap:'round'}).addTo(map);
}

function drawActiveGeofences(){
  if(geofenceLayer){map.removeLayer(geofenceLayer);geofenceLayer=null;}
  if(!fromCoords&&!activeSchool)return;
  const items=[];
  const school=activeSchool?SCHOOLS.find(s=>s.id===activeSchool):null;
  if(fromCoords)items.push(L.circle([fromCoords.lat,fromCoords.lng],{radius:150,color:'#2563eb',fillColor:'#2563eb',fillOpacity:.05,weight:2,dashArray:'8,6'}).bindTooltip(t().home_zone,{className:'tt'}));
  if(school)items.push(L.circle([school.lat,school.lng],{radius:300,color:'#16a34a',fillColor:'#16a34a',fillOpacity:.06,weight:2,dashArray:'8,6'}).bindTooltip(t().school_zone,{className:'tt'}));
  if(items.length)geofenceLayer=L.layerGroup(items).addTo(map);
}

function safetyEvent(type,lat,lng,extra={}){
  const T=t();
  const msg={
    sos:T.sos_parent,
    deviation:T.route_deviation,
    back_on_route:T.back_on_route,
    arrived_school:T.arrived_school,
    left_school:T.left_school,
    arrived_home:T.arrived_home,
    left_home:T.left_home
  }[type]||type;
  const e={id:Date.now()+'_'+type,type,message:msg,lat,lng,name:uname,ts:Date.now(),time:new Date().toLocaleTimeString(),...extra};
  writeSafetyEvent(e);
  return e;
}

function processSafetyPosition(lat,lng,accuracy){
  pushTrail(lat,lng);
  let deviationM=0;
  if(lastRouteCoords.length){
    const st=nearestRouteState({lat,lng});
    deviationM=st?Math.round(st.dist*1000):0;
    if(deviationM>=85&&Date.now()-lastDeviationAt>45000){
      lastDeviationAt=Date.now();
      deviationActive=true;
      safetyEvent('deviation',lat,lng,{deviationM});
      toast('⚠️ '+t().route_deviation);
      speakSafe(t().route_deviation);
    }else if(deviationM<45&&deviationActive&&Date.now()-lastDeviationAt>15000){
      deviationActive=false;
      safetyEvent('back_on_route',lat,lng,{deviationM});
      toast('✅ '+t().back_on_route);
      lastDeviationAt=0;
    }
  }
  const school=activeSchool?SCHOOLS.find(s=>s.id===activeSchool):null;
  if(school){
    const inSchool=havKm({lat,lng},school)<=.3;
    if(inSchool!==geofenceState.school){
      geofenceState.school=inSchool;
      safetyEvent(inSchool?'arrived_school':'left_school',lat,lng,{schoolId:school.id});
      toast((inSchool?'✅ ':'ℹ️ ')+(inSchool?t().arrived_school:t().left_school));
    }
  }
  if(fromCoords){
    const inHome=havKm({lat,lng},fromCoords)<=.15;
    if(inHome!==geofenceState.home){
      geofenceState.home=inHome;
      safetyEvent(inHome?'arrived_home':'left_home',lat,lng);
    }
  }
  return {deviationM,trail:childTrail.slice(-160),geo:{...geofenceState}};
}

function gpsPayload(lat,lng,accuracy,speed,journeyFlag=journeyOn){
  const safety=processSafetyPosition(lat,lng,accuracy);
  return {lat,lng,accuracy,speed,name:uname,ts:Date.now(),journeyOn:journeyFlag,prog:routeProg(lat,lng),schoolId:activeSchool,routeDistanceKm,deviationM:safety.deviationM,trail:safety.trail,geo:safety.geo};
}

function renderSafetyScore(){
  const el=document.getElementById('safety-score-panel');
  if(!el||!activeSchool||!fromCoords){if(el)el.innerHTML='';return;}
  const school=SCHOOLS.find(s=>s.id===activeSchool);
  const nearAlerts=alerts.filter(a=>a.exp>Date.now()).filter(a=>{
    if(!lastRouteCoords.length)return havKm(a,school)<.8;
    return lastRouteCoords.some(p=>havKm(a,p)<.25);
  }).length;
  let score=88;
  const rows=[t().score_route,t().score_near_school];
  if(nearAlerts){score-=Math.min(24,nearAlerts*8);rows.push(t().score_alerts_bad);}
  else rows.push(t().score_alerts);
  if(routeDistanceKm>3.5){score-=8;rows.push(t().score_distance_bad);}
  const hazardNear=school&&havKm(school,{lat:43.236,lng:76.945})<1.2;
  if(hazardNear){score-=6;rows.push(t().score_hazard_bad);}
  score=Math.max(55,Math.min(98,score));
  el.innerHTML=`<div class="safety-score"><div><strong>${t().safety_score}: ${score}/100</strong><span>${sName(school)}</span></div><div class="score-ring">${score}</div></div><div class="score-list">${rows.map(r=>`<div>${r}</div>`).join('')}</div>`;
}

function getCurrentPoint(cb){
  if(myMk){const p=myMk.getLatLng();cb(p.lat,p.lng);return;}
  if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition(p=>cb(p.coords.latitude,p.coords.longitude),()=>{const c=map.getCenter();cb(c.lat,c.lng)},{enableHighAccuracy:true,timeout:7000});
  }else{const c=map.getCenter();cb(c.lat,c.lng);}
}

function triggerSOS(){
  getCurrentPoint((lat,lng)=>{
    const e=safetyEvent('sos',lat,lng,{coords:`${lat.toFixed(5)}, ${lng.toFixed(5)}`});
    drawSafetyEvent(e,true);
    playNotifySound();
    toast('🚨 '+t().sos_sent);
    speakSafe(t().sos_sent);
  });
}

function drawSafetyEvent(e,local=false){
  if(!e||!e.lat)return;
  if(!parentSosLayer)parentSosLayer=L.layerGroup().addTo(map);
  const marker=L.marker([e.lat,e.lng],{icon:mkSos(),zIndexOffset:3200}).bindPopup(`<b>${escHtml(e.message)}</b><br>${t().coords_lbl}: ${e.lat.toFixed(5)}, ${e.lng.toFixed(5)}<br>${t().time_lbl}: ${e.time||new Date(e.ts).toLocaleTimeString()}`);
  parentSosLayer.addLayer(marker);
  if(e.type==='sos'||!local) marker.openPopup();
}

function handleParentSafetyEvent(e){
  if(!e||!e.id||e.id===lastSafetyEventId)return;
  lastSafetyEventId=e.id;
  drawSafetyEvent(e);
  playNotifySound();
  toast((e.type==='sos'?'🚨 ':'⚠️ ')+e.message);
  renderParentSafetyStatus(e);
}

function renderParentSafetyStatus(e){
  const el=document.getElementById('parent-safety-status');
  if(!el)return;
  if(!e){el.innerHTML='';return;}
  const cls=e.type==='sos'?'danger':e.type==='deviation'?'warn':'ok';
  el.innerHTML=`<div class="parent-safety ${cls}"><strong>${escHtml(e.message)}</strong><span>${t().coords_lbl}: ${(+e.lat).toFixed(5)}, ${(+e.lng).toFixed(5)} · ${e.time||''}</span></div>`;
}

function startSafeCompanion(){
  safeCompanion=true;
  if(!activeSchool){toast(t().need_school);return;}
  if(!journeyOn)startJourney();
  drawActiveGeofences();
  renderSafetyScore();
  speakSafe(t().safe_walk_on+'. '+t().voice_hint);
  applyTrans();
}

// ══════════════════════════════════════════════════════════════
//  ROUTE
// ══════════════════════════════════════════════════════════════
function selSchool(id){
  if(!fromCoords){toast(t().need_start);return}
  activeSchool=id;
  SCHOOLS.forEach(s=>schoolMks[s.id]?.setIcon(mkSchool(s,s.id===id)));
  renderSchools();
  buildRoute(SCHOOLS.find(s=>s.id===id));
}

function buildRoute(school){
  clearRoute(false,false);
  routingCtrl=L.Routing.control({
    router:new L.Routing.OSRMv1({
      serviceUrl:'https://router.project-osrm.org/route/v1',
      profile:'foot'
    }),
    waypoints:[L.latLng(fromCoords.lat,fromCoords.lng),L.latLng(school.lat,school.lng)],
    routeWhileDragging:false,showAlternatives:false,fitSelectedRoutes:true,
    lineOptions:{styles:[
      {color:'#1d4ed8',weight:5,opacity:.92},
      {color:'#93c5fd',weight:3,opacity:.5,dashArray:'8,6'}
    ]},
    createMarker:()=>null,
  }).addTo(map);

  routingCtrl.on('routesfound',e=>{
    const T=t();
    const r=e.routes[0];
    const dk=r.summary.totalDistance/1000;
    // Child walking pace ~4 km/h — add 25% for backpack, crossings, waiting
    const tm=Math.round(dk/3.5*60);
    document.getElementById('ri-dist').textContent=dk<1?Math.round(dk*1000)+'m':dk.toFixed(2)+'km';
    document.getElementById('ri-time').textContent=tm+' '+T.min_lbl;
    // 2GIS route buttons
    const fLng=fromCoords.lng.toFixed(6),fLat=fromCoords.lat.toFixed(6);
    const tLng=school.lng.toFixed(6),tLat=school.lat.toFixed(6);
    const walkUrl=make2GisRouteUrl('walk', fromCoords, school);
    const busUrl =make2GisRouteUrl('bus', fromCoords, school);
    document.getElementById('ri-2gis').innerHTML=
      `<a href="${walkUrl}" target="_blank" rel="noopener" style="flex:1;text-align:center;padding:7px 4px;border-radius:8px;font-size:11px;font-weight:700;background:var(--surface-2);border:1px solid var(--border);color:var(--text-2);text-decoration:none;transition:all .18s" onmouseover="this.style.borderColor='var(--blue)'" onmouseout="this.style.borderColor='var(--border)'">${T.open_2gis_walk}</a>`+
      `<a href="${busUrl}"  target="_blank" rel="noopener" style="flex:1;text-align:center;padding:7px 4px;border-radius:8px;font-size:11px;font-weight:700;background:var(--surface-2);border:1px solid var(--border);color:var(--text-2);text-decoration:none;transition:all .18s" onmouseover="this.style.borderColor='var(--green)'" onmouseout="this.style.borderColor='var(--border)'">${T.open_2gis_bus}</a>`;
    const routeCoords=(r.coordinates||[]).map(c=>({lat:c.lat,lng:c.lng}));
    routeDistanceKm=dk; routeTimeMin=tm; lastRouteCoords=routeCoords.length?routeCoords:[{lat:fromCoords.lat,lng:fromCoords.lng},{lat:school.lat,lng:school.lng}];
    lastRouteInstructions=r.instructions||[];
    document.getElementById('ri-panel').style.display='';
    if(trfWarn)buildTraffic(dk,school);
    renderBusRecommendations();
    renderRouteUpdateSummary();
    renderSafetyScore();
    drawActiveGeofences();
    publishChildRoute(school);
    updateNavigator(fromCoords.lat, fromCoords.lng, null, null);
    updJBtn();
  });
  routingCtrl.on('routingerror',()=>toast('⚠️ '+t().gps_unavail_msg));
}

function clearRoute(resetSchool=true, shareClear=true){
  if(routingCtrl){map.removeControl(routingCtrl);routingCtrl=null}
  clearNavPointer();
  lastRouteCoords=[]; lastRouteInstructions=[]; routeDistanceKm=0; routeTimeMin=0;
  if(shareClear&&role==='child') clearRouteData();
  document.getElementById('ri-panel').style.display='none';
  const sc=document.getElementById('safety-score-panel'); if(sc)sc.innerHTML='';
  if(geofenceLayer){map.removeLayer(geofenceLayer);geofenceLayer=null;}
  geofenceState={school:false,home:false};
  if(resetSchool){
    activeSchool=null;
    SCHOOLS.forEach(s=>schoolMks[s.id]?.setIcon(mkSchool(s)));
    renderSchools();
  }
  if(journeyOn)stopJourney();
}

// ══════════════════════════════════════════════════════════════
//  TRAFFIC & SAFETY INFO
// ══════════════════════════════════════════════════════════════
function buildTraffic(distKm, school){
  const T = t();
  const hour = new Date().getHours();
  const rush = (hour>=7&&hour<=9)||(hour>=16&&hour<=18);
  const items = [];

  items.push({cls:'tp',ico:'🚦',ttl:T.trf_speed,txt:T.trf_speed_txt});

  items.push(rush
    ?{cls:'tw',ico:'🚗',ttl:T.trf_rush,txt:T.trf_rush_txt}
    :{cls:'ts',ico:'✅',ttl:T.trf_clear,txt:T.trf_clear_txt});

  items.push({cls:'tw',ico:'🏫',ttl:`${sName(school)} — ${T.trf_zone}`,txt:T.trf_zone_txt});

  const links=fromCoords?liveTransitLinks(fromCoords,school):null;
  items.push({cls:'tp',ico:'🛰️',ttl:T.trf_pub,
    txt:`<a href="#" onclick="openLiveBusHub();return false;" style="color:var(--blue);font-weight:700">CityBus Live</a>${links?` · <a href="${links.twoGis}" target="_blank" rel="noopener" style="color:var(--green);font-weight:700">${ux('bus2gis')}</a>`:''}`});

  items.push({cls:'te',ico:'⚠️',ttl:T.trf_haz1,txt:T.trf_haz1_txt});
  items.push({cls:'te',ico:'⚠️',ttl:T.trf_haz2,txt:T.trf_haz2_txt});

  const isDark = hour<7||hour>19;
  if(isDark) items.push({cls:'tw',ico:'🌙',ttl:T.trf_dark,txt:T.trf_dark_txt});

  items.push({cls:'ts',ico:'⛑️',ttl:T.trf_safe,txt:T.trf_safe_txt});

  document.getElementById('trf-panel').innerHTML = items.map(i=>`
    <div class="trow ${i.cls}">
      <div class="tico">${i.ico}</div>
      <div class="ttxt"><strong>${i.ttl}</strong>${i.txt}</div>
    </div>`).join('');
}

// ══════════════════════════════════════════════════════════════
//  GPS TRACKER — real watchPosition + simulation fallback
// ══════════════════════════════════════════════════════════════
function toggleGPS(){
  if(gpsWid||simTimer){stopGPS();return}
  startGPS();
}

function startGPS(){
  const T = t();
  if(!navigator.geolocation){
    toast(T.gps_not_sup);
    startSimulation();
    return;
  }
  const box = document.getElementById('gps-box');
  box.className = 'gpsbox';
  document.getElementById('gps-st').textContent = T.gps_acquiring;
  document.getElementById('gps-co').textContent  = T.gps_wait;
  document.getElementById('gps-tog').textContent = '⏹';

  gpsWid = navigator.geolocation.watchPosition(
    pos => {
      const {latitude:lat, longitude:lng, accuracy, speed} = pos.coords;
      const spd = speed != null ? (speed * 3.6).toFixed(1) : null;
      setMyMarker(lat, lng, accuracy);
      const T2 = t();
      document.getElementById('gps-st').textContent = T2.gps_on + ' ±' + Math.round(accuracy) + 'm';
      document.getElementById('gps-co').textContent = `${lat.toFixed(5)}, ${lng.toFixed(5)}${spd ? ' · ' + spd + ' km/h' : ''}`;
      const d = gpsPayload(lat,lng,accuracy,spd,journeyOn);
      writeGpsData(d);
      updateNavigator(lat,lng,spd,accuracy);
    },
    err => {
      const T2 = t();
      const msgs = {1:T2.gps_denied_msg, 2:T2.gps_unavail_msg, 3:T2.gps_timeout_msg};
      toast(msgs[err.code] || 'GPS error');
      if(gpsWid){navigator.geolocation.clearWatch(gpsWid); gpsWid = null;}
      // Auto-start simulation if route is ready
      if(fromCoords && activeSchool){ startSimulation(); }
      else {
        const box2 = document.getElementById('gps-box');
        box2.className = 'gpsbox off';
        document.getElementById('gps-st').textContent = T2.gps_off;
        document.getElementById('gps-co').textContent  = T2.gps_hint;
        document.getElementById('gps-tog').textContent = '📡';
      }
    },
    {enableHighAccuracy:true, timeout:12000, maximumAge:5000}
  );
}

function startSimulation(){
  if(!fromCoords || !activeSchool){ toast(t().need_school); return; }
  const T = t();
  const school = SCHOOLS.find(s => s.id === activeSchool);
  if(!school) return;

  // Build path from the calculated route when available; fallback to a straight demo path.
  simPath = [];
  const basePath = lastRouteCoords.length ? lastRouteCoords : Array.from({length:41},(_,i)=>({
    lat: fromCoords.lat + (school.lat - fromCoords.lat) * (i/40),
    lng: fromCoords.lng + (school.lng - fromCoords.lng) * (i/40),
  }));
  const stepEvery=Math.max(1,Math.floor(basePath.length/45));
  for(let i=0;i<basePath.length;i+=stepEvery){
    simPath.push({lat:basePath[i].lat+(Math.random()-.5)*0.00012,lng:basePath[i].lng+(Math.random()-.5)*0.00012});
  }
  if(simPath[simPath.length-1]!==basePath[basePath.length-1]) simPath.push(basePath[basePath.length-1]);
  simStep = 0;

  const box = document.getElementById('gps-box');
  box.className = 'gpsbox';
  document.getElementById('gps-st').textContent = T.gps_sim;
  document.getElementById('gps-co').textContent  = T.gps_sim_info;
  document.getElementById('gps-tog').textContent = '⏹';

  simTimer = setInterval(() => {
    if(simStep >= simPath.length){
      clearInterval(simTimer); simTimer = null;
      return;
    }
    const pos = simPath[simStep++];
    setMyMarker(pos.lat, pos.lng, 12);
    const T2 = t();
    document.getElementById('gps-st').textContent = T2.gps_sim;
    document.getElementById('gps-co').textContent = `${pos.lat.toFixed(5)}, ${pos.lng.toFixed(5)} · ~5 km/h`;
    const d = gpsPayload(pos.lat,pos.lng,12,'5.0',true);
    writeGpsData(d);
    updateNavigator(pos.lat,pos.lng,'5.0',12);
  }, 2500);
}

function stopSimulation(){
  if(simTimer){ clearInterval(simTimer); simTimer = null; }
  simStep = 0; simPath = [];
}

function stopGPS(){
  if(gpsWid){navigator.geolocation.clearWatch(gpsWid); gpsWid = null;}
  stopSimulation();
  const T = t();
  const box = document.getElementById('gps-box');
  box.className = 'gpsbox off';
  document.getElementById('gps-st').textContent = T.gps_off;
  document.getElementById('gps-co').textContent  = T.gps_hint;
  document.getElementById('gps-tog').textContent = '📡';
  try{localStorage.removeItem('sr_gps')}catch(e){}
}

function setMyMarker(lat, lng, acc){
  if(!myMk) myMk = L.marker([lat,lng],{icon:mkMyLoc(), zIndexOffset:900}).addTo(map);
  else myMk.setLatLng([lat,lng]);
  if(!myAcc) myAcc = L.circle([lat,lng],{radius:acc, color:'#2563eb', fillColor:'#2563eb', fillOpacity:.07, weight:1}).addTo(map);
  else myAcc.setLatLng([lat,lng]).setRadius(acc);
}

function routeProg(lat, lng){
  if(!activeSchool || !fromCoords) return 0;
  const lineProg=routeProgressOnLine(lat,lng);
  if(lineProg!==null) return lineProg;
  const s = SCHOOLS.find(x => x.id === activeSchool);
  if(!s) return 0;
  const tot = Math.hypot(s.lat - fromCoords.lat, s.lng - fromCoords.lng);
  const rem = Math.hypot(s.lat - lat, s.lng - lng);
  return Math.min(100, Math.max(0, Math.round((1 - rem / tot) * 100)));
}

// ══════════════════════════════════════════════════════════════
//  JOURNEY
// ══════════════════════════════════════════════════════════════
function toggleJourney(){journeyOn?stopJourney():startJourney()}

function startJourney(){
  if(!activeSchool){toast(t().need_school);return}
  journeyOn=true;
  startGPS();
  updJBtn();
  toast(t().j_started);
}

function stopJourney(){
  journeyOn=false;
  safeCompanion=false;
  stopGPS();
  updJBtn();
  applyTrans();
  toast(t().j_stopped);
}

function updJBtn(){
  const b=document.getElementById('j-btn');
  if(!b)return;
  const T=t();
  b.textContent=journeyOn?T.stop_j:T.start_j;
  b.className='jbtn'+(journeyOn?' stop':'');
}

// ══════════════════════════════════════════════════════════════
//  PARENT POLLING (reads localStorage)
// ══════════════════════════════════════════════════════════════
function startPoll(){
  if(pollTimer)clearInterval(pollTimer);
  pollPoll();
  pollTimer=setInterval(pollPoll,2000);
}

async function pollPoll(){
  // Discover linked child via remote (if SYNC_URL configured + parent code exists)
  if(SYNC_URL && familyCode?.code && !linkedChild){
    const child = await syncGet(`shares/${familyCode.code}/child`);
    if(child && child.name){
      linkedChild = child.name;
      renderLink();
      if(typeof mobRefreshPanel==='function') mobRefreshPanel();
    }
  }

  const oldRouteId = parentRouteId;
  const routeData = await readRouteData(familyCode?.code);
  renderSharedChildRoute(routeData);
  if((routeData?.id||null)!==oldRouteId&&typeof mobRefreshPanel==='function'&&typeof isMob==='function'&&isMob()&&mobActivePanel==='track') setTimeout(mobRefreshPanel,0);
  const safetyEventData = await readSafetyEvent(familyCode?.code);
  handleParentSafetyEvent(safetyEventData);
  const d = await readGpsData(familyCode?.code);

  const T=t();
  const nmEl=document.getElementById('ct-nm');
  const chip=document.getElementById('ct-chip');
  const prog=document.getElementById('ct-prog');
  const lu=document.getElementById('ct-lu');
  const spd=document.getElementById('ct-spd');
  const loc=document.getElementById('ct-loc');

  if(!d||!d.lat){
    nmEl.textContent=linkedChild||T.no_child;
    chip.className='ctchip cs-home';chip.textContent=T.offline;
    prog.style.width='0%';lu.textContent='—';spd.textContent='—';loc.textContent='—';
    if(childMk){map.removeLayer(childMk);childMk=null}
    renderParentSafetyStatus(safetyEventData);
    return;
  }

  const age=(Date.now()-d.ts)/1000;
  if(age>300){chip.className='ctchip cs-home';chip.textContent='🔴 '+T.gps_offline_5;return}
  if(age>30){chip.className='ctchip cs-home';chip.textContent=T.offline;return}

  nmEl.textContent=d.name||linkedChild||'Child';
  const weak=(d.accuracy||0)>70;
  chip.className='ctchip '+(weak?'cs-route':'cs-school');
  chip.textContent=weak?'🟡 '+T.gps_weak:'🟢 '+T.gps_online;
  prog.style.width=(d.prog||0)+'%';
  lu.textContent=Math.round(age)+'s ago';
  spd.textContent=d.speed?d.speed+' km/h':'0 km/h';
  loc.textContent=d.lat.toFixed(4)+', '+d.lng.toFixed(4);
  drawParentTrail(d.trail||[]);
  if(d.deviationM>=85)renderParentSafetyStatus({type:'deviation',message:T.route_deviation,lat:d.lat,lng:d.lng,time:lu.textContent});

  if(!childMk)childMk=L.marker([d.lat,d.lng],{icon:mkChild(),zIndexOffset:2000}).addTo(map);
  else childMk.setLatLng([d.lat,d.lng]);
  if(typeof mobRefreshPanel==='function'&&typeof isMob==='function'&&isMob()&&mobActivePanel==='track') setTimeout(mobRefreshPanel,0);
}

async function flyChild(){
  const d = await readGpsData(familyCode?.code);
  if(d&&d.lat)map.flyTo([d.lat,d.lng],16,{animate:true,duration:1.5});
  else toast(t().child_gps_wait);
}

// ══════════════════════════════════════════════════════════════
//  LOCATE ME (map button)
// ══════════════════════════════════════════════════════════════
function locateMe(){
  const T = t();
  if(!navigator.geolocation){toast(T.gps_not_sup);return}
  const btn=document.getElementById('loc-btn');
  btn.classList.add('spin');
  navigator.geolocation.getCurrentPosition(
    pos=>{
      btn.classList.remove('spin');
      const {latitude:lat,longitude:lng,accuracy}=pos.coords;
      setMyMarker(lat,lng,accuracy);
      map.flyTo([lat,lng],15,{animate:true,duration:1});
      if(role==='child'){
        const T2=t();
        fromCoords={lat,lng};fromLabel=T2.uml;
        document.getElementById('from-inp').value=T2.uml;
        renderSchools();
        if(activeSchool){const s=SCHOOLS.find(x=>x.id===activeSchool);if(s)buildRoute(s)}
      }
      toast(t().loc_found);
    },
    err=>{
      btn.classList.remove('spin');
      const T2=t();
      const msgs={1:T2.gps_denied_msg,2:T2.gps_unavail_msg,3:T2.gps_timeout_msg};
      toast(msgs[err.code]||'GPS error');
    },
    {enableHighAccuracy:true,timeout:12000}
  );
}

function useMyLoc(){locateMe()}

function pickMap(){
  pickingMap=true;
  toast(t().pick_msg);
  document.getElementById('map').style.cursor='crosshair';
}

map.on('click',e=>{
  if(pickingAlert){
    pickingAlert=false;
    document.getElementById('map').style.cursor='';
    setAlertPoint(e.latlng.lat,e.latlng.lng,'map');
    toast(ux('alertSet'));
    openAlertModal();
    return;
  }
  if(!pickingMap)return;
  pickingMap=false;
  document.getElementById('map').style.cursor='';
  const {lat,lng}=e.latlng;
  fromCoords={lat,lng};fromLabel=lat.toFixed(4)+', '+lng.toFixed(4);
  document.getElementById('from-inp').value=fromLabel;
  setMyMarker(lat,lng,30);
  renderSchools();
  if(activeSchool){const s=SCHOOLS.find(x=>x.id===activeSchool);if(s)buildRoute(s)}
  toast(t().start_set);
});

function onFrom(v){
  clearTimeout(fromDebounce);
  const dd=document.getElementById('from-dd');
  if(!v||v.length<3){dd.style.display='none';return}
  fromDebounce=setTimeout(async()=>{
    try{
      const r=await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(v+' Almaty')}&limit=5&countrycodes=kz`);
      const data=await r.json();
      dd.style.display=data.length?'':'none';
      dd.innerHTML=data.map(d=>`
        <div class="dditem" onclick="setFrom(${d.lat},${d.lon},\`${d.display_name.split(',').slice(0,3).join(',').replace(/`/g,"'")}\`)">
          📍 ${d.display_name.split(',').slice(0,3).join(', ')}
        </div>`).join('');
    }catch(e){dd.style.display='none'}
  },380);
}

function setFrom(lat,lng,lbl){
  fromCoords={lat:+lat,lng:+lng};fromLabel=lbl;
  document.getElementById('from-inp').value=lbl;
  document.getElementById('from-dd').style.display='none';
  setMyMarker(+lat,+lng,50);
  map.flyTo([+lat,+lng],14);
  renderSchools();
  if(activeSchool){const s=SCHOOLS.find(x=>x.id===activeSchool);if(s)buildRoute(s)}
}

async function fetchWeather(){
  try{
    const r=await fetch('https://api.open-meteo.com/v1/forecast?latitude=43.2389&longitude=76.8897&current_weather=true&timezone=Asia/Almaty');
    const d=await r.json();const cw=d.current_weather;
    const wIco={0:'☀️',1:'🌤️',2:'⛅',3:'☁️',45:'🌫️',51:'🌦️',61:'🌧️',71:'❄️',80:'🌦️',95:'⛈️'};
    const ico=wIco[cw.weathercode]||'🌤️';
    const temp=Math.round(cw.temperature);
    const wind=Math.round(cw.windspeed);
    const T=t();
    const desc=cw.weathercode<=1?T.w_clear:cw.weathercode<=3?T.w_cloudy:cw.weathercode<=48?T.w_foggy:T.w_mixed;
    ['w','wp'].forEach(p=>{
      const g=id=>document.getElementById(id);
      g(p+'-ico').textContent=ico;
      g(p+'-tmp').textContent=temp+'°C';
      g(p+'-dsc').textContent=T.w_city+' · '+desc;
      g(p+'-wnd').textContent=T.w_wind+' '+wind+' km/h';
    });
  }catch(e){['w-dsc','wp-dsc'].forEach(id=>{const el=document.getElementById(id);if(el)el.textContent=t().w_err})}
}

function syncStatusHtml(){
  const T=t();
  return SYNC_URL ? `<span style="color:#16a34a">● ${T.sync_live}</span>` : `<span style="color:#94a3b8">${T.sync_local}</span>`;
}

function renderLink(){
  const T=t();
  const liveDot = syncStatusHtml();
  if(role==='child'){
    const el=document.getElementById('fl-child');
    if(!el) return;
    if(linkedParent){
      const since = currentAccount?.linkedSince ? new Date(currentAccount.linkedSince).toLocaleDateString() : '';
      el.innerHTML=`
        <div style="display:flex;align-items:center;gap:10px;padding:11px;background:var(--green-l);border:1px solid var(--green);border-radius:11px;margin-bottom:10px">
          <span style="font-size:24px">✅</span>
          <div style="flex:1;min-width:0">
            <div style="font-size:13.5px;font-weight:800;color:var(--text)">${T.linked_to} <b>${linkedParent}</b></div>
            <div style="font-size:10.5px;color:var(--muted);margin-top:2px">${liveDot} · ${T.sharing_location}${since?' · '+T.since_lbl+' '+since:''}</div>
          </div>
        </div>
        <button onclick="unlinkAccount()" style="width:100%;padding:10px;border-radius:10px;font-size:12.5px;font-weight:700;background:var(--surface);border:1px solid var(--border);color:var(--red);cursor:pointer;font-family:inherit">🔗 ${T.unlink}</button>`;
    }else{
      el.innerHTML=`
        <div style="font-size:12px;color:var(--text-2);margin-bottom:9px;font-weight:500">${T.enter_code}</div>
        <input id="ch-code" type="text" maxlength="6" placeholder="XK7P2Q"
               style="width:100%;padding:10px 12px;border:1.5px solid var(--border);border-radius:10px;font-size:17px;text-align:center;text-transform:uppercase;letter-spacing:5px;font-weight:800;color:var(--text);background:var(--surface);margin-bottom:9px;font-family:'Courier New',monospace;outline:none"/>
        <button onclick="childLink()" style="width:100%;padding:11px;border-radius:10px;font-size:13px;font-weight:800;background:var(--blue);color:#fff;cursor:pointer;border:none;box-shadow:0 5px 16px rgba(37,99,235,.28)">${T.link_btn}</button>
        <button onclick="scanFamilyQr()" style="width:100%;margin-top:7px;padding:10px;border-radius:10px;font-size:12.5px;font-weight:800;background:var(--surface);border:1px solid var(--border);color:var(--blue);cursor:pointer;font-family:inherit">▣ ${T.scan_qr}</button>
        <div style="font-size:10.5px;color:var(--muted);margin-top:8px;text-align:center">${liveDot} ${T.sync_mode}</div>`;
    }
  }else{
    const el=document.getElementById('fl-parent');
    if(!el) return;
    // Ensure parent has a code (legacy users without account get one created)
    if(!familyCode && currentAccount){
      if(!currentAccount.inviteCode){ currentAccount.inviteCode = genInviteCode(); upsertAcct(currentAccount); }
      familyCode = {code: currentAccount.inviteCode, exp: Number.MAX_SAFE_INTEGER};
    }
    const code = familyCode?.code || '';
    if(!code){ el.innerHTML=`<div style="color:var(--muted);font-size:12px">${T.initializing}</div>`; return; }
    const linkedHtml = linkedChild ? `
      <div style="display:flex;align-items:center;gap:10px;padding:11px;background:var(--green-l);border:1px solid var(--green);border-radius:11px;margin-top:10px">
        <span style="font-size:24px">✅</span>
        <div style="flex:1;min-width:0">
          <div style="font-size:13.5px;font-weight:800;color:var(--text)">${T.linked_to} <b>${linkedChild}</b></div>
          <div style="font-size:10.5px;color:var(--muted);margin-top:2px">${liveDot} · ${T.live_tracking_active}</div>
        </div>
      </div>
      <button onclick="unlinkAccount()" style="width:100%;margin-top:8px;padding:10px;border-radius:10px;font-size:12.5px;font-weight:700;background:var(--surface);border:1px solid var(--border);color:var(--red);cursor:pointer;font-family:inherit">🔗 ${T.unlink}</button>
    ` : `<div style="font-size:11px;color:var(--muted);margin-top:8px;text-align:center">${T.waiting_child} ${liveDot}</div>`;
    el.innerHTML=`
      <div style="font-size:11px;color:var(--muted);margin-bottom:6px;font-weight:500">${T.code_share}</div>
      <div class="lcode">${code}</div>
      <div class="qr-card"><img src="${qrUrl(code)}" alt="${T.qr_link}"><span>${T.qr_link}</span></div>
      <div style="display:flex;gap:6px;margin-top:8px">
        <button onclick="copyCode('${code}')" style="flex:1;padding:8px;border-radius:8px;font-size:11.5px;font-weight:700;background:var(--surface);border:1px solid var(--border);cursor:pointer;color:var(--text-2);font-family:inherit">📋 ${T.copy}</button>
        <button onclick="regenInvite()" style="flex:1;padding:8px;border-radius:8px;font-size:11.5px;font-weight:700;background:var(--surface);border:1px solid var(--border);cursor:pointer;color:var(--text-2);font-family:inherit">🔄 ${T.new_code}</button>
      </div>
      ${linkedHtml}`;
  }
}

// Parent: generate/ensure their permanent invite code (uses account)
function genCode(){
  if(role!=='parent' || !currentAccount) return;
  if(!currentAccount.inviteCode){
    currentAccount.inviteCode = genInviteCode();
    upsertAcct(currentAccount);
  }
  familyCode = {code: currentAccount.inviteCode, exp: Number.MAX_SAFE_INTEGER};
  if(SYNC_URL){
    syncPut(`shares/${currentAccount.inviteCode}/meta`,
      {parent: uname, parentId: currentAccount.id, ts: Date.now()});
  }
  renderLink();
  if(typeof mobRefreshPanel==='function') mobRefreshPanel();
}

// Parent: rotate the invite code (breaks any current link)
async function regenInvite(){
  if(role!=='parent' || !currentAccount) return;
  if(currentAccount.linkedTo){
    if(!confirm('Regenerating will unlink your current child. Continue?')) return;
    await unlinkAccount(true); // silent unlink first
  }
  const newCode = genInviteCode();
  currentAccount.inviteCode = newCode;
  upsertAcct(currentAccount);
  familyCode = {code: newCode, exp: Number.MAX_SAFE_INTEGER};
  if(SYNC_URL){
    syncPut(`shares/${newCode}/meta`, {parent: uname, parentId: currentAccount.id, ts: Date.now()});
  }
  renderLink();
  if(typeof mobRefreshPanel==='function') mobRefreshPanel();
  toast('🔄 '+t().new_code_generated);
}

// Child: link with parent's invite code (permanent until unlink)
async function childLink(){
  const T=t();
  const code=(document.getElementById('ch-code')?.value||'').trim().toUpperCase();
  if(code.length<4){toast(T.code_short);return;}
  if(!currentAccount){toast('Please sign in first');return;}

  let parentInfo=null;

  // 1) Try remote (cross-device)
  if(SYNC_URL){
    const meta = await syncGet(`shares/${code}/meta`);
    if(meta && meta.parent){
      parentInfo = {name: meta.parent, id: meta.parentId||null};
    }
  }
  // 2) Try local parent accounts (same browser)
  if(!parentInfo){
    const p = loadAccts().find(a => a.role==='parent' && a.inviteCode === code);
    if(p) parentInfo = {name: p.name, id: p.id};
  }

  if(!parentInfo){toast(T.code_bad);return;}

  // Save link in child's account (permanent)
  linkedParent = parentInfo.name;
  childLinkedCode = code;
  currentAccount.linkedTo = parentInfo.id;
  currentAccount.linkedName = parentInfo.name;
  currentAccount.linkedCode = code;
  currentAccount.linkedSince = Date.now();
  upsertAcct(currentAccount);

  // Mirror link to parent's local account (if same browser)
  if(parentInfo.id){
    const p = findAcctById(parentInfo.id);
    if(p){
      p.linkedTo = currentAccount.id;
      p.linkedName = uname;
      p.linkedSince = Date.now();
      upsertAcct(p);
    }
  }

  // Announce on remote so cross-device parent picks it up
  if(SYNC_URL){
    syncPut(`shares/${code}/child`, {name: uname, id: currentAccount.id, ts: Date.now()});
  }
  if(activeSchool&&lastRouteCoords.length){
    const school=SCHOOLS.find(s=>s.id===activeSchool);
    if(school) publishChildRoute(school);
  }

  toast('✅ Linked to ' + parentInfo.name);
  renderLink();
  if(typeof mobRefreshPanel==='function') mobRefreshPanel();
}

// Unlink (either side). Pass silent=true to skip toast/confirm.
async function unlinkAccount(silent){
  if(!currentAccount) return;
  if(!silent && currentAccount.linkedTo){
    if(!confirm(t().unlink_confirm + ' ' + (currentAccount.linkedName||t().this_account) + '?')) return;
  }
  const otherId = currentAccount.linkedTo;
  const code = role==='parent' ? currentAccount.inviteCode : currentAccount.linkedCode;

  currentAccount.linkedTo = null;
  currentAccount.linkedName = null;
  currentAccount.linkedSince = null;
  if(role==='child'){
    currentAccount.linkedCode = null;
    linkedParent = null; childLinkedCode = null;
  } else {
    linkedChild = null;
  }
  upsertAcct(currentAccount);

  if(otherId){
    const o = findAcctById(otherId);
    if(o){
      o.linkedTo=null; o.linkedName=null; o.linkedSince=null;
      if(o.role==='child') o.linkedCode=null;
      upsertAcct(o);
    }
  }

  if(SYNC_URL && code){
    syncPut(`shares/${code}/child`, null);
    syncPut(`shares/${code}/gps`, null);
    syncPut(`shares/${code}/route`, null);
    syncPut(`shares/${code}/safety`, null);
  }
  try{ localStorage.removeItem('sr_gps'); }catch(e){}
  try{ localStorage.removeItem(CHILD_ROUTE_KEY); }catch(e){}
  try{ localStorage.removeItem(SAFETY_EVENT_KEY); }catch(e){}

  if(childMk){map.removeLayer(childMk); childMk=null;}
  clearParentRouteLine();

  if(!silent) toast('🔗 '+t().unlinked);
  renderLink();
  if(typeof mobRefreshPanel==='function') mobRefreshPanel();
}

function copyCode(code){navigator.clipboard?.writeText(code).then(()=>toast(t().code_copied))}
function qrUrl(code){
  return `https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=8&data=${encodeURIComponent('SRK:'+code)}`;
}
function useScannedCode(raw){
  const code=String(raw||'').replace(/^SRK:/i,'').trim().toUpperCase();
  const inp=document.getElementById('ch-code')||document.getElementById('mob-ch-code');
  if(inp)inp.value=code;
  childLink();
}
async function scanFamilyQr(){
  if(!('BarcodeDetector' in window)||!navigator.mediaDevices?.getUserMedia){
    const code=prompt(t().qr_scan_fallback);
    if(code)useScannedCode(code);
    return;
  }
  const overlay=document.createElement('div');
  overlay.className='qr-scan-overlay';
  overlay.innerHTML=`<div><button type="button">✕</button><video autoplay playsinline></video><span>${t().scan_qr}</span></div>`;
  document.body.appendChild(overlay);
  const video=overlay.querySelector('video');
  const close=()=>{try{video.srcObject?.getTracks().forEach(tr=>tr.stop())}catch(e){} overlay.remove();};
  overlay.querySelector('button').onclick=close;
  try{
    const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});
    video.srcObject=stream;
    const detector=new BarcodeDetector({formats:['qr_code']});
    const timer=setInterval(async()=>{
      if(!document.body.contains(overlay)){clearInterval(timer);return;}
      try{
        const codes=await detector.detect(video);
        if(codes&&codes[0]){
          clearInterval(timer);
          const raw=codes[0].rawValue||codes[0].rawData;
          close(); useScannedCode(raw);
        }
      }catch(e){}
    },600);
  }catch(e){
    close();
    const code=prompt(t().qr_scan_fallback);
    if(code)useScannedCode(code);
  }
}

function openAlertModal(){
  if(!alertPoint){const c=map.getCenter();alertPoint={lat:c.lat,lng:c.lng,src:'center'};}
  document.getElementById('alr-modal').classList.add('open');
  updateAlertPlaceUI();
}
function closeAlertModal(){
  document.getElementById('alr-modal').classList.remove('open');
  alertType=null; alertPhotoData=null;
  const inp=document.getElementById('alert-photo-input'); if(inp)inp.value='';
  const prev=document.getElementById('alert-photo-preview'); if(prev)prev.innerHTML='';
  document.querySelectorAll('.atbtn').forEach(b=>b.classList.remove('sel'));
}
function selAt(el){document.querySelectorAll('.atbtn').forEach(b=>b.classList.remove('sel'));el.classList.add('sel');alertType=el.dataset.t}
function handleAlertPhoto(files){
  const f=files&&files[0]; if(!f)return;
  const reader=new FileReader();
  reader.onload=()=>{
    const img=new Image();
    img.onload=()=>{
      const max=760,scale=Math.min(1,max/Math.max(img.width,img.height));
      const canvas=document.createElement('canvas');
      canvas.width=Math.max(1,Math.round(img.width*scale));
      canvas.height=Math.max(1,Math.round(img.height*scale));
      canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
      alertPhotoData=canvas.toDataURL('image/jpeg',.72);
      const prev=document.getElementById('alert-photo-preview');
      if(prev)prev.innerHTML=`<img src="${alertPhotoData}" alt=""> <span>${t().photo_added}</span>`;
    };
    img.src=reader.result;
  };
  reader.readAsDataURL(f);
}
function alertShareCode(){return childLinkedCode || familyCode?.code || currentAccount?.linkedCode || currentAccount?.inviteCode || null}
function loadLocalAlerts(){try{alerts=JSON.parse(localStorage.getItem('sr_alerts_v2')||'[]').filter(a=>a.exp>Date.now())}catch(e){alerts=[]}}
function saveLocalAlerts(){try{localStorage.setItem('sr_alerts_v2',JSON.stringify(alerts.filter(a=>a.exp>Date.now())))}catch(e){}}
async function pushAlertRemote(a){const code=alertShareCode(); if(SYNC_URL&&code) await syncPut(`shares/${code}/alerts/${a.id}`,a)}
async function fetchSharedAlerts(){
  const code=alertShareCode(); if(!SYNC_URL||!code)return;
  const data=await syncGet(`shares/${code}/alerts`); if(!data)return;
  const live=Object.values(data).filter(a=>a&&a.exp>Date.now());
  const byId=new Map(alerts.map(a=>[String(a.id),a]));
  live.forEach(a=>byId.set(String(a.id),a));
  alerts=[...byId.values()].filter(a=>a.exp>Date.now());
  saveLocalAlerts(); renderAlerts(); drawAlertMarkers(); renderSafetyScore();
}
function updateAlertPlaceUI(){
  const el=document.getElementById('alert-place-summary');
  if(el&&alertPoint)el.innerHTML=`📍 ${ux('alertPlace')}: <b>${alertPoint.lat.toFixed(5)}, ${alertPoint.lng.toFixed(5)}</b><br><span>${ux('alertExact')}</span>`;
}
function setAlertPoint(lat,lng,src='map'){
  alertPoint={lat,lng,src}; updateAlertPlaceUI();
  if(alertPreviewMk)map.removeLayer(alertPreviewMk);
  alertPreviewMk=L.marker([lat,lng],{icon:mkAlert(alertType||'hazard'),zIndexOffset:1800}).addTo(map).bindTooltip(ux('alertPlace'),{className:'tt'});
}
function useAlertCenter(){const c=map.getCenter();setAlertPoint(c.lat,c.lng,'center')}
function useAlertGps(){
  if(myMk){const p=myMk.getLatLng();setAlertPoint(p.lat,p.lng,'gps');return}
  if(navigator.geolocation){navigator.geolocation.getCurrentPosition(p=>setAlertPoint(p.coords.latitude,p.coords.longitude,'gps'),()=>useAlertCenter(),{enableHighAccuracy:true,timeout:8000});}
  else useAlertCenter();
}
function pickAlertPlace(){
  pickingAlert=true;
  document.getElementById('alr-modal').classList.remove('open');
  document.getElementById('map').style.cursor='crosshair';
  toast(ux('alertPick'));
}
function drawAlertMarkers(){
  alertMarkers.forEach(m=>{try{map.removeLayer(m.mk)}catch(e){}}); alertMarkers=[];
  alerts.filter(a=>a.exp>Date.now()).forEach(a=>{
    const mk=L.marker([a.lat,a.lng],{icon:mkAlert(a.type),zIndexOffset:1700}).addTo(map);
    mk.bindTooltip(`${a.type} · ${a.time}${a.reporter?' · '+a.reporter:''}`,{className:'tt'});
    if(a.photo)mk.bindPopup(`<b>${a.type}</b><br>${a.time}<br><img class="alert-popup-photo" src="${a.photo}" alt="">`);
    alertMarkers.push({id:a.id,mk});
  });
}
async function submitAlert(){
  if(!alertType){toast(t().alr_pick);return}
  if(!alertPoint){const c=map.getCenter();alertPoint={lat:c.lat,lng:c.lng,src:'center'};}
  const a={id:Date.now(),type:alertType,lat:alertPoint.lat,lng:alertPoint.lng,source:alertPoint.src||'map',reporter:uname||role,time:new Date().toLocaleTimeString(),exp:Date.now()+1800000,share:alertShareCode(),photo:alertPhotoData};
  alerts=[...alerts.filter(x=>x.exp>Date.now()),a];
  saveLocalAlerts(); await pushAlertRemote(a); drawAlertMarkers();
  if(alertPreviewMk){map.removeLayer(alertPreviewMk);alertPreviewMk=null}
  closeAlertModal(); alertPoint=null; renderAlerts(); renderSafetyScore();
  toast(t().alr_ok);
  setTimeout(()=>{alerts=alerts.filter(x=>x.id!==a.id);saveLocalAlerts();drawAlertMarkers();renderAlerts()},1800000);
}

function renderAlerts(){
  const T = t();
  const ics={accident:'🚗',hazard:'⚠️',police:'👮',suspicious:'👀',blocked:'🚫',construction:'🚧'};
  const typeNames={
    accident:T.alr_acc, hazard:T.alr_haz, police:T.alr_pol,
    suspicious:T.alr_sus, blocked:T.alr_blk, construction:T.alr_con
  };
  const now=Date.now();
  const live=alerts.filter(a=>a.exp>now);
  const html=live.length?live.map(a=>`
    <div class="ait" onclick="map.flyTo([${a.lat},${a.lng}],17)">
      <div class="aico">${ics[a.type]||'⚠️'}</div>
      <div class="atxt"><strong>${typeNames[a.type]||a.type}</strong>${T.alr_reported} ${a.time} ${a.reporter?`· ${a.reporter}`:''}<br><span>📍 ${a.lat.toFixed(5)}, ${a.lng.toFixed(5)} ${T.alr_tap}</span>${a.photo?`<img class="alert-thumb" src="${a.photo}" alt="">`:''}</div>
    </div>`).join(''):`<div class="empty"><div class="emico">✅</div><p>${T.alr_none}</p></div>`;

  ['alr-child','alr-parent'].forEach(id=>{const el=document.getElementById(id);if(el)el.innerHTML=html});
  const cnt=document.getElementById('p-alr-cnt');if(cnt)cnt.textContent=live.length;
}

function cycleLayer(){
  tileIdx=(tileIdx+1)%tileKeys.length;
  const key=tileKeys[tileIdx];
  map.removeLayer(tileLayer);
  const tileOpts={maxZoom:19};
  if(TILES[key].noSubdomains) tileOpts.subdomains='';
  tileLayer=L.tileLayer(TILES[key].url,tileOpts).addTo(map);
  tileLayer.bringToBack();
  document.getElementById('layer-mc').textContent=TILES[key].lbl;
  const T=t();
  const lbls={voyager:T.map_streets,dark:T.map_dark,sat:T.map_sat,twoGIS:T.map_2gis};
  toast('🗺 '+(lbls[key]||key));
}

function toggleDark(){
  dark=!dark;
  document.documentElement.setAttribute('data-theme',dark?'dark':'');
  document.getElementById('dm-tgl').classList.toggle('on',dark);
  // Auto-switch map tile to dark
  if(dark&&tileKeys[tileIdx]==='voyager'){
    map.removeLayer(tileLayer);
    tileLayer=L.tileLayer(TILES.dark.url,{maxZoom:19}).addTo(map);
    tileLayer.bringToBack();
    tileIdx=1;document.getElementById('layer-mc').textContent='🌙';
  }else if(!dark&&tileKeys[tileIdx]==='dark'){
    map.removeLayer(tileLayer);
    tileLayer=L.tileLayer(TILES.voyager.url,{maxZoom:19}).addTo(map);
    tileLayer.bringToBack();
    tileIdx=0;document.getElementById('layer-mc').textContent='🗺️';
  }
}

// ══════════════════════════════════════════════════════════════
//  LANGUAGE
// ══════════════════════════════════════════════════════════════
function setLang(l){
  lang=l;
  document.querySelectorAll('.lpopt').forEach(el=>el.classList.toggle('on',el.dataset.l===l));
  applyTrans();
}

const TID={
  'sb-title':'title','sb-sub':'sub',
  't-so':'so','u-rl':(role==='child'?'ch_mode':'pa_mode'),
  't-gps-lbl':'gps_lbl','t-rp-lbl':'rp_lbl',
  't-from':'from','t-to':'to',
  't-uml':'uml','t-pm':'pm',
  't-ri-lbl':'ri_lbl','t-dist':'dist','t-wt':'wt','t-nav-lbl':'realtime_nav','t-live-lbl':'live_transit',
  't-trf-lbl':'trf_lbl','t-cr':'cr',
  't-fl-lbl':'fl_lbl','t-alr-lbl':'alr_lbl',
  't-ct-lbl':'ct_lbl','t-ls':'ls','t-rp':'rp',
  't-ov-lbl':'ov_lbl','t-scl-stat':'scl_stat','t-alr-stat':'alr_stat',
  't-fl-p-lbl':'fl_p_lbl','t-alr-p-lbl':'alr_p_lbl',
  't-bus-btn-ch':'bus_btn','t-bus-btn-pa':'bus_btn',
  't-settings':'settings','t-app-sec':'app_sec',
  't-dm':'dm','t-dm-s':'dm_s',
  't-lng-sec':'lng_sec','t-lng-lbl':'lng_lbl',
  't-map-sec':'map_sec','t-sz':'sz','t-sz-s':'sz_s',
  't-tf':'tf','t-tf-s':'tf_s',
  't-rep':'rep','t-sub':'sub',
  't-alert-photo':'add_photo',
  't-spd-lbl':'spd_lbl','t-loc-lbl':'loc_lbl','t-fc':'fc',
  't-from-lbl':'from_lbl','t-to-lbl':'to_lbl',
  'lt-title':'title','lt-tag':'tag',
  'lt-child-nm':'child_nm','lt-child-ds':'child_ds',
  'lt-parent-nm':'parent_nm','lt-parent-ds':'parent_ds',
  'lt-nl':'nl','lt-btn':'btn','lt-hint':'hint',
};

function applyTrans(){
  const T=t();
  document.getElementById('lt-pl').textContent=role==='child'?T.pl:T.pl_p;
  document.getElementById('u-rl').textContent=role==='child'?T.ch_mode:T.pa_mode;
  for(const [id,key] of Object.entries(TID)){
    const el=document.getElementById(id);
    if(el&&T[key])el.textContent=T[key];
  }
  const fi=document.getElementById('from-inp');
  if(fi)fi.placeholder=T.search_addr;
  if(routeTimeMin){
    const rt=document.getElementById('ri-time');
    if(rt)rt.textContent=routeTimeMin+' '+T.min_lbl;
  }
  document.querySelectorAll('.sos-btn').forEach(b=>b.innerHTML=`🚨 ${T.sos}`);
  document.querySelectorAll('.safe-companion-btn').forEach(b=>b.textContent=safeCompanion?T.safe_walk_on:T.safe_walk);
  // Translate alert type buttons
  const alertLbls={accident:T.alr_acc,hazard:T.alr_haz,police:T.alr_pol,suspicious:T.alr_sus,blocked:T.alr_blk,construction:T.alr_con};
  document.querySelectorAll('.atbtn[data-t]').forEach(btn=>{
    const ico=btn.querySelector('.atio');
    if(ico&&alertLbls[btn.dataset.t]) btn.innerHTML=`<span class="atio">${ico.textContent}</span>${alertLbls[btn.dataset.t]}`;
  });
  // Update safe stop tooltips on language change
  SAFE_STOPS.forEach(s=>{const m=stopMks[s.id];if(m)m.setTooltipContent(sName(s))});
  SCHOOLS.forEach(s=>{const m=schoolMks[s.id];if(m)m.setTooltipContent(placeDescription(s))});
  renderSchools();
  updJBtn();
  renderLink();
  renderAlerts();
  renderBusRecommendations();
  renderRouteUpdateSummary();
  renderSafetyScore();
  fetchWeather();
  updateMobileChrome();
  if(typeof mobRefreshPanel==='function'&&mobActivePanel) mobRefreshPanel();
}

function updateMobileChrome(){
  const T=t();
  const search=document.getElementById('mob-searchbar-lbl');
  if(search) search.textContent=T.mob_search;
  const navs={
    route:['🚶',T.mob_route],
    buses:['🚌',T.mob_buses],
    alerts:['🔔',T.mob_alerts],
    profile:['👤',T.mob_profile]
  };
  Object.entries(navs).forEach(([tab,[ico,label]])=>{
    const btn=document.querySelector(`.mob-nb[data-tab="${tab}"]`);
    if(btn) btn.innerHTML=`<span class="mob-nb-ico">${ico}</span>${label}`;
  });
  const title=document.getElementById('mob-ptitle');
  if(title&&mobActivePanel){
    title.textContent=mobPanelTitle(mobActivePanel,T);
  }
}

function mobPanelTitle(tab,T=t()){
  if(tab==='route'||tab==='search') return role==='child'?T.rp_lbl:T.ct_lbl;
  if(tab==='track') return T.ct_lbl;
  if(tab==='alerts') return T.alr_lbl;
  if(tab==='profile') return T.mob_profile;
  if(tab==='weather') return T.mob_weather;
  return T.mob_route;
}

function openSettings(){
  document.getElementById('settings').classList.add('open');
  const inp=document.getElementById('sync-url-inp');
  const key=document.getElementById('sync-key-inp');
  if(inp) inp.value=SYNC_URL||'';
  if(key) key.value=SUPABASE_KEY||'';
  const st=document.getElementById('sync-status');
  if(st) st.innerHTML = (SYNC_URL && SUPABASE_KEY)
    ? `<span style="color:#16a34a">✓ Supabase ${t().sync_live}</span>`
    : `<span style="color:#94a3b8">${t().sync_local}</span>`;
}
function closeSettings(){document.getElementById('settings').classList.remove('open')}

async function saveSyncUrl(){
  const raw=(document.getElementById('sync-url-inp')?.value||'').trim().replace(/\/$/,'');
  const key=(document.getElementById('sync-key-inp')?.value||'').trim();
  const st=document.getElementById('sync-status');
  if(!raw && !key){
    SYNC_URL=''; SUPABASE_KEY=''; sbClient=null;
    try{
      localStorage.removeItem('sr_supabase_url');
      localStorage.removeItem('sr_supabase_key');
      localStorage.removeItem('sr_sync_url');
    }catch(e){}
    if(st) st.innerHTML='<span style="color:#94a3b8">Cleared — local-only mode</span>';
    return;
  }
  if(!/^https:\/\/.+\.supabase\.co$/.test(raw)){
    if(st) st.innerHTML='<span style="color:#dc2626">✗ Paste Supabase Project URL, like https://xxxx.supabase.co</span>';
    return;
  }
  if(!key || key.length < 20){
    if(st) st.innerHTML='<span style="color:#dc2626">✗ Paste anon public key</span>';
    return;
  }
  if(st) st.textContent='Testing Supabase…';
  SYNC_URL=raw;
  SUPABASE_KEY=key;
  if(!initSupabaseSync()){
    if(st) st.innerHTML='<span style="color:#dc2626">✗ Supabase library not loaded</span>';
    return;
  }
  try{
    const { error } = await sbClient.from('sync_store').select('path').limit(1);
    if(error){
      if(st) st.innerHTML='<span style="color:#dc2626">✗ Supabase error: check SQL table, RLS policies, Project URL and anon key</span>';
      console.error(error);
      return;
    }
    try{
      localStorage.setItem('sr_supabase_url', raw);
      localStorage.setItem('sr_supabase_key', key);
      localStorage.removeItem('sr_sync_url');
    }catch(e){}
    if(st) st.innerHTML='<span style="color:#16a34a">✓ Connected — Supabase cross-device sync ON</span>';
    // If parent already has a code, register it
    if(role==='parent' && currentAccount?.inviteCode){
      syncPut(`shares/${currentAccount.inviteCode}/meta`,
        {parent: uname, parentId: currentAccount.id, ts: Date.now()});
    }
  }catch(e){
    console.error(e);
    if(st) st.innerHTML='<span style="color:#dc2626">✗ Network/CORS error</span>';
  }
}
function toggleZones(){zonesOn=!zonesOn;document.getElementById('sz-tgl').classList.toggle('on',zonesOn);drawZones()}
function toggleTrafficWarn(){trfWarn=!trfWarn;document.getElementById('tf-tgl').classList.toggle('on',trfWarn)}


let toastTmr;
function toast(msg){
  const el=document.getElementById('toast');
  el.textContent=msg;el.classList.add('sh');
  clearTimeout(toastTmr);
  toastTmr=setTimeout(()=>el.classList.remove('sh'),3400);
}

// ══════════════════════════════════════════════════════════════
//  BUS INFO DATA & FUNCTIONS
// ══════════════════════════════════════════════════════════════

// Real public transport data is not copied into this project. The official/live sources stay external,
// so route changes are reflected by CityBus/2GIS/Yandex without republishing this static demo.
const LIVE_BUS_SOURCES = {
  citybus: 'https://citybus.tha.kz/',
  citybusPreview: 'https://citybus.tha.kz/assets/thumbnail.png',
  twoGisTransport: 'https://2gis.kz/almaty/search/',
  wikiCatalog: 'https://wikiroutes.info/en/almaty/catalog',
  yandexTransport: 'https://yandex.kz/maps/162/almaty/transport/'
};

function safeRouteNumber(num){return String(num||'').replace(/[^0-9A-Za-zА-Яа-яёЁ\- ]/g,'').trim();}
function officialBusUrls(num){
  const n=safeRouteNumber(num);
  const q=encodeURIComponent(`автобус ${n} Алматы`);
  return {
    citybus: LIVE_BUS_SOURCES.citybus,
    twoGis: `${LIVE_BUS_SOURCES.twoGisTransport}${q}`,
    wiki: `${LIVE_BUS_SOURCES.wikiCatalog}`,
    yandex: LIVE_BUS_SOURCES.yandexTransport
  };
}
function citybusOfficialActionsHtml(num=''){
  const u=officialBusUrls(num);
  const school=activeSchool?SCHOOLS.find(s=>s.id===activeSchool):null;
  const trip=(fromCoords&&school)?liveTransitLinks(fromCoords,school):null;
  return `<div class="citybus-official-actions">
    <a href="${u.citybus}" target="_blank" rel="noopener">Open CityBus</a>
    <a href="${num?u.twoGis:LIVE_BUS_SOURCES.twoGisTransport+encodeURIComponent('общественный транспорт Алматы')}" target="_blank" rel="noopener">Open 2GIS</a>
    <a href="${u.yandex}" target="_blank" rel="noopener">Open Yandex</a>
    ${trip?`<a href="${trip.twoGis}" target="_blank" rel="noopener">2GIS trip</a>`:''}
    ${trip?`<a href="${trip.yandex}" target="_blank" rel="noopener">Yandex trip</a>`:''}
  </div>`;
}
function renderLiveBusHub(selectedNum=null){
  const num=selectedNum?safeRouteNumber(selectedNum):'';
  return `<div class="citybus-live-shell">
    <div class="citybus-hero">
      <div class="citybus-badge">LIVE DATA</div>
      <h3>🛰️ Almaty CityBus Live</h3>
      <p>CityBus blocks embedded maps, so this panel keeps the real official services below.</p>
    </div>
    <a class="citybus-site-map" href="${LIVE_BUS_SOURCES.citybus}" target="_blank" rel="noopener" aria-label="Open CityBus official website map">
      <img src="${LIVE_BUS_SOURCES.citybusPreview}" alt="CityBus official website map preview" loading="lazy" decoding="async">
      <span>Open official CityBus map</span>
    </a>
    <div class="citybus-official-card">
      <div class="citybus-official-mark">↗</div>
      <div>
        <b>Official live transport</b>
        <span>Open the real CityBus map, vehicles, routes, and stops from the buttons below.</span>
      </div>
      ${citybusOfficialActionsHtml(num)}
    </div>
  </div>`;
}
function setBusTabState(tab){
  const sch=document.getElementById('btab-sch'), live=document.getElementById('btab-live');
  if(sch)sch.classList.toggle('on', tab==='school');
  if(live)live.classList.toggle('on', tab==='live');
}
function openLiveBusHub(num=null){
  const T=t();
  const n=num?safeRouteNumber(num):'';
  if(n)busFilter=n;
  const ttl=document.getElementById('t-bus-ttl'); if(ttl)ttl.textContent=T.bus_ttl;
  const sch=document.getElementById('btab-sch'); if(sch)sch.textContent=T.bus_sch_tab;
  const live=document.getElementById('btab-live'); if(live)live.textContent=T.bus_live_tab||'🛰️ CityBus Live';
  const bs=document.getElementById('bus-search'); if(bs){bs.placeholder=ux('busSearch');bs.value=busFilter;}
  const modal=document.getElementById('bus-modal'); if(modal)modal.classList.add('open');
  setBusTabState('live');
  const c=document.getElementById('bus-content');
  if(c){
    c.innerHTML=renderLiveBusHub(n);
  }
}
function openOfficialBusRoute(num){openLiveBusHub(num)}
const SCHOOL_BUSES = [
  {schoolId:1, school:'School No.165', num:'SB-1', route:{en:'Bostandyk District → Abay Ave → School No.165',ru:'Бостандык → пр. Абая → Школа №165',kk:'Бостандық → Абай даңғылы → №165 мектеп'}, pickup:'07:15', dropoff:'14:30', contact:'+7 727 291 44 55', note:{en:'Register at school office. Bus card required.',ru:'Запись в школьной канцелярии. Нужна карточка автобуса.',kk:'Мектеп кеңсесінде тіркелу. Автобус карточкасы қажет.'}},
  {schoolId:2, school:'School No.91', num:'SB-2', route:{en:'Alatau District → Ryskulov Ave → School No.91',ru:'Алатауский р-н → пр. Рыскулова → Школа №91',kk:'Алатау ауданы → Рысқұлов даңғылы → №91 мектеп'}, pickup:'07:20', dropoff:'14:45', contact:'+7 727 288 77 32', note:{en:'Morning route only. Parents arrange afternoon.',ru:'Только утренний рейс. Обратный — за счёт родителей.',kk:'Тек таңертеңгі рейс. Кешкі жол — ата-ана есебінен.'}},
  {schoolId:3, school:'Gymnasium No.7', num:'SB-3', route:{en:'Medeu → Al-Farabi Ave → Gymnasium No.7',ru:'Медеу → пр. Аль-Фараби → Гимназия №7',kk:'Медеу → Әл-Фараби даңғылы → №7 гимназия'}, pickup:'07:10', dropoff:'15:00', contact:'+7 727 293 55 10', note:{en:'Two pickup points. See school website for details.',ru:'Два места посадки. Подробнее на сайте школы.',kk:'Екі жинақтау нүктесі. Мектеп сайтынан толығырақ.'}},
  {schoolId:6, school:'NIS Almaty', num:'SB-4', route:{en:'City Center → Dostyk Ave → NIS Almaty',ru:'Центр города → пр. Достык → НИШ Алматы',kk:'Қала орталығы → Достық даңғылы → НЗМ Алматы'}, pickup:'07:30', dropoff:'15:30', contact:'+7 727 311 22 00', note:{en:'Dedicated NIS bus service. Students only.',ru:'Выделенный автобус НИШ. Только для учеников.',kk:'НЗМ арнайы автобусы. Тек оқушыларға.'}},
  {schoolId:26, school:'RPHMS Almaty', num:'SB-5', route:{en:'Orbita → Al-Farabi → RPHMS',ru:'Орбита → Аль-Фараби → РФМШ',kk:'Орбита → Әл-Фараби → РФММ'}, pickup:'07:25', dropoff:'15:20', contact:'+7 727 392 20 12', note:{en:'Confirm stops with school administration.',ru:'Уточните остановки у администрации школы.',kk:'Аялдамаларды мектеп әкімшілігінен нақтылау керек.'}},
  {schoolId:27, school:'Haileybury Almaty', num:'SB-6', route:{en:'Samal → Dostyk → Haileybury',ru:'Самал → Достык → Haileybury',kk:'Самал → Достық → Haileybury'}, pickup:'07:35', dropoff:'15:40', contact:'+7 727 355 01 00', note:{en:'Private bus service, students only.',ru:'Частный автобус, только для учеников.',kk:'Жеке автобус қызметі, тек оқушыларға.'}},
];

function openBusInfo(){
  const T=t();
  document.getElementById('bus-modal').classList.add('open');
  document.getElementById('t-bus-ttl').textContent=T.bus_ttl;
  document.getElementById('btab-sch').textContent=T.bus_sch_tab;
  const liveTab=document.getElementById('btab-live'); if(liveTab) liveTab.textContent=T.bus_live_tab||'🛰️ CityBus Live';
  const bs=document.getElementById('bus-search'); if(bs){bs.placeholder=ux('busSearch');bs.value=busFilter;}
  switchBusTab('live');
}
function closeBusInfo(){document.getElementById('bus-modal').classList.remove('open')}
function filterBusList(v){busFilter=(v||'').toLowerCase().trim();switchBusTab(document.getElementById('btab-sch')?.classList.contains('on')?'school':'live')}
function schBusCard(b){
  const T=t(); const rt=b.route[lang]||b.route.en; const nt=b.note[lang]||b.note.en;
  const schObj=SCHOOLS.find(s=>s.id===b.schoolId); const schNm=schObj?sName(schObj):b.school;
  return `<div class="brow"><div class="bico">🏫</div><div class="btxt"><strong><span class="bschnum">${b.num}</span>${schNm}</strong>${rt}<br>
  <span style="font-size:10.5px;color:var(--muted)">🌅 ${T.pickup_lbl}: <b style="color:var(--text)">${b.pickup}</b> &nbsp;·&nbsp; 🏠 ${T.dropoff_lbl}: <b style="color:var(--text)">${b.dropoff}</b></span><br>
  <span style="font-size:10.5px;color:var(--muted)">📞 <a href="tel:${b.contact.replace(/\s/g,'')}" style="color:var(--blue);font-weight:700">${b.contact}</a></span><br>
  <span style="font-size:10.5px;color:var(--muted)">💬 ${nt}</span></div></div>`;
}
function switchBusTab(tab){
  const T=t();
  tab=tab==='school'?'school':'live';
  setBusTabState(tab);
  const c=document.getElementById('bus-content');
  const aSchObj=activeSchool?SCHOOLS.find(s=>s.id===activeSchool):null; const aSchNm=aSchObj?sName(aSchObj):'';
  const q=busFilter;
  if(tab==='live'){
    c.innerHTML=renderLiveBusHub();
    return;
  }
  const matches=b=>!q||(`${b.num} ${b.school} ${b.route.en} ${b.route.ru} ${b.route.kk}`.toLowerCase().includes(q));
  const near=activeSchool?SCHOOL_BUSES.filter(b=>b.schoolId===activeSchool&&matches(b)):[];
  const rest=SCHOOL_BUSES.filter(b=>(!activeSchool||b.schoolId!==activeSchool)&&matches(b));
  let html=`<div style="font-size:11px;color:var(--muted);margin-bottom:10px;font-weight:500">${T.bus_sch_hint}</div>`;
  if(near.length){html+=`<div style="font-size:11px;color:var(--purple);font-weight:700;margin-bottom:7px;padding:4px 8px;background:var(--purple-l);border-radius:7px">🏫 ${T.bus_rec} — ${aSchNm}</div>`; near.forEach(b=>html+=schBusCard(b));}
  rest.forEach(b=>html+=schBusCard(b));
  if(!near.length&&!rest.length) html+=`<div class="empty"><div class="emico">🏫</div><p>${ux('busNoMatch')}</p></div>`;
  html+=`<div class="brow" style="background:var(--green-l);border-color:var(--green)"><div class="bico">⚠️</div><div class="btxt"><strong>${T.bus_safe_ttl}</strong>${T.bus_safe_txt}</div></div>`;
  c.innerHTML=html;
}

document.head.insertAdjacentHTML('beforeend',`<style>
@keyframes childPulse{0%,100%{transform:scale(1);filter:drop-shadow(0 0 4px rgba(22,163,74,.4))}50%{transform:scale(1.12);filter:drop-shadow(0 0 10px rgba(22,163,74,.7))}}
.tt{font-family:var(--font)!important;font-size:12px!important;font-weight:600!important;background:white!important;border:1px solid #e2e8f0!important;border-radius:7px!important;padding:4px 9px!important;box-shadow:0 2px 10px rgba(0,0,0,.1)!important;color:#0f172a!important}
[data-theme=dark] .tt{background:#1E293B!important;border-color:#334155!important;color:#e2e8f0!important}
</style>`);

document.getElementById('ln-pass').addEventListener('keydown',e=>{if(e.key==='Enter')doLogin()});
document.getElementById('ln-name').addEventListener('keydown',e=>{if(e.key==='Enter')doLogin()});
setInterval(renderAlerts,30000);

// Render saved accounts on first load
renderSavedAccounts();

// Instant same-browser cross-tab sync
window.addEventListener('storage', e => {
  // Parent picks up child's GPS immediately
  if(e.key === 'sr_gps' && role === 'parent'){ pollPoll(); }
  if(e.key === CHILD_ROUTE_KEY && role === 'parent'){ pollPoll(); }
  if(e.key === SAFETY_EVENT_KEY && role === 'parent'){ pollPoll(); }
  // Account list changed in another tab → refresh saved accounts on login screen
  if(e.key === ACCT_KEY){
    renderSavedAccounts();
    // If our own account was updated (e.g., linked from another tab), refresh state
    if(currentAccount){
      const fresh = findAcctById(currentAccount.id);
      if(fresh){
        const wasLinked = !!currentAccount.linkedTo;
        const nowLinked = !!fresh.linkedTo;
        currentAccount = fresh;
        if(role==='child'){
          linkedParent = fresh.linkedName;
          childLinkedCode = fresh.linkedCode;
        } else {
          linkedChild = fresh.linkedName;
        }
        if(wasLinked !== nowLinked || wasLinked) renderLink();
      }
    }
  }
});

// ══════════════════════════════════════════════════════════════
//  MOBILE 2GIS-STYLE UI
// ══════════════════════════════════════════════════════════════
let mobActivePanel = null;
let mobFromDbounce = null;

function isMob(){ return window.innerWidth <= 700; }

/* ── Init ── */
function mobInit(){
  if(!isMob()) return;
  // Use dark map on mobile by default
  if(tileKeys[tileIdx]==='voyager'){
    map.removeLayer(tileLayer);
    tileLayer=L.tileLayer(TILES.dark.url,{maxZoom:19}).addTo(map);
    tileLayer.bringToBack();
    tileIdx=1;
    document.getElementById('mob-layers-btn').textContent='🌙';
  }
  mobSyncWeather();
  updateMobileChrome();
  mobRenderQuick();
  map.invalidateSize();
}

/* Sync weather chip */
function mobSyncWeather(){
  const ico=document.getElementById('w-ico');
  const tmp=document.getElementById('w-tmp');
  const mi=document.getElementById('mob-w-ico');
  const mt=document.getElementById('mob-w-tmp');
  if(ico&&mi) mi.textContent=ico.textContent;
  if(tmp&&mt) mt.textContent=tmp.textContent;
}

/* Render quick-action pills */
function mobRenderQuick(){
  const T=t();
  const q=document.getElementById('mob-quick');
  if(!q) return;
  const jPill=journeyOn
    ?`<div class="mob-qpill journey-active" onclick="stopJourney();mobRenderQuick()">⏹ ${T.mob_stop}</div>`
    :(activeSchool&&fromCoords?`<div class="mob-qpill" onclick="startJourney();mobRenderQuick()">🚶 ${T.mob_go}</div>`:'');
  const routePill=activeSchool&&fromCoords
    ?`<div class="mob-qpill" onclick="openMobPanel('route')">📍 ${T.mob_route_info}</div>`
    :`<div class="mob-qpill" onclick="openMobPanel('route')">🗺️ ${T.rp_lbl}</div>`;
  const trackPill=role==='parent'
    ?`<div class="mob-qpill" onclick="openMobPanel('track')">👶 ${T.mob_tracker}</div>`:'';
  const safetyPills=role==='child'
    ?`<div class="mob-qpill sos" onclick="triggerSOS()">🚨 ${T.sos}</div><div class="mob-qpill" onclick="startSafeCompanion()">🛡 ${T.safe_walk}</div>`:'';
  q.innerHTML=`
    ${routePill}${trackPill}${jPill}${safetyPills}
    <div class="mob-qpill" onclick="openBusInfo()">🚌 ${T.mob_buses}</div>
    <div class="mob-qpill" onclick="closeMobPanel();openAlertModal()">🚨 ${T.mob_report}</div>
    <div class="mob-qpill" onclick="openMobPanel('weather')">🌡 ${T.mob_weather}</div>
  `;
}

/* ── Panel open/close ── */
function openMobPanel(tab){
  const panel=document.getElementById('mob-panel');
  const body=document.getElementById('mob-pbody');
  const title=document.getElementById('mob-ptitle');
  const bk=document.getElementById('mob-bkdrop');
  if(!panel||!body) return;
  mobActivePanel=tab;
  bk.classList.add('open');
  panel.classList.add('open');
  const T=t();
  if(tab==='route'||tab==='search'){
    if(role==='child'){
      title.textContent=mobPanelTitle(tab,T);
      body.innerHTML=mobBuildRoute(T);
      mobAttachRouteEvents();
    } else {
      title.textContent=mobPanelTitle(tab,T);
      body.innerHTML=mobBuildTrack(T);
    }
  } else if(tab==='track'){
    title.textContent=mobPanelTitle(tab,T);
    body.innerHTML=mobBuildTrack(T);
  } else if(tab==='alerts'){
    title.textContent=mobPanelTitle(tab,T);
    body.innerHTML=mobBuildAlerts(T);
  } else if(tab==='profile'){
    title.textContent=mobPanelTitle(tab,T);
    body.innerHTML=mobBuildProfile(T);
  } else if(tab==='weather'){
    title.textContent=mobPanelTitle(tab,T);
    body.innerHTML=mobBuildWeather(T);
  }
  // Highlight nav
  document.querySelectorAll('.mob-nb').forEach(b=>b.classList.remove('on'));
  const nb=document.querySelector(`.mob-nb[data-tab="${tab==='search'||tab==='route'?'route':tab==='track'?'route':tab}"]`);
  if(nb) nb.classList.add('on');
}

function closeMobPanel(){
  const p=document.getElementById('mob-panel');
  const b=document.getElementById('mob-bkdrop');
  if(p) p.classList.remove('open');
  if(b) b.classList.remove('open');
  mobActivePanel=null;
  document.querySelectorAll('.mob-nb').forEach(b=>b.classList.remove('on'));
  const nb=document.querySelector('.mob-nb[data-tab="search"]');
  if(nb) nb.classList.add('on');
  setTimeout(()=>map.invalidateSize(),100);
}

function mobNav(tab){
  if(tab==='buses'){openBusInfo();return;}
  if(tab==='search'){closeMobPanel();return;}
  openMobPanel(tab);
}

function mobRefreshPanel(){
  if(mobActivePanel) openMobPanel(mobActivePanel);
}

/* ── Route panel ── */
function mobBuildRoute(T){
  const gpsOn=!!(gpsWid||simTimer);
  const gstTxt=document.getElementById('gps-st')?.textContent||T.gps_off;
  const gcoTxt=document.getElementById('gps-co')?.textContent||T.gps_hint;
  return `
  <div class="mps">
    <div class="mp-gps${gpsOn?'':' off'}" id="mob-gps">
      <div class="mp-gps-dot"></div>
      <div style="flex:1;min-width:0">
        <div style="font-size:13px;font-weight:700;color:var(--text)" id="mob-gps-st">${gstTxt}</div>
        <div style="font-size:11px;color:var(--muted);margin-top:2px;word-break:break-all" id="mob-gps-co">${gcoTxt}</div>
      </div>
      <div style="font-size:18px;cursor:pointer;flex-shrink:0" onclick="toggleGPS();setTimeout(mobRefreshPanel,300)">${gpsOn?'⏹':'📡'}</div>
    </div>
  </div>
  <div class="mps">
    <div class="mpl">${T.from}</div>
    <div class="mpc" style="padding:10px">
      <div class="mpi-row">
        <svg width="14" height="14" fill="none" stroke="#94a3b8" stroke-width="2.2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input id="mob-fi" type="text" placeholder="${T.search_addr}" autocomplete="off"/>
      </div>
      <div id="mob-from-dd-m"></div>
      <div class="mpbr">
        <button class="mpsm-btn" onclick="useMyLoc();setTimeout(()=>{closeMobPanel();setTimeout(()=>openMobPanel('route'),300)},200)">📍 ${T.uml}</button>
        <button class="mpsm-btn" onclick="closeMobPanel();pickMap()">🗺 ${T.pm}</button>
      </div>
      <div class="mpl">${T.to}</div>
      <div id="mob-sl"></div>
    </div>
  </div>
  ${mobBuildRouteInfo(T)}`;
}

function mobBuildRouteInfo(T){
  const panel=document.getElementById('ri-panel');
  if(!panel||panel.style.display==='none') return '';
  const dist=document.getElementById('ri-dist')?.textContent||'—';
  const time=document.getElementById('ri-time')?.textContent||'—';
  const trf=document.getElementById('trf-panel')?.innerHTML||'';
  const btnTxt=journeyOn?T.stop_j:T.start_j;
  const btnCls='mp-pri-btn'+(journeyOn?' stop':'');
  const sc=SCHOOLS.find(s=>s.id===activeSchool);
  const fLa=fromCoords?.lat?.toFixed(6)||'',fLn=fromCoords?.lng?.toFixed(6)||'';
  const wu=sc?make2GisRouteUrl('walk',fromCoords,sc):'#';
  const bu=sc?make2GisRouteUrl('bus',fromCoords,sc):'#';
  const nav=document.getElementById('nav-panel')?.innerHTML||'';
  const safety=document.getElementById('safety-score-panel')?.innerHTML||'';
  const brec=document.getElementById('bus-rec-panel')?.innerHTML||'';
  const rup=document.getElementById('route-update-panel')?.innerHTML||'';
  return `
  <div class="mps">
    <div class="mpl">${T.ri_lbl}</div>
    <div class="mp-statgrid">
      <div class="mp-stat"><div class="mp-stat-v">${dist}</div><div class="mp-stat-l">${T.dist}</div></div>
      <div class="mp-stat"><div class="mp-stat-v">${time}</div><div class="mp-stat-l">${T.wt}</div></div>
    </div>
    <div style="display:flex;gap:6px;margin-bottom:12px">
      <a href="${wu}" target="_blank" class="mob-2gl">${T.open_2gis_walk}</a>
      <a href="${bu}" target="_blank" class="mob-2gl">${T.open_2gis_bus}</a>
    </div>
    <div style="margin-bottom:12px">${safety}</div>
    <div style="margin-bottom:12px">${nav}</div>
    <div style="margin-bottom:12px">${brec}</div>
    <div style="margin-bottom:12px">${trf}</div>
    <div style="margin-bottom:12px">${rup}</div>
    <button class="${btnCls}" onclick="toggleJourney();setTimeout(()=>{mobRenderQuick();mobRefreshPanel()},300)">${btnTxt}</button>
    <button class="mp-sec-btn" onclick="clearRoute();closeMobPanel()">✕ ${T.cr}</button>
  </div>`;
}

function mobAttachRouteEvents(){
  const inp=document.getElementById('mob-fi');
  if(inp){
    inp.value=fromLabel||'';
    inp.addEventListener('input',e=>mobFromSearch(e.target.value));
  }
  mobRenderSchools();
}

function mobRenderSchools(){
  const el=document.getElementById('mob-sl');
  if(!el) return;
  el.innerHTML=SCHOOLS.map(s=>{
    const note=sNote(s);
    return `
    <div class="mpsch${activeSchool===s.id?' on':''}${s.special?' special':''}" onclick="mobPickSchool(${s.id})">
      <div class="mpsch-dot" style="background:${s.clr}"></div>
      <div style="min-width:0">
        <div class="mpsch-nm">${sName(s)}</div>
        <div class="mpsch-ds">${placeKindLabel(s)}${s.special?' · '+t().special_lbl:''}${note?' · '+note:''}${fromCoords?' · '+dist2(fromCoords,s):''}</div>
      </div>
      <span style="margin-left:auto;color:#94a3b8;font-size:14px">›</span>
    </div>`;
  }).join('');
}

function mobPickSchool(id){
  if(!fromCoords){toast(t().need_start);return;}
  selSchool(id);
  setTimeout(()=>{
    const body=document.getElementById('mob-pbody');
    if(!body) return;
    const T=t();
    body.innerHTML=mobBuildRoute(T);
    mobAttachRouteEvents();
  },1200);
}

function mobFromSearch(v){
  clearTimeout(mobFromDbounce);
  const dd=document.getElementById('mob-from-dd-m');
  if(!dd) return;
  if(!v||v.length<3){dd.style.display='none';return;}
  mobFromDbounce=setTimeout(async()=>{
    try{
      const r=await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(v+' Almaty')}&limit=5&countrycodes=kz`);
      const data=await r.json();
      dd.style.display=data.length?'':'none';
      dd.innerHTML=data.map(d=>`
        <div class="mob-dd-item" onclick="mobDoSetFrom(${d.lat},${d.lon},\`${d.display_name.split(',').slice(0,3).join(',').replace(/\`/g,"'")}\`)">
          📍 ${d.display_name.split(',').slice(0,3).join(', ')}
        </div>`).join('');
    }catch(e){dd.style.display='none';}
  },380);
}

function mobDoSetFrom(lat,lng,lbl){
  setFrom(lat,lng,lbl);
  const inp=document.getElementById('mob-fi');
  if(inp) inp.value=lbl;
  const dd=document.getElementById('mob-from-dd-m');
  if(dd) dd.style.display='none';
  mobRenderSchools();
}

/* ── Track panel (parent) ── */
function mobBuildTrack(T){
  const nm=document.getElementById('ct-nm')?.textContent||T.no_child;
  const chip=document.getElementById('ct-chip')?.textContent||T.offline;
  const spd=document.getElementById('ct-spd')?.textContent||'—';
  const loc=document.getElementById('ct-loc')?.textContent||'—';
  const prog=document.getElementById('ct-prog')?.style?.width||'0%';
  const lu=document.getElementById('ct-lu')?.textContent||'—';
  const alrCnt=document.getElementById('p-alr-cnt')?.textContent||'0';
  const routeHtml=parentRouteData?routeSummaryHtml(parentRouteData):'';
  const safetyHtml=document.getElementById('parent-safety-status')?.innerHTML||'';
  return `
  <div class="mps">
    <div class="mp-ucard">
      <div class="mp-uav" style="background:#0f2952">🧒</div>
      <div style="flex:1">
        <div class="mp-unm">${nm}</div>
        <div style="display:inline-flex;align-items:center;gap:4px;padding:3px 8px;border-radius:12px;font-size:10.5px;font-weight:700;background:#eff6ff;color:#2563eb;margin-top:3px">${chip}</div>
      </div>
      <div style="text-align:right;font-size:11px;color:#94a3b8">${T.ls}<br><b style="color:var(--text)">${lu}</b></div>
    </div>
    <div style="height:5px;border-radius:3px;background:#e2e8f0;overflow:hidden;margin-bottom:10px">
      <div style="height:100%;background:linear-gradient(90deg,#2563eb,#7c3aed);border-radius:3px;width:${prog};transition:width .7s"></div>
    </div>
    <div style="font-size:12.5px;color:var(--text-2);line-height:2;margin-bottom:12px">
      ${T.spd_lbl} <b>${spd}</b><br>${T.loc_lbl} <b style="font-size:11px">${loc}</b>
    </div>
    ${safetyHtml}
    ${routeHtml}
    <button class="mp-pri-btn" onclick="flyChild();closeMobPanel()">${T.fc}</button>
  </div>
  <div class="mp-statgrid">
    <div class="mp-stat"><div class="mp-stat-v">8</div><div class="mp-stat-l">${T.scl_stat}</div></div>
    <div class="mp-stat"><div class="mp-stat-v">${alrCnt}</div><div class="mp-stat-l">${T.alr_stat}</div></div>
  </div>`;
}

/* ── Alerts panel ── */
function mobBuildAlerts(T){
  const ics={accident:'🚗',hazard:'⚠️',police:'👮',suspicious:'👀',blocked:'🚫',construction:'🚧'};
  const tnms={accident:T.alr_acc,hazard:T.alr_haz,police:T.alr_pol,suspicious:T.alr_sus,blocked:T.alr_blk,construction:T.alr_con};
  const live=alerts.filter(a=>a.exp>Date.now());
  const aHtml=live.length?live.map(a=>`
    <div class="mp-trow te" style="cursor:pointer" onclick="map.flyTo([${a.lat},${a.lng}],16);closeMobPanel()">
      <div class="mp-trow-ico">${ics[a.type]||'⚠️'}</div>
      <div class="mp-trow-txt"><strong>${tnms[a.type]||a.type}</strong>${T.alr_reported} ${a.time}${a.photo?`<img class="alert-thumb" src="${a.photo}" alt="">`:''}</div>
    </div>`).join('')
    :`<div style="text-align:center;padding:36px 0;color:#94a3b8"><div style="font-size:40px;margin-bottom:10px">✅</div><div style="font-size:13px">${T.alr_none}</div></div>`;
  return `
  <div class="mps">
    <button class="mp-pri-btn red" onclick="closeMobPanel();openAlertModal()">🚨 ${T.rep}</button>
  </div>
  <div class="mps">
    <div class="mpl">${T.alr_lbl}</div>
    ${aHtml}
  </div>`;
}

/* ── Profile panel ── */
function mobBuildProfile(T){
  const av=role==='child'?'🧒':'👨‍👩‍👧';
  const modeLabel=role==='child'?T.ch_mode:T.pa_mode;
  return `
  <div class="mps">
    <div class="mp-ucard">
      <div class="mp-uav" style="background:#eff6ff">${av}</div>
      <div style="flex:1">
        <div class="mp-unm">${uname}</div>
        <div class="mp-url">${modeLabel}</div>
      </div>
      <button onclick="signOut()" style="padding:6px 13px;border-radius:8px;font-size:11px;font-weight:700;background:#fef2f2;border:1px solid #fecaca;color:#dc2626;cursor:pointer;font-family:inherit">${T.so}</button>
    </div>
  </div>
  <div class="mps">
    <div class="mpl">${T.fl_lbl} · ${syncStatusHtml()}</div>
    <div class="mpc">${mobBuildLink(T)}</div>
  </div>
  <div class="mps">
    <div class="mpl">${T.app_lbl}</div>
    <button class="mp-sec-btn" onclick="closeMobPanel();openSettings()">⚙️ ${T.settings}</button>
    <button class="mp-sec-btn" onclick="closeMobPanel();openBusInfo()">🚌 ${T.bus_btn}</button>
    <button class="mp-sec-btn" onclick="closeMobPanel();openAlertModal()">🚨 ${T.rep}</button>
  </div>`;
}

function mobBuildLink(T){
  if(role==='child'){
    if(linkedParent){
      const since = currentAccount?.linkedSince ? new Date(currentAccount.linkedSince).toLocaleDateString() : '';
      return `
        <div style="display:flex;align-items:center;gap:10px;padding:11px;background:#f0fdf4;border:1px solid #16a34a;border-radius:11px;margin-bottom:10px">
          <span style="font-size:24px">✅</span>
          <div style="flex:1;min-width:0">
            <div style="font-size:13.5px;font-weight:800;color:var(--text)">${T.linked_to} <b>${linkedParent}</b></div>
            <div style="font-size:10.5px;color:var(--muted);margin-top:2px">${T.sharing_location}${since?' · '+T.since_lbl+' '+since:''}</div>
          </div>
        </div>
        <button onclick="unlinkAccount()" style="width:100%;padding:11px;border-radius:10px;font-size:12.5px;font-weight:700;background:var(--surface-2);border:1px solid var(--border);color:#dc2626;cursor:pointer;font-family:inherit">🔗 ${T.unlink}</button>`;
    }
    return `
      <div style="font-size:12px;color:var(--text-2);margin-bottom:9px;font-weight:500">${T.enter_code}</div>
      <input id="mob-ch-code" type="text" maxlength="6" placeholder="XK7P2Q"
             style="width:100%;padding:11px 12px;border:1.5px solid var(--border);border-radius:10px;font-size:18px;text-align:center;text-transform:uppercase;letter-spacing:6px;font-weight:800;color:var(--text);background:var(--surface);margin-bottom:9px;font-family:'Courier New',monospace;outline:none"/>
      <button onclick="mobChildLinkBtn()"
              style="width:100%;padding:12px;border-radius:10px;font-size:13px;font-weight:800;background:#2563eb;color:#fff;cursor:pointer;border:none;font-family:inherit;box-shadow:0 5px 16px rgba(37,99,235,.28)">${T.link_btn}</button>
      <button onclick="scanFamilyQr()"
              style="width:100%;margin-top:8px;padding:11px;border-radius:10px;font-size:12.5px;font-weight:800;background:var(--surface);border:1px solid var(--border);color:var(--blue);cursor:pointer;font-family:inherit">▣ ${T.scan_qr}</button>`;
  }
  // Parent
  if(!familyCode && currentAccount){
    if(!currentAccount.inviteCode){ currentAccount.inviteCode = genInviteCode(); upsertAcct(currentAccount); }
    familyCode = {code: currentAccount.inviteCode, exp: Number.MAX_SAFE_INTEGER};
  }
  const code = familyCode?.code || '';
  if(!code) return `<div style="color:var(--muted);font-size:12px">${T.initializing}</div>`;
  const linkedHtml = linkedChild ? `
    <div style="display:flex;align-items:center;gap:10px;padding:11px;background:#f0fdf4;border:1px solid #16a34a;border-radius:11px;margin-top:10px">
      <span style="font-size:24px">✅</span>
      <div style="flex:1;min-width:0">
        <div style="font-size:13.5px;font-weight:800;color:var(--text)">${T.linked_to} <b>${linkedChild}</b></div>
        <div style="font-size:10.5px;color:var(--muted);margin-top:2px">${T.live_tracking_active}</div>
      </div>
    </div>
    <button onclick="unlinkAccount()" style="width:100%;margin-top:8px;padding:11px;border-radius:10px;font-size:12.5px;font-weight:700;background:var(--surface-2);border:1px solid var(--border);color:#dc2626;cursor:pointer;font-family:inherit">🔗 ${T.unlink}</button>
  ` : `<div style="font-size:11px;color:var(--muted);margin-top:8px;text-align:center">${T.waiting_child}</div>`;
  return `
    <div style="font-size:11px;color:var(--muted);margin-bottom:6px;font-weight:500">${T.code_share}</div>
    <div style="font-size:26px;font-weight:900;letter-spacing:7px;text-align:center;padding:14px;border-radius:11px;background:var(--surface);border:2px dashed var(--border);color:var(--text);margin:10px 0;font-family:'Courier New',monospace">${code}</div>
    <div class="qr-card"><img src="${qrUrl(code)}" alt="${T.qr_link}"><span>${T.qr_link}</span></div>
    <div style="display:flex;gap:6px">
      <button onclick="copyCode('${code}')" style="flex:1;padding:8px;border-radius:8px;font-size:11.5px;font-weight:700;background:var(--surface);border:1px solid var(--border);cursor:pointer;color:var(--text-2);font-family:inherit">📋 ${T.copy}</button>
      <button onclick="regenInvite();setTimeout(mobRefreshPanel,300)" style="flex:1;padding:8px;border-radius:8px;font-size:11.5px;font-weight:700;background:var(--surface);border:1px solid var(--border);cursor:pointer;color:var(--text-2);font-family:inherit">🔄 ${T.new_code}</button>
    </div>
    ${linkedHtml}`;
}

function mobChildLinkBtn(){
  const v=(document.getElementById('mob-ch-code')?.value||'').trim().toUpperCase();
  if(v.length<4){toast(t().code_short);return;}
  const inp=document.getElementById('ch-code');
  if(inp) inp.value=v;
  childLink();
}

/* ── Weather panel ── */
function mobBuildWeather(T){
  const wico=document.getElementById('w-ico')?.textContent||'🌤️';
  const wtmp=document.getElementById('w-tmp')?.textContent||'—';
  const wdsc=document.getElementById('w-dsc')?.textContent||'';
  const wwnd=document.getElementById('w-wnd')?.textContent||'';
  return `
  <div style="text-align:center;padding:28px 0 36px">
    <div style="font-size:80px;margin-bottom:10px">${wico}</div>
    <div style="font-size:56px;font-weight:900;color:var(--text);margin-bottom:10px">${wtmp}</div>
    <div style="font-size:15px;color:var(--text-2);margin-bottom:5px">${wdsc}</div>
    <div style="font-size:13px;color:var(--muted)">${wwnd}</div>
  </div>`;
}

/* Hook into existing functions to keep mobile in sync */
const _origFetchWeather=fetchWeather;
fetchWeather=async function(){
  await _origFetchWeather.apply(this,arguments);
  if(isMob()) setTimeout(mobSyncWeather,200);
};

window.addEventListener('resize',()=>{
  if(isMob()&&document.getElementById('s-app').classList.contains('on')){
    map.invalidateSize();
  }
});
