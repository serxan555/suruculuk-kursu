import { BookOpenCheck, GraduationCap, HeartHandshake, Info, MessageSquareText } from 'lucide-react';
import { useCallback, useState } from 'react';
import { CtaBand } from '../components/common/CtaBand';
import { PageContainer } from '../components/common/PageContainer';
import { SectionTitle } from '../components/common/SectionTitle';
import { InstructorCard } from '../components/instructors/InstructorCard';
import { InstructorProfileDialog } from '../components/instructors/InstructorProfileDialog';
import { PageHero } from '../components/layout/PageHero';
import { instructors } from '../data/instructors';
import type { Instructor } from '../types';

const teacherQualities = [
  {
    icon: MessageSquareText,
    title: 'Aydın izah',
    text: 'Mürəkkəb qaydaları sadə dildə, konkret yol nümunələri ilə izah edir.',
  },
  {
    icon: HeartHandshake,
    title: 'Səbirli təkrar',
    text: 'Sual verməyi və yenidən cəhd etməyi təlimin təbii hissəsi hesab edir.',
  },
  {
    icon: BookOpenCheck,
    title: 'Təhlükəsizlik yönümlü yanaşma',
    text: 'Qərarın səbəbini izah edir, tələbənin müstəqilliyini tədricən artırır.',
  },
];

export default function InstructorsPage() {
  const [selectedInstructor, setSelectedInstructor] = useState<Instructor | null>(null);
  const closeDialog = useCallback(() => setSelectedInstructor(null), []);

  return (
    <div className="page-enter">
      <PageHero
        eyebrow="Təlimçilər"
        currentLabel="Təlimçilər"
        title="Peşəkar təlimçilərimiz"
        description="Hər sürücünün fərqli öyrənmə tempini nəzərə alan, təcrübəsini aydın şəkildə paylaşan təlimçi heyəti."
        index="03"
        icon={GraduationCap}
      />

      <section className="bg-white py-16 lg:py-24">
        <PageContainer>
          <div className="flex flex-col gap-4 rounded-[1.75rem] border border-navy-900/[0.07] bg-surface p-5 sm:flex-row sm:items-start sm:gap-5 sm:p-6 lg:px-8">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-white text-navy-900 shadow-soft">
              <Info className="size-[19px]" strokeWidth={2} aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-[0.96rem] font-extrabold text-navy-950">
                Təlimçi profilləri hazırlanır
              </p>
              <p className="mt-1.5 max-w-[840px] text-[0.88rem] leading-6 text-muted">
                Aşağıdakı kartlar struktur nümunəsidir. Real təlimçi adları, fotoşəkilləri,
                təcrübəsi və tədris kateqoriyaları kurs tərəfindən təsdiqləndikdən sonra dərc
                olunacaq. Uydurma ad, təcrübə və ya vəzifə göstərilmir.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-12 lg:gap-6">
            {instructors.map((instructor) => (
              <InstructorCard
                key={instructor.id}
                instructor={instructor}
                onOpen={setSelectedInstructor}
              />
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="bg-surface py-20 lg:py-24">
        <PageContainer>
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-14">
            <SectionTitle
              eyebrow="Yanaşmamız"
              title={
                <>
                  Təlimçi yalnız izah edən deyil,{' '}
                  <span className="text-navy-700">öyrənənə yol göstərən</span> olmalıdır.
                </>
              }
              description="Təlimçi profillərini qiymətləndirərkən bu üç keyfiyyətə xüsusi diqqət yetiririk."
            />
            <div className="grid gap-4 sm:grid-cols-3">
              {teacherQualities.map((quality, index) => {
                const Icon = quality.icon;
                return (
                  <article
                    key={quality.title}
                    className="rounded-[1.5rem] border border-navy-900/[0.07] bg-white p-5 shadow-soft sm:p-6"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex size-11 items-center justify-center rounded-2xl bg-navy-50 text-navy-900">
                        <Icon className="size-[21px]" strokeWidth={1.9} aria-hidden="true" />
                      </span>
                      <span className="font-display text-[0.72rem] font-extrabold tabular-nums tracking-[0.08em] text-navy-500">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-[1.05rem] font-extrabold leading-snug tracking-[-0.02em] text-navy-950">
                      {quality.title}
                    </h3>
                    <p className="mt-2 text-[0.84rem] leading-6 text-muted">{quality.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </PageContainer>
      </section>

      <div className="bg-surface pb-20 pt-2 lg:pb-24">
        <CtaBand
          title="Sizinlə uyğun tempdə dərs keçəcək təlimçi ilə tanış olun."
          description="Qeydiyyat müraciətinizi göndərin; təlimçi heyəti və dərs qrafiki barədə sizinlə əlaqə saxlayacağıq."
        />
      </div>

      <InstructorProfileDialog instructor={selectedInstructor} onClose={closeDialog} />
    </div>
  );
}
