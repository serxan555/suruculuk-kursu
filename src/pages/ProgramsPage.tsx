import { ChevronDown, Info, Route } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CtaBand } from '../components/common/CtaBand';
import { PageContainer } from '../components/common/PageContainer';
import { SectionTitle } from '../components/common/SectionTitle';
import { ProgramSection } from '../components/courses/ProgramSection';
import { PageHero } from '../components/layout/PageHero';
import { programs, programFaq } from '../data/programs';

export default function ProgramsPage() {
  return (
    <div className="page-enter">
      <PageHero
        eyebrow="Təlim proqramı"
        currentLabel="Təlim proqramı"
        title="Sürücülük təlim proqramı"
        description="Nəzəri hazırlıqdan real yol təcrübəsinə qədər mərhələli, aydın və tətbiqyönümlü proqram."
        index="02"
        icon={Route}
      />

      <section className="bg-white pb-20 pt-10 sm:pt-12 lg:pb-28 lg:pt-14">
        <PageContainer>
          <div className="flex flex-col gap-5 rounded-[1.75rem] border border-navy-900/[0.07] bg-surface p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-8">
            <div className="flex items-start gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-white text-navy-900 shadow-soft">
                <Info className="size-[19px]" strokeWidth={2} aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-[0.94rem] font-extrabold text-navy-950">
                  Proqram məlumatları haqqında
                </p>
                <p className="mt-1 max-w-[760px] text-[0.85rem] leading-6 text-muted">
                  Kateqoriya, dərs müddəti və qiymət rəsmi məlumat kimi təqdim edildikdən sonra
                  bu bölmədə əks olunacaq. Hələlik bu sahələr açıq placeholder kimi göstərilir.
                </p>
              </div>
            </div>
            <Link
              to="/elaqe?kurs=meslehet#qeydiyyat"
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-navy-900/15 bg-white px-5 py-3 text-[0.82rem] font-extrabold text-navy-950 transition hover:border-navy-900/35 hover:bg-navy-50"
            >
              Məlumatı dəqiqləşdir
            </Link>
          </div>

          <nav aria-label="Proqram mərhələləri" className="mt-10">
            <p className="mb-3 text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-muted">
              Proqrama bax
            </p>
            <div className="flex flex-wrap gap-2.5">
              {programs.map((program) => (
                <a
                  key={program.id}
                  href={`#${program.id}`}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-navy-900/10 bg-white px-4 py-2.5 text-[0.82rem] font-bold text-navy-950 transition hover:border-navy-900/30 hover:bg-surface"
                >
                  <span className="font-display text-[0.68rem] font-extrabold text-navy-500">
                    {program.number}
                  </span>
                  {program.label}
                </a>
              ))}
            </div>
          </nav>

          <div className="mt-12 space-y-20 lg:mt-16 lg:space-y-28">
            {programs.map((program, index) => (
              <ProgramSection key={program.id} program={program} reversed={index % 2 === 1} />
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="bg-surface py-20 lg:py-28">
        <PageContainer>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 xl:gap-20">
            <div>
              <SectionTitle
                eyebrow="Suallar"
                title={
                  <>
                    Proqramla bağlı{' '}
                    <span className="text-navy-700">tez-tez verilən suallar.</span>
                  </>
                }
                description="Axtardığınız cavabı tapmadınız? Müraciət formasını doldurun və ya WhatsApp ilə yazın — komandamız sizə kömək edəcək."
              />
              <Link
                to="/elaqe#qeydiyyat"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-navy-950 px-5 py-3 text-[0.84rem] font-extrabold text-white transition hover:bg-navy-800"
              >
                Sual göndər
              </Link>
            </div>

            <div className="divide-y divide-navy-900/[0.08] rounded-[2rem] border border-navy-900/[0.07] bg-white px-5 shadow-soft sm:px-7">
              {programFaq.map((item, index) => (
                <details key={item.question} className="group py-5" open={index === 0}>
                  <summary className="flex list-none items-center justify-between gap-5 rounded-lg font-display text-[0.98rem] font-extrabold leading-snug tracking-[-0.02em] text-navy-950 [&::-webkit-details-marker]:hidden sm:text-[1.05rem]">
                    {item.question}
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-navy-50 text-navy-900 transition duration-300 group-open:rotate-180 group-open:bg-neon-500">
                      <ChevronDown className="size-4" strokeWidth={2.2} aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="mt-3 max-w-[620px] pr-8 text-[0.9rem] leading-7 text-muted">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      <div className="bg-surface pb-20 pt-2 lg:pb-24">
        <CtaBand
          title="Hansı mərhələdən başlayacağınızı birlikdə müəyyənləşdirək."
          description="Qeydiyyat formasını doldurun; hazırlıq səviyyənizə uyğun başlanğıc nöqtəsini müəyyən etməkdə sizə kömək edək."
        />
      </div>
    </div>
  );
}
