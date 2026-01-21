import { ArrowRight, Pill, Droplets, Clock, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link"

const treatments = [
  {
    icon: Pill,
    title: "Terbinafina Oral",
    description: "El estándar de oro para el tratamiento de hongos en uñas. Se toma diariamente durante 3-6 meses con altas tasas de éxito.",
    features: ["Aprobado por FDA", "90%+ Tasa de Éxito", "Una vez al día"],
    recommended: true,
  },
  {
    icon: Droplets,
    title: "Soluciones Tópicas",
    description: "Se aplica directamente en la uña afectada. Ideal para casos leves a moderados o como tratamiento complementario.",
    features: ["Fácil Aplicación", "Sin Efectos Secundarios", "Tratamiento Dirigido"],
    recommended: false,
  },
];

const steps = [
  {
    number: "01",
    title: "Consulta en Línea",
    description: "Completa un simple cuestionario de salud sobre tu condición de uñas",
  },
  {
    number: "02",
    title: "Revisión Médica",
    description: "Un médico licenciado revisa tu caso y prescribe el tratamiento",
  },
  {
    number: "03",
    title: "Recibe tu Tratamiento",
    description: "Tu medicamento se entrega discretamente a tu puerta",
  },
  {
    number: "04",
    title: "Seguimiento Continuo",
    description: "Consultas de seguimiento para monitorear tu progreso",
  },
];

const Treatment = () => {
  return (
    <section id="treatment" className="py-20 section-gradient">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Nuestras Opciones de Tratamiento
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mt-4 mb-6">
            Soluciones Efectivas para{" "}
            <span className="text-gradient">Uñas Saludables</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Ofrecemos tratamientos aprobados por la FDA adaptados a tu condición específica
            de uñas, prescritos por médicos licenciados.
          </p>
        </div>

        {/* Treatment Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {treatments.map((treatment, index) => (
            <div
              key={index}
              className={`card-elevated relative overflow-hidden ${treatment.recommended ? "border-2 border-primary" : ""
                }`}
            >
              {treatment.recommended && (
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                  Recomendado
                </div>
              )}
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <treatment.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-3">{treatment.title}</h3>
              <p className="text-muted-foreground mb-6">{treatment.description}</p>
              <div className="flex flex-wrap gap-2">
                {treatment.features.map((feature, i) => (
                  <span
                    key={i}
                    className="bg-secondary text-secondary-foreground text-sm px-3 py-1 rounded-full"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Process Steps */}
        <div className="bg-card rounded-3xl p-8 md:p-12 shadow-xl">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-serif font-bold">
              Cómo Funciona
            </h3>
            <p className="text-muted-foreground mt-2">
              Comienza tu camino hacia uñas saludables en 4 simples pasos
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="text-5xl font-serif font-bold text-primary/10 mb-4">
                  {step.number}
                </div>
                <h4 className="font-semibold text-lg mb-2">{step.title}</h4>
                <p className="text-muted-foreground text-sm">{step.description}</p>
                {index < steps.length - 1 && (
                  <ArrowRight className="hidden lg:block absolute top-8 -right-4 w-8 h-8 text-primary/30" />
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button className="btn-primary group">
              <Link href="/onboarding" className="flex justify-center items-center">
                Comenzar tu Tratamiento
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Treatment;
