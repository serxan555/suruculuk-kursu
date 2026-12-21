import {
  BookOpenCheck,
  Check,
  Compass,
  HeartHandshake,
  MessageSquareText,
  Route,
  Target,
} from 'lucide-react';
import { CtaBand } from '../components/common/CtaBand';
import { PageContainer } from '../components/common/PageContainer';
import { SectionTitle } from '../components/common/SectionTitle';
import { PageHero } from '../components/layout/PageHero';
import { assetPath } from '../utils/assetPath';

const introPoints = [
  'Nəzəriyyə və praktikanın əlaqələndirilməsi',
  'Tələbənin tempinə uyğun izah və təkrar',
  'Səhvin səbəbi üzərində işləyən əks-əlaqə',
];

const reasons = [
  {
    number: '01',
    icon: HeartHandshake,
    title: 'Fərdi yanaşma',
    text: 'Hər tələbənin başlanğıc səviyyəsi və öyrənmə tempi fərqlidir. Dərslər buna uyğun planlanır.',
  },
  {
    number: '02',
    icon: Route,
    title: 'Praktiki yönümlü təlim',
    text: 'Nəzəri qaydalar konkret yol situasiyaları ilə izah olunur və sükan arxasında tətbiq edilir.',
  },
  {
    number: '03',
    icon: BookOpenCheck,
    title: 'Təcrübəli təlimçilər',
    text: 'Təlimçilər biliyi aydın çatdırmağa, təkrarı faydalı etməyə və tələbəni dinləməyə diqqət yetirir.',
  },
  {
    number: '04',
    icon: MessageSquareText,
    title: 'Şəffaf ünsiyyət',
    text: 'Səhvlər qınamadan təhlil edilir; növbəti dərsin hədəfi aydın müəyyənləşdirilir.',
  },
];

const learningCycle = ['Anlama', 'Təkrar', 'Tətbiq', 'Qiymətləndirmə'];

export default function AboutPage() {
  return (
    <div className="page-enter">
      <PageHero
        eyebrow="Kurs haqqında"
        currentLabel="Kurs haqqında"
        title="SS.555 – Güvənli sürücülüyün ünvanı"
        description="SS.555-də məqsəd sadəcə imtahandan keçmək deyil — yolda güvənlə, düzgün qərar verərək sürməyi öyrətməkdir."
        index="01"
        icon={Compass}
      />

      {/* Biz kimik */}
      <section className="relative overflow-hidden bg-white py-20 lg:py-28">
        <PageContainer>
          <div className="grid items-center gap-14 lg:grid-cols-[0.96fr_1.04fr] lg:gap-16 xl:gap-20">
            <div className="relative mx-auto w-full max-w-[560px] lg:mx-0">
              <div
                className="pointer-events-none absolute -right-5 -top-5 size-36 rounded-full border-[18px] border-neon-500/25"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2rem] bg-navy-100 shadow-card">
                <img
                  src={assetPath('/images/driver-pov.webp')}
                  alt="Sürücü oturacağından idarəetmə panelinin görünüşü — illüstrativ görüntü"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3.15] w-full object-cover"
                />
                <span className="absolute left-5 top-5 rounded-full bg-navy-950/60 px-3 py-1.5 text-[0.63rem] font-bold uppercase tracking-[0.12em] text-white/85 backdrop-blur-sm">
                  İllüstrativ görüntü
                </span>
              </div>
              <div className="absolute -bottom-10 right-1 hidden w-[210px] overflow-hidden rounded-[1.5rem] border-[6px] border-white bg-navy-100 shadow-lift sm:block lg:-right-8 lg:w-[228px]">
                <img
                  src={assetPath('/images/classroom-portrait.webp')}
                  alt="Təlim zalında sıralanmış stullar — illüstrativ görüntü"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div
                className="pointer-events-none absolute -bottom-5 -left-3 -z-10 h-40 w-40 rounded-full bg-neon-100 blur-2xl"
                aria-hidden="true"
              />
            </div>

            <div>
              <SectionTitle
                eyebrow="Biz kimik?"
                title={
                  <>
                    Güvənli sürücülüyün təməli{' '}
                    <span className="text-navy-700">doğru təhsildən</span> başlayır.
                  </>
                }
              />
              <div className="mt-6 space-y-4 text-[0.98rem] leading-7 text-muted sm:text-[1.02rem] sm:leading-8">
                <p>
                  SS.555 Sürücülük Dərsləri sürücülüyə hazırlığı ayrı-ayrı mövzular toplusu kimi
                  deyil, bir-birini tamamlayan vahid proses kimi qurur. Məqsədimiz tələbənin
                  imtahanda deyil, real yolda da güvənlə hərəkət edə bilməsidir.
                </p>
                <p>
                  Bu yanaşmada nəzəri hazırlıq qaydaları anlamağa, praktiki sürüş avtomobilə inamı
                  artırmağa, imtahana hazırlıq isə bilik və bacarığı yoxlamağa kömək edir.
                </p>
              </div>

              <ul className="mt-7 space-y-3.5">
                {introPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[0.92rem] font-semibold leading-6 text-navy-900"
                  >
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-neon-500 text-navy-950">
                      <Check className="size-3.5" strokeWidth={2.8} aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-2xl border border-navy-900/[0.07] bg-surface p-5">
                <p className="font-display text-[0.96rem] font-extrabold text-navy-950">
                  Bir məqsəd, üç mərhələ.
                </p>
                <p className="mt-1.5 text-[0.86rem] leading-6 text-muted">
                  Nəzəri hazırlıq, praktiki sürücülük və imtahana hazırlıq bir-birini tamamlayan
                  vahid təlim yoludur.
                </p>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Missiya və fəlsəfə */}
      <section className="bg-surface py-20 lg:py-28">
        <PageContainer>
          <SectionTitle
            eyebrow="Missiya və fəlsəfə"
            title={
              <>
                Təlimin mərkəzində{' '}
                <span className="text-navy-700">insan və təhlükəsizlik</span> dayanır.
              </>
            }
            description="Qaydaları yalnız yadda saxlamağı deyil, onların arxasındakı məntiqi anlamağı vacib hesab edirik."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-2 lg:gap-6">
            <article
              data-surface="dark"
              className="navy-backdrop relative isolate overflow-hidden rounded-[2rem] p-7 text-white shadow-card sm:p-9 lg:p-10"
            >
              <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
              <span
                className="text-stroke-white pointer-events-none absolute -right-2 -top-5 font-display text-[8rem] font-extrabold leading-none tracking-[-0.08em] sm:text-[10rem]"
                aria-hidden="true"
              >
                01
              </span>
              <div className="relative z-10">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-neon-500 text-navy-950">
                  <Target className="size-6" strokeWidth={2} aria-hidden="true" />
                </span>
                <p className="mt-7 text-[0.69rem] font-extrabold uppercase tracking-[0.17em] text-neon-300">
                  Missiyamız
                </p>
                <h3 className="mt-3 font-display text-[1.85rem] font-extrabold leading-[1.15] tracking-[-0.035em] text-white sm:text-[2.15rem]">
                  Hər tələbə öz tempində, təhlükəsizliyə əsaslanan sürücü olsun.
                </h3>
                <p className="mt-4 max-w-[520px] text-[0.96rem] leading-7 text-navy-100/80">
                  SS.555-də hər tələbənin öz tempində irəlilədiyi, sual verməkdən çəkinmədiyi və
                  öyrəndiyini real yolda tətbiq etdiyi təlim mühiti yaratmaq istəyirik.
                </p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {['Diqqət', 'Təhlükəsizlik', 'Məsuliyyət'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-[0.75rem] font-bold text-white/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>

            <article className="relative overflow-hidden rounded-[2rem] border border-navy-900/[0.07] bg-white p-7 shadow-soft sm:p-9 lg:p-10">
              <span
                className="text-stroke-navy pointer-events-none absolute -right-2 -top-5 font-display text-[8rem] font-extrabold leading-none tracking-[-0.08em] sm:text-[10rem]"
                aria-hidden="true"
              >
                02
              </span>
              <div className="relative z-10">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-navy-50 text-navy-900">
                  <Compass className="size-6" strokeWidth={2} aria-hidden="true" />
                </span>
                <p className="mt-7 text-[0.69rem] font-extrabold uppercase tracking-[0.17em] text-navy-700">
                  Tədris fəlsəfəmiz
                </p>
                <h3 className="mt-3 font-display text-[1.85rem] font-extrabold leading-[1.15] tracking-[-0.035em] text-navy-950 sm:text-[2.15rem]">
                  Anlamaq, təkrar etmək və real yolda tətbiq etmək.
                </h3>
                <p className="mt-4 text-[0.96rem] leading-7 text-muted">
                  Bilik əzbərləmə ilə deyil, anlama ilə başlayır. Nəzəriyyəni qısa izahlarla
                  mənimsədir, praktikada təkrar edir və səhvləri birlikdə təhlil edirik.
                </p>
                <ol className="mt-7 grid gap-2.5 sm:grid-cols-2">
                  {learningCycle.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-center gap-2.5 rounded-xl bg-surface px-3.5 py-3 text-[0.84rem] font-bold text-navy-900"
                    >
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-navy-950 font-display text-[0.66rem] font-extrabold text-neon-400">
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          </div>
        </PageContainer>
      </section>

      {/* Niyə SS.555 */}
      <section className="bg-white py-20 lg:py-28">
        <PageContainer>
          <div className="grid gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16 xl:gap-20">
            <div>
              <SectionTitle
                eyebrow="Niyə SS.555?"
                title={
                  <>
                    Seçiminizi sadə və aydın{' '}
                    <span className="text-navy-700">prinsiplərlə</span> əsaslandırırıq.
                  </>
                }
                description="Təlimin keyfiyyəti tələbənin nə qədər tez imtahana buraxılması ilə deyil, yolda nə qədər düzgün qərar verməsi ilə ölçülür."
              />
              <div className="mt-8 overflow-hidden rounded-[1.75rem] border border-navy-900/[0.07] bg-surface">
                <img
                  src={assetPath('/images/steering-portrait.webp')}
                  alt="Sükan üzərində iki əl — illüstrativ görüntü"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <ul className="divide-y divide-navy-900/[0.08] border-y border-navy-900/[0.08]">
              {reasons.map((reason) => {
                const Icon = reason.icon;
                return (
                  <li key={reason.number} className="group flex gap-5 py-6 first:pt-6 sm:gap-6 sm:py-7">
                    <span className="font-display text-[0.78rem] font-extrabold tabular-nums tracking-[0.08em] text-navy-500">
                      {reason.number}
                    </span>
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-navy-50 text-navy-900 transition duration-300 group-hover:bg-neon-500 group-hover:text-navy-950">
                      <Icon className="size-[23px]" strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-[1.18rem] font-extrabold tracking-[-0.025em] text-navy-950 sm:text-[1.3rem]">
                        {reason.title}
                      </h3>
                      <p className="mt-2 max-w-[560px] text-[0.92rem] leading-7 text-muted">
                        {reason.text}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </PageContainer>
      </section>

      {/* Fərdi yanaşma və metodika */}
      <section className="bg-surface py-20 lg:py-28">
        <PageContainer>
          <SectionTitle
            align="center"
            eyebrow="Tədris yanaşması"
            title={
              <>
                Fərdi temp. Aydın metodika.{' '}
                <span className="text-navy-700">Real tətbiq.</span>
              </>
            }
            description="Proqram eynidir, lakin yol hər kəs üçün fərqli görünür. Buna görə izahı və təkrarı tələbənin ehtiyacına uyğunlaşdırırıq."
          />

          <div className="mt-12 space-y-16 lg:mt-16 lg:space-y-24">
            <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-16 xl:gap-20">
              <div className="relative overflow-hidden rounded-[2rem] bg-white shadow-card">
                <img
                  src={assetPath('/images/planning.webp')}
                  alt="Fərdi təlim planı quran tələbə — illüstrativ görüntü"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
                <span className="absolute left-5 top-5 rounded-full bg-navy-950/60 px-3 py-1.5 text-[0.63rem] font-bold uppercase tracking-[0.12em] text-white/85 backdrop-blur-sm">
                  İllüstrativ görüntü
                </span>
              </div>
              <div>
                <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-navy-700">
                  01 · Fərdi yanaşma
                </p>
                <h3 className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.55rem)] font-extrabold leading-[1.12] tracking-[-0.035em] text-navy-950">
                  Sizin tempiniz, sizin planınız.
                </h3>
                <p className="mt-4 text-[0.98rem] leading-7 text-muted sm:text-[1.02rem] sm:leading-8">
                  Hər tələbə fərqli nöqtədən başlayır. Buna görə ilk növbədə hazırlıq səviyyəsini
                  anlamağa, güclü tərəfləri qoruyub çətinlik yaradan mövzuları məqsədli şəkildə
                  işləməyə diqqət yetiririk.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    'Başlanğıc səviyyənin aydın qiymətləndirilməsi',
                    'Tələbənin tempinə uyğun təkrar və izah',
                    'Hər dərs üçün kiçik və ölçülə bilən hədəflər',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[0.92rem] font-semibold leading-6 text-navy-900">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-neon-500 text-navy-950">
                        <Check className="size-3" strokeWidth={2.8} aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-16 xl:gap-20">
              <div className="order-2 lg:order-1">
                <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-navy-700">
                  02 · Müasir metodika
                </p>
                <h3 className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.55rem)] font-extrabold leading-[1.12] tracking-[-0.035em] text-navy-950">
                  Anlamaq → tətbiq etmək → qiymətləndirmək.
                </h3>
                <p className="mt-4 text-[0.98rem] leading-7 text-muted sm:text-[1.02rem] sm:leading-8">
                  Tədrisi üç sadə sual ətrafında qururuq: Nəyi öyrənirəm? Bunu yolda necə tətbiq
                  edirəm? Səhvimi necə düzəldirəm? Cavablar dərsin strukturunu müəyyən edir.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    'Nəzəriyyə ilə real yol situasiyaları arasında əlaqə',
                    'Sxemlər və addım-addım izahla möhkəmləndirilən anlayışlar',
                    'Səhvin təhlili və növbəti cəhd üçün aydın düzəliş planı',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[0.92rem] font-semibold leading-6 text-navy-900">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-neon-500 text-navy-950">
                        <Check className="size-3" strokeWidth={2.8} aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative order-1 overflow-hidden rounded-[2rem] bg-white shadow-card lg:order-2">
                <img
                  src={assetPath('/images/learning-class.webp')}
                  alt="Müzakirə aparılan təlim mühiti — illüstrativ görüntü"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
                <span className="absolute left-5 top-5 rounded-full bg-navy-950/60 px-3 py-1.5 text-[0.63rem] font-bold uppercase tracking-[0.12em] text-white/85 backdrop-blur-sm">
                  İllüstrativ görüntü
                </span>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Təhsil mühiti */}
      <section data-surface="dark" className="navy-backdrop relative overflow-hidden py-20 text-white lg:py-28">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <PageContainer className="relative z-10">
          <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-16">
            <div>
              <SectionTitle
                tone="dark"
                eyebrow="Təhsil mühiti"
                title={
                  <>
                    Sakit, diqqətli və{' '}
                    <span className="text-neon-400">təkrarı təşviq edən</span> mühit.
                  </>
                }
                description="Nəzəri dərslərdən praktiki məşğələlərə qədər hər mərhələdə sual vermək, səhvi təhlil etmək və yenidən cəhd etmək üçün rahat şərait yaradırıq."
              />
              <ul className="mt-7 space-y-3">
                {[
                  'Dialoq əsaslı nəzəri izahlar',
                  'Addım-addım praktiki məşqlər',
                  'Səhvlərin birlikdə təhlili',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[0.92rem] font-semibold text-white/85">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-neon-500 text-navy-950">
                      <Check className="size-3.5" strokeWidth={2.8} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-8 max-w-[420px] text-[0.78rem] leading-6 text-white/60">
                Bu bölmədəki fotoşəkillər tədris mühitini təsvir edən illüstrativ görüntülərdir.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <figure className="relative col-span-2 overflow-hidden rounded-[1.75rem] bg-navy-800">
                <img
                  src={assetPath('/images/learning-class.webp')}
                  alt="Qrup şəklində təlim prosesi — illüstrativ görüntü"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/8] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" aria-hidden="true" />
                <span className="absolute bottom-4 left-4 font-display text-sm font-bold text-white">
                  Nəzəri müzakirə
                </span>
              </figure>
              <figure className="relative overflow-hidden rounded-[1.5rem] bg-navy-800">
                <img
                  src={assetPath('/images/theory-classroom.webp')}
                  alt="Təlim zalında sıralanmış stullar — illüstrativ görüntü"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/65 to-transparent" aria-hidden="true" />
                <span className="absolute bottom-4 left-4 font-display text-sm font-bold text-white">
                  Dərs məkanı
                </span>
              </figure>
              <figure className="relative overflow-hidden rounded-[1.5rem] bg-navy-800">
                <img
                  src={assetPath('/images/driving-student.webp')}
                  alt="Sükan arxasında gülümsəyən kursant — illüstrativ görüntü"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/65 to-transparent" aria-hidden="true" />
                <span className="absolute bottom-4 left-4 font-display text-sm font-bold text-white">
                  Praktik inam
                </span>
              </figure>
            </div>
          </div>
        </PageContainer>
      </section>

      <CtaBand className="bg-surface py-20 lg:py-24" />
    </div>
  );
}
