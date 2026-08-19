import { TeamCard } from '@/components/TeamCard'
import { SectionTitle } from '@/components/SectionTitle'
import { team } from '@/data/team'

export function Team() {
  return (
    <section
      id="equipe"
      aria-labelledby="equipe-title"
      className="relative scroll-mt-24 py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-16 size-[380px] rounded-full bg-deep-700/15 blur-[120px]"
      />

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionTitle
          eyebrow="Equipe"
          id="equipe-title"
          title={
            <>
              Quem está por trás da <span className="text-gradient">Hypex</span>
            </>
          }
          subtitle="Uma equipe enxuta, multidisciplinar e focada em transformar ideias em soluções digitais."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, index) => (
            <TeamCard key={member.id} member={member} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}