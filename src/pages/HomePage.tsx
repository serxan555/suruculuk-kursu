import { courses } from '../data/courses';
import { CtaBand } from '../components/common/CtaBand';
import { PageContainer } from '../components/common/PageContainer';
import { SecondaryButton } from '../components/common/SecondaryButton';
import { SectionTitle } from '../components/common/SectionTitle';
import { BenefitsStrip } from '../components/home/BenefitsStrip';
import { CourseCard } from '../components/home/CourseCard';
import { FeaturedInstructor } from '../components/home/FeaturedInstructor';
import { HeroSection } from '../components/home/HeroSection';
import { InstagramGallery } from '../components/home/InstagramGallery';
import { PartnersSection } from '../components/home/PartnersSection';
import { WhyChooseSection } from '../components/home/WhyChooseSection';
import { YouTubeLessonsSection } from '../components/home/YouTubeLessonsSection';
import { TestimonialCarousel } from '../components/testimonials/TestimonialCarousel';

export default function HomePage() {
  return (
    <div className="page-enter">
      <HeroSection />
      <BenefitsStrip />

      <section className="relative overflow-hidden bg-white pb-20 pt-16 sm:pt-20 lg:pb-28 lg:pt-24" aria-labelledby="courses-heading">
        <div
          className="pointer-events-none absolute -right-24 top-12 size-72 rounded-full bg-neon-100/60 blur-3xl"
          aria-hidden="true"
        />
        <PageContainer className="relative z-10">
          <SectionTitle
            id="courses-heading"
            eyebrow="Təlim proqramı"
            title={
              <>
                Sürücülüyə ilk addımını{' '}
                <span className="relative inline-block">
                  bizimlə at
                  <span
                    className="absolute -bottom-1.5 left-0 h-[5px] w-[54%] rounded-full bg-neon-500 sm:h-[6px]"
                    aria-hidden="true"
                  />
                </span>
              </>
            }
            description="Nəzəri hazırlıqdan imtahana qədər hər mərhələ aydın ardıcıllıqla qurulub. Öyrənmə tempinizə uyğun irəliləyin."
            action={
              <div className="hidden sm:block">
                <SecondaryButton to="/telim-proqrami">Bütün proqram</SecondaryButton>
              </div>
            }
          />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-12 lg:gap-6 xl:gap-7">
            {courses.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>

          <div className="mt-8 sm:hidden">
            <SecondaryButton to="/telim-proqrami" fullWidth>
              Bütün proqram
            </SecondaryButton>
          </div>
        </PageContainer>
      </section>

      <WhyChooseSection />
      <FeaturedInstructor />

      <section
        data-surface="dark"
        className="navy-backdrop relative isolate overflow-hidden py-20 text-white lg:py-28"
        aria-labelledby="testimonials-heading"
      >
        <div className="dot-grid-light pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -left-32 top-10 size-[420px] rounded-full border border-white/[0.07]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-36 right-0 size-80 rounded-full bg-neon-500/10 blur-3xl"
          aria-hidden="true"
        />
        <PageContainer className="relative z-10">
          <SectionTitle
            id="testimonials-heading"
            eyebrow="Tələbə rəyləri"
            align="center"
            tone="dark"
            title={
              <>
                Onların yolu,{' '}
                <span className="text-neon-400">sizin üçün ilham.</span>
              </>
            }
            description="Real tələbə rəyləri toplandıqca burada paylaşılacaq. Yalnız təsdiqlənmiş təcrübələr — uydurma hekayələr yox."
          />
          <div className="mt-10">
            <TestimonialCarousel tone="dark" />
          </div>
          <div className="mt-8 text-center">
            <SecondaryButton to="/reyler" variant="light">
              Bütün rəylərə bax
            </SecondaryButton>
          </div>
        </PageContainer>
      </section>

      <PartnersSection />
      <InstagramGallery />
      <YouTubeLessonsSection />
      <CtaBand className="bg-surface pb-20 pt-0 lg:pb-24" />
    </div>
  );
}
