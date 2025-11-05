import TruckIcon from '@/components/icons/TruckIcon'
import GearIcon from '@/components/icons/GearIcon'
import InjectorIcon from '@/components/icons/InjectorIcon'

export default function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6 industrial-line inline-block">
            Despre GVR Auto Service
          </h2>
          <p className="text-lg text-neutral-dark leading-relaxed">
            Suntem specializați în service camioane și reparații injectoare pentru autocamioane și
            autoturisme. Cu expertiză tehnică de peste 15 ani, oferim servicii complete de
            diagnostic, reparație și întreținere pentru toate tipurile de vehicule comerciale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card-hover text-center">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <TruckIcon className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-heading font-bold text-xl mb-3">Specializare Camioane</h3>
            <p className="text-neutral-dark">
              Expertiză dedicată pentru toate tipurile de camioane: DAF, MAN, Mercedes, Volvo,
              Scania, Iveco. Înțelegem nevoile specifice ale vehiculelor comerciale.
            </p>
          </div>

          <div className="card-hover text-center">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <InjectorIcon className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-heading font-bold text-xl mb-3">Reparații Injectoare</h3>
            <p className="text-neutral-dark">
              Diagnostic și reparație injectoare, pompe injecție, sistem Common Rail. Echipamente
              moderne de testare și calibrare pentru performanță optimă.
            </p>
          </div>

          <div className="card-hover text-center">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <GearIcon className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-heading font-bold text-xl mb-3">Service Complet</h3>
            <p className="text-neutral-dark">
              Reparații motor, transmisie, suspensie, frâne, sistem electric. Întreținere preventivă
              și corectivă pentru flote comerciale și particulari.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

