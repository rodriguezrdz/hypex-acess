import { SectionTitle } from '@/components/SectionTitle'
import { ServiceCard } from '@/components/ServiceCard'
import { services } from '@/data/services'

export function Services() {
  return (
    <section id="servicos" aria-labelledby="servicos-title" className="relative scroll-mt-24 py-24 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-24 size-[420px] rounded-full bg-electric-600/[0.06] blur-[120px]"
      />
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionTitle
          eyebrow="Serviços"
          id="servicos-title"
          title={
            <>
              Soluções digitais para fazer sua{' '}
              <span className="text-gradient">empresa crescer</span>
            </>
          }
          subtitle="Da presença digital ao tráfego qualificado: tudo o que sua empresa precisa para vender mais no digital, em um só lugar."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}