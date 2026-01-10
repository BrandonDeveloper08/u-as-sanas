import { ArrowRight, Star, Shield, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 section-gradient" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-up">
            {/* Trust badge */}
            <div className="badge-trust mb-6">
              <Shield className="w-4 h-4" />
              <span>Únete a miles de pacientes satisfechos</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6">
              Tu Programa de{" "}
              <span className="text-gradient">Tratamiento de Uñas</span> Personalizado,{" "}
              <span className="italic">Solo para Ti.</span>
            </h1>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg">
              Soluciones para tus uñas con hongos adaptadas a tus necesidades.
              Tratamientos aprobados por la FDA prescritos por médicos licenciados.
            </p>

            {/* CTA Section */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center mb-10">
              <Button asChild className="btn-primary group">
                <Link href="/onboarding">
                  Tratamiento Personalizado
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-6 pt-6 border-t border-border">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <span className="font-semibold text-foreground">4.8/5</span>
                <span className="text-muted-foreground text-sm">Calificación</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <Clock className="w-4 h-4" />
                <span>Resultados en 3-6 meses</span>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <div className="relative">
              {/* Phone mockup frame */}
              <div className="absolute -top-4 -right-4 w-48 h-64 bg-card rounded-3xl shadow-xl border border-border p-3 z-20 hidden lg:block">
                <div className="bg-secondary rounded-2xl h-full p-4 flex flex-col">
                  <p className="text-xs font-semibold text-foreground mb-2">
                    ¡Esto es lo que recomendamos según tus objetivos!
                  </p>
                  <div className="bg-trust/10 text-trust text-xs font-medium px-2 py-1 rounded-full w-fit mb-3">
                    PLAN PERSONALIZADO
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Seleccionar Tratamiento:
                  </div>
                  <div className="mt-2 bg-card rounded-lg p-2 border-2 border-primary">
                    <p className="text-xs font-semibold">Terbinafina</p>
                    <p className="text-xs text-muted-foreground">Tratamiento oral</p>
                  </div>
                </div>
              </div>

              {/* Main image container */}
              <div className="bg-card rounded-3xl p-8 shadow-xl">
                <Image
                  src="/images/hero.png"
                  alt="Hero Image"
                  width={500}
                  height={600}
                  className="rounded-2xl"
                />
              </div>

              {/* Decorative elements */}
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground rounded-2xl p-4 shadow-lg z-10">
                <p className="text-sm font-medium">Aprobado por FDA</p>
                <p className="text-xs opacity-80">Tratamiento Médico</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
