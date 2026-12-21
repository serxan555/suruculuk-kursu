import type { ExamQuestion } from '../types';

export const EXAM_DURATION_SECONDS = 10 * 60;

export const examDisclaimer =
  'Bu testdəki suallar yalnız nümunə xarakteri daşıyır və rəsmi imtahan bankı deyil. Dəqiq və aktual imtahan materialları üçün rəsmi mənbələrə müraciət edin.';

export const examQuestions: ExamQuestion[] = [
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
];
