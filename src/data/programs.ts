import type { Locale } from '../i18n/routing';
import type { Program } from '../types';

const pendingFacts = {
  az: [
    { label: 'Kateqoriya', value: 'Məlumat əlavə olunacaq', pending: true },
    { label: 'Dərs müddəti', value: 'Məlumat əlavə olunacaq', pending: true },
    { label: 'Qiymət', value: 'Məlumat əlavə olunacaq', pending: true },
  ],
  ru: [
    { label: 'Категория', value: 'Информация будет добавлена', pending: true },
    { label: 'Продолжительность занятий', value: 'Информация будет добавлена', pending: true },
    { label: 'Цена', value: 'Информация будет добавлена', pending: true },
  ],
};

export const programs: Record<Locale, Program[]> = {
  az: [
    {
      id: 'nazari-hazirliq',
      number: '01',
      label: 'Nəzəri hazırlıq',
      heading: 'Yolu tanı, qaydaları anla.',
      description:
        'Nəzəri hazırlıq yalnız sualları əzbərləmək deyil. Məqsəd yol hərəkəti qaydalarını anlamaq, situasiyanı düzgün oxumaq və təhlükəsiz qərar verməkdir.',
      topics: [
        {
          title: 'Yol hərəkəti qaydaları',
          description: 'Ümumi müddəalar, sürücünün vəzifələri və prioritet qaydaları.',
        },
        {
          title: 'Yol nişanları',
          description: 'Nişanların qrupları, işarələr və məlumat lövhələri.',
        },
        {
          title: 'Yol hərəkəti təhlükəsizliyi',
          description: 'Təhlükəsiz məsafə, sürət seçimi və risklərin qiymətləndirilməsi.',
        },
        {
          title: 'İmtahan suallarına hazırlıq',
          description: 'Mövzular üzrə təkrar və sual formatı ilə tanışlıq.',
        },
      ],
      image: '/images/theory-classroom.webp',
      imageAlt: 'Təlim zalında sıralanmış stullar — illüstrativ görüntü',
      courseValue: 'nazari-hazirliq',
      facts: pendingFacts.az,
    },
    {
      id: 'praktiki-surus',
      number: '02',
      label: 'Praktiki sürücülük',
      heading: 'Sükan arxasında inam qazan.',
      description:
        'Praktiki sürüş addım-addım qurulur: avtomobillə ilk tanışlıqdan şəhər hərəkətinə və müstəqil manevrlərə qədər hər mərhələ məqsədli şəkildə məşq edilir.',
      topics: [
        {
          title: 'Avtomobillə ilkin tanışlıq',
          description: 'İdarəetmə orqanları, oturacaq və güzgü tənzimləmələri.',
        },
        {
          title: 'Avtomobilin idarə edilməsi',
          description: 'Yavaş sürətdə qalxma, dayanma və manevr əsasları.',
        },
        {
          title: 'Şəhər daxilində sürmə',
          description: 'Hərəkət zolaqları, kəsişmələr və məhdudiyyətlərə riayət.',
        },
        {
          title: 'Parklanma',
          description: 'Yan və paralel parklanmanın mərhələli məşqi.',
        },
        {
          title: 'Real yol şəraitində təcrübə',
          description: 'Fərqli situasiyalarda qərarvermə və diqqətin paylanması.',
        },
      ],
      image: '/images/practical-steering.webp',
      imageAlt: 'Sükan üzərində iki əl — illüstrativ görüntü',
      courseValue: 'praktiki-surus',
      facts: pendingFacts.az,
    },
    {
      id: 'imtahana-hazirliq',
      number: '03',
      label: 'İmtahana hazırlıq',
      heading: 'İmtahana hazır, qərar verməyə əmin.',
      description:
        'İmtahana hazırlıq mərhələsində biliklər sistemləşdirilir, praktiki bacarıqlar möhkəmləndirilir və buraxılan səhvlərin səbəbləri üzərində işlənilir.',
      topics: [
        {
          title: 'Nəzəri imtahan hazırlığı',
          description: 'Qaydalar və nişanlar üzrə sistemli təkrar.',
        },
        {
          title: 'Praktiki imtahan hazırlığı',
          description: 'Praktiki tapşırıqların və manevrlərin ardıcıl məşqi.',
        },
        {
          title: 'Səhvlərin təhlili',
          description: 'Səhvin səbəbi və növbəti cəhddə düzəliş planı.',
        },
      ],
      image: '/images/exam-prep.webp',
      imageAlt: 'Üzərində “TO DO” yazılmış planşet — illüstrativ görüntü',
      courseValue: 'imtahana-hazirliq',
      facts: pendingFacts.az,
    },
  ],
  ru: [
    {
      id: 'nazari-hazirliq',
      number: '01',
      label: 'Теоретическая подготовка',
      heading: 'Знай дорогу, понимай правила.',
      description:
        'Теоретическая подготовка — это не только заучивание вопросов. Цель — понимать правила дорожного движения, правильно читать ситуацию и принимать безопасные решения.',
      topics: [
        {
          title: 'Правила дорожного движения',
          description: 'Общие положения, обязанности водителя и правила приоритета.',
        },
        {
          title: 'Дорожные знаки',
          description: 'Группы знаков, дорожная разметка и информационные табло.',
        },
        {
          title: 'Безопасность дорожного движения',
          description: 'Безопасная дистанция, выбор скорости и оценка рисков.',
        },
        {
          title: 'Подготовка к экзаменационным вопросам',
          description: 'Повторение по темам и знакомство с форматом вопросов.',
        },
      ],
      image: '/images/theory-classroom.webp',
      imageAlt: 'Ряды стульев в учебном зале — иллюстративное изображение',
      courseValue: 'nazari-hazirliq',
      facts: pendingFacts.ru,
    },
    {
      id: 'praktiki-surus',
      number: '02',
      label: 'Практическое вождение',
      heading: 'Обрети уверенность за рулём.',
      description:
        'Практическое вождение строится пошагово: от первого знакомства с автомобилем до городского движения и самостоятельных манёвров — каждый этап отрабатывается целенаправленно.',
      topics: [
        {
          title: 'Первое знакомство с автомобилем',
          description: 'Органы управления, регулировка сиденья и зеркал.',
        },
        {
          title: 'Управление автомобилем',
          description: 'Трогание с места на малой скорости, остановка и основы манёвров.',
        },
        {
          title: 'Вождение в городе',
          description: 'Полосы движения, перекрёстки и соблюдение ограничений.',
        },
        {
          title: 'Парковка',
          description: 'Поэтапная отработка боковой и параллельной парковки.',
        },
        {
          title: 'Практика в реальных дорожных условиях',
          description: 'Принятие решений и распределение внимания в разных ситуациях.',
        },
      ],
      image: '/images/practical-steering.webp',
      imageAlt: 'Две руки на руле — иллюстративное изображение',
      courseValue: 'praktiki-surus',
      facts: pendingFacts.ru,
    },
    {
      id: 'imtahana-hazirliq',
      number: '03',
      label: 'Подготовка к экзамену',
      heading: 'К экзамену готов, в решениях уверен.',
      description:
        'На этапе подготовки к экзамену знания систематизируются, практические навыки закрепляются, а причины допущенных ошибок прорабатываются.',
      topics: [
        {
          title: 'Подготовка к теоретическому экзамену',
          description: 'Систематическое повторение правил и знаков.',
        },
        {
          title: 'Подготовка к практическому экзамену',
          description: 'Последовательная отработка практических заданий и манёвров.',
        },
        {
          title: 'Анализ ошибок',
          description: 'Причина ошибки и план исправления для следующей попытки.',
        },
      ],
      image: '/images/exam-prep.webp',
      imageAlt: 'Планшет с надписью «TO DO» — иллюстративное изображение',
      courseValue: 'imtahana-hazirliq',
      facts: pendingFacts.ru,
    },
  ],
};

export const programFaq: Record<Locale, Array<{ question: string; answer: string }>> = {
  az: [
    {
      question: 'Hansı kateqoriya üzrə təlim aparılır?',
      answer:
        'Kateqoriya məlumatı rəsmi olaraq təsdiqləndikdən sonra bu səhifədə və qeydiyyat formasında göstəriləcək.',
    },
    {
      question: 'Təlim nə qədər davam edir?',
      answer:
        'Dərslərin sayı və müddəti tələbənin hazırlığına və seçdiyi proqrama görə dəyişə bilər. Dəqiq məlumat üçün bizimlə əlaqə saxlayın.',
    },
    {
      question: 'Qiymətə hansı xidmətlər daxildir?',
      answer:
        'Qiymət və paket məzmunu hələ elan olunmamışdır. Rəsmi məlumat əlavə edildikdən sonra burada qeyd olunacaq.',
    },
    {
      question: 'Onlayn imtahan rəsmi imtahandırmı?',
      answer:
        'Xeyr. Saytdakı test yalnız nümunə suallardan ibarət özünüyoxlama vasitəsidir və rəsmi imtahan bankı deyil.',
    },
  ],
  ru: [
    {
      question: 'По какой категории проводится обучение?',
      answer:
        'Информация о категории будет указана на этой странице и в форме записи после официального подтверждения.',
    },
    {
      question: 'Сколько длится обучение?',
      answer:
        'Количество и продолжительность занятий могут зависеть от подготовки ученика и выбранной программы. Для точной информации свяжитесь с нами.',
    },
    {
      question: 'Какие услуги входят в стоимость?',
      answer:
        'Цена и содержание пакетов пока не объявлены. Официальная информация появится здесь после подтверждения.',
    },
    {
      question: 'Онлайн-тест является официальным экзаменом?',
      answer:
        'Нет. Тест на сайте состоит только из примерных вопросов и предназначен для самопроверки, а не является официальным экзаменационным банком.',
    },
  ],
};
