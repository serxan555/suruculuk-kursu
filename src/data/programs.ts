import type { Program } from '../types';

const pendingFacts = [
  { label: 'Kateqoriya', value: 'Məlumat əlavə olunacaq', pending: true },
  { label: 'Dərs müddəti', value: 'Məlumat əlavə olunacaq', pending: true },
  { label: 'Qiymət', value: 'Məlumat əlavə olunacaq', pending: true },
];

export const programs: Program[] = [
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
    facts: pendingFacts,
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
    facts: pendingFacts,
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
    facts: pendingFacts,
  },
];

export const programFaq = [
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
];
