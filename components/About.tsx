import { Check, Users, Award, HeartPulse } from "lucide-react";

const features = [
  {
    icon: HeartPulse,
    title: "Experiencia Médica",
    description: "Dermatólogos certificados revisan cada plan de tratamiento",
  },
  {
    icon: Users,
    title: "Atención Personalizada",
    description: "Tratamiento adaptado a tu condición específica de uñas",
  },
  {
    icon: Award,
    title: "Resultados Comprobados",
    description: "Medicamentos aprobados por la FDA con tasas de éxito clínico",
  },
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Sobre Uñas Sanas
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mt-4 mb-6">
              Tu Aliado de Confianza en{" "}
              <span className="text-gradient">Salud de Uñas</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              En Uñas Sanas, entendemos cómo los hongos en las uñas pueden afectar tu 
              confianza y calidad de vida. Nuestra misión es proporcionar soluciones de 
              tratamiento personalizadas y accesibles prescritas por médicos licenciados.
            </p>

            <ul className="space-y-4">
              {[
                "Médicos licenciados prescriben tu tratamiento",
                "Consultas en línea convenientes",
                "Entrega discreta a tu puerta",
                "Apoyo continuo durante todo el tratamiento",
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-trust/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-trust" />
                  </div>
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Content - Feature Cards */}
          <div className="grid gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card-elevated flex items-start gap-4 hover:scale-[1.02] transition-transform duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
