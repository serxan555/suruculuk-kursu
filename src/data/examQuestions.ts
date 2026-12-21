import type { Locale } from '../i18n/routing';
import type { ExamQuestion } from '../types';

export const EXAM_DURATION_SECONDS = 10 * 60;

export const examQuestions: Record<Locale, ExamQuestion[]> = {
  az: [
  {
    id: 'demo-01',
    category: 'Yol hərəkəti qaydaları',
    prompt: 'Qırmızı işıqfor siqnalı yandıqda sürücü nə etməlidir?',
    options: [
      'Dayanma xəttinə və ya piyada keçidinə çatmamış tam dayanmalıdır',
      'Yalnız digər avtomobillər varsa dayanmalıdır',
      'Yavaşlayaraq hərəkəti davam etdirməlidir',
      'Siqnalı nəzərə almadan sağa dönə bilər',
    ],
    correctIndex: 0,
    explanation:
      'Qırmızı işıq hərəkətin qadağan olduğunu bildirir. Sürücü dayanma xəttinin qarşısında, o olmadıqda isə piyada keçidinin qarşısında tam dayanmalıdır.',
  },
  {
    id: 'demo-02',
    category: 'Yol nişanları',
    prompt: '“Dayan” nişanı sürücüdən nə tələb edir?',
    options: [
      'Yalnız sürəti azaltmağı',
      'Tam dayanıb yol verməyi',
      'Yalnız piyadalara yol verməyi',
      'Hərəkəti dəyişmədən davam etdirməyi',
    ],
    correctIndex: 1,
    explanation:
      'Bu nişan məcburi tam dayanmağı və digər hərəkət iştirakçılarına yol verməyi tələb edir.',
  },
  {
    id: 'demo-03',
    category: 'Yol hərəkəti təhlükəsizliyi',
    prompt: 'Yağışlı havada təhlükəsizlik məsafəsi ilə bağlı hansı davranış doğrudur?',
    options: [
      'Məsafəni qısaltmaq lazımdır',
      'Məsafəni dəyişməmək lazımdır',
      'Məsafəni artırmaq lazımdır',
      'Məsafə yalnız gecə vaxtı vacibdir',
    ],
    correctIndex: 2,
    explanation:
      'Islak yolda əyləc məsafəsi uzanır, ona görə qabaqdakı nəqliyyatdan təhlükəsiz məsafə artırılmalıdır.',
  },
  {
    id: 'demo-04',
    category: 'Piyada hərəkəti',
    prompt: 'Piyada keçidinə yaxınlaşan sürücü nə etməlidir?',
    options: [
      'Sürəti artırıb keçidi tez keçməlidir',
      'Siqnal verib piyadanın keçməsini gözləməlidir',
      'Yavaşımalı və piyadalara yol verməyə hazır olmalıdır',
      'Yalnız dayanma xəttində dayanmalıdır',
    ],
    correctIndex: 2,
    explanation:
      'Piyada keçidinə yaxınlaşarkən sürət azaldılmalı və keçidə daxil olan və ya keçmək istəyən piyadalara yol verilməlidir.',
  },
  {
    id: 'demo-05',
    category: 'Yol hərəkəti təhlükəsizliyi',
    prompt: 'Təhlükəsizlik kəməri ilə bağlı hansı fikir doğrudur?',
    options: [
      'Kəmər yalnız uzun səfərlərdə bağlanmalıdır',
      'Kəmər yalnız ön oturacaqdakılar üçün nəzərdə tutulub',
      'Kəmər hər səfərdən əvvəl bağlanmalıdır',
      'Şəhərdaxili yollarda kəmər vacib deyil',
    ],
    correctIndex: 2,
    explanation:
      'Təhlükəsizlik kəməri hər səfərdə, həm ön, həm də arxa oturacaqda bağlanmalıdır.',
  },
  {
    id: 'demo-06',
    category: 'Manövrlər',
    prompt: 'Görünüşü məhdud olan döngədə ötmə ilə bağlı hansı fikir doğrudur?',
    options: [
      'Ötmə qadağandır və ciddi təhlükə yaradır',
      'Sürəti artırmaq kifayətdir',
      'Yalnız zolaq xəttini kəsməmək lazımdır',
      'Qarşıdan gələn nəqliyyat yoxdursa, həmişə icazəlidir',
    ],
    correctIndex: 0,
    explanation:
      'Görünüşün məhdud olduğu döngələrdə və digər təhlükəli yerlərdə ötmə qadağandır.',
  },
  {
    id: 'demo-07',
    category: 'Avtomobilin idarə edilməsi',
    prompt: 'Tormoz işıqları nə vaxt yanmalıdır?',
    options: [
      'Yalnız tam dayanarkən',
      'Yavaşlama və ya dayanma zamanı',
      'Yalnız geriyə hərəkət edərkən',
      'Yalnız yağışlı havada',
    ],
    correctIndex: 1,
    explanation:
      'Tormoz işıqları arxadakı sürücüləri yavaşlama və ya dayanma barədə xəbərdar etməlidir, bu məqsədlə işlək olmalıdır.',
  },
  {
    id: 'demo-08',
    category: 'Prioritet qaydaları',
    prompt: 'Tənzimləyicinin hərəkətləri işıqforun siqnalına ziddirsə, sürücü nəyə əsaslanmalıdır?',
    options: [
      'İşıqforun yaşıl siqnalına',
      'Tənzimləyicinin siqnalına',
      'Qarşıdakı nəqliyyatın hərəkətinə',
      'Yalnız yol nişanlarının göstərişinə',
    ],
    correctIndex: 1,
    explanation:
      'Tənzimləyicinin siqnalı işıqforun və yol nişanlarının göstərişindən daha çox üstünlüyə malikdir.',
  },
  {
    id: 'demo-09',
    category: 'Yol hərəkəti təhlükəsizliyi',
    prompt: 'Sürücü sükan arxasında mobil telefondan istifadə etmək istəyirsə, ən təhlükəsiz yol hansıdır?',
    options: [
      'Telefonu eyni vaxtda əldə saxlamaq',
      'Yalnız qısa zənglərə cavab vermək',
      'Təhlükəsiz yerdə dayanıb telefondan istifadə etmək',
      'Sürəti azaldıb ekrana baxmaq',
    ],
    correctIndex: 2,
    explanation:
      'Diqqətin telefonla yayındırılması reaksiya vaxtını artırır. Telefondan istifadə üçün təhlükəsiz dayanacaq seçilməlidir.',
  },
  {
    id: 'demo-10',
    category: 'Yol hərəkəti təhlükəsizliyi',
    prompt:
      'Təcili yardım avtomobili yanıb-sönən işıq və xüsusi səs siqnalı ilə yaxınlaşırsa, sürücü nə etməlidir?',
    options: [
      'Hərəkəti sürətləndirməlidir',
      'Yol verməli və təhlükəsiz manevr üçün şərait yaratmalıdır',
      'Yalnız qarşı zolağa keçməlidir',
      'Heç nə etməməlidir, çünki üstünlük yoxdur',
    ],
    correctIndex: 1,
    explanation:
      'Xüsusi siqnallı əməliyyat avtomobilinə yol verilməli, təhlükəsizlik qaydalarına riayət etməklə hərəkətinə mane olunmamalıdır.',
  },
  ],
  ru: [
    {
      id: 'demo-01',
      category: 'Правила дорожного движения',
      prompt: 'Что должен сделать водитель при красном сигнале светофора?',
      options: [
        'Полностью остановиться перед стоп-линией или пешеходным переходом',
        'Остановиться только при наличии других автомобилей',
        'Замедлиться и продолжить движение',
        'Повернуть направо, не обращая внимания на сигнал',
      ],
      correctIndex: 0,
      explanation:
        'Красный сигнал запрещает движение. Водитель должен полностью остановиться перед стоп-линией, а при её отсутствии — перед пешеходным переходом.',
    },
    {
      id: 'demo-02',
      category: 'Дорожные знаки',
      prompt: 'Что знак «Стоп» требует от водителя?',
      options: [
        'Только снизить скорость',
        'Полностью остановиться и уступить дорогу',
        'Уступить дорогу только пешеходам',
        'Продолжить движение, не меняя его',
      ],
      correctIndex: 1,
      explanation:
        'Этот знак требует обязательной полной остановки и уступки дороги другим участникам движения.',
    },
    {
      id: 'demo-03',
      category: 'Безопасность дорожного движения',
      prompt: 'Какое поведение правильно в отношении безопасной дистанции в дождливую погоду?',
      options: [
        'Дистанцию нужно сократить',
        'Дистанцию нужно оставить прежней',
        'Дистанцию нужно увеличить',
        'Дистанция важна только ночью',
      ],
      correctIndex: 2,
      explanation:
        'На мокрой дороге тормозной путь увеличивается, поэтому безопасную дистанцию до впереди идущего транспорта нужно увеличить.',
    },
    {
      id: 'demo-04',
      category: 'Движение пешеходов',
      prompt: 'Что должен сделать водитель, приближаясь к пешеходному переходу?',
      options: [
        'Увеличить скорость и быстро проехать переход',
        'Подать сигнал и ждать, пока пешеход перейдёт',
        'Замедлиться и быть готовым уступить дорогу пешеходам',
        'Остановиться только на стоп-линии',
      ],
      correctIndex: 2,
      explanation:
        'Приближаясь к пешеходному переходу, следует снизить скорость и уступить дорогу пешеходам, которые вступили на переход или собираются перейти дорогу.',
    },
    {
      id: 'demo-05',
      category: 'Безопасность дорожного движения',
      prompt: 'Какое утверждение о ремне безопасности верно?',
      options: [
        'Ремень нужно пристёгивать только в дальних поездках',
        'Ремень предназначен только для передних сидений',
        'Ремень нужно пристёгивать перед каждой поездкой',
        'В черте города ремень не важен',
      ],
      correctIndex: 2,
      explanation:
        'Ремень безопасности нужно пристёгивать в каждой поездке — как на переднем, так и на заднем сиденье.',
    },
    {
      id: 'demo-06',
      category: 'Манёвры',
      prompt: 'Какое утверждение об обгоне на повороте с ограниченной видимостью верно?',
      options: [
        'Обгон запрещён и представляет серьёзную опасность',
        'Достаточно увеличить скорость',
        'Нужно только не пересекать сплошную линию',
        'Он всегда разрешён, если нет встречного транспорта',
      ],
      correctIndex: 0,
      explanation:
        'На поворотах с ограниченной видимостью и в других опасных местах обгон запрещён.',
    },
    {
      id: 'demo-07',
      category: 'Управление автомобилем',
      prompt: 'Когда должны загораться стоп-сигналы?',
      options: [
        'Только при полной остановке',
        'При замедлении или остановке',
        'Только при движении задним ходом',
        'Только в дождливую погоду',
      ],
      correctIndex: 1,
      explanation:
        'Стоп-сигналы должны предупреждать водителей сзади о замедлении или остановке, поэтому они должны быть исправны.',
    },
    {
      id: 'demo-08',
      category: 'Правила приоритета',
      prompt:
        'Если действия регулировщика противоречат сигналу светофора, чем должен руководствоваться водитель?',
      options: [
        'Зелёным сигналом светофора',
        'Сигналом регулировщика',
        'Движением встречного транспорта',
        'Только указаниями дорожных знаков',
      ],
      correctIndex: 1,
      explanation:
        'Сигнал регулировщика имеет преимущество перед показаниями светофора и дорожными знаками.',
    },
    {
      id: 'demo-09',
      category: 'Безопасность дорожного движения',
      prompt: 'Как безопаснее всего воспользоваться мобильным телефоном водителю?',
      options: [
        'Держать телефон в руке одновременно с управлением',
        'Отвечать только на короткие звонки',
        'Остановиться в безопасном месте и воспользоваться телефоном',
        'Снизить скорость и смотреть на экран',
      ],
      correctIndex: 2,
      explanation:
        'Разговор по телефону отвлекает внимание и увеличивает время реакции. Для использования телефона нужно выбрать безопасное место для остановки.',
    },
    {
      id: 'demo-10',
      category: 'Безопасность дорожного движения',
      prompt:
        'Что должен сделать водитель, если приближается автомобиль скорой помощи с проблесковыми маячками и специальным звуковым сигналом?',
      options: [
        'Ускорить движение',
        'Уступить дорогу и создать условия для безопасного манёвра',
        'Перестроиться только на встречную полосу',
        'Ничего не делать, поскольку преимущества нет',
      ],
      correctIndex: 1,
      explanation:
        'Нужно уступить дорогу оперативному автомобилю со специальными сигналами и, соблюдая правила безопасности, не мешать его движению.',
    },
  ],
};
