import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "María G.",
    location: "Ciudad de México",
    rating: 5,
    text: "Después de años escondiendo mis pies, finalmente tengo uñas claras de nuevo. El proceso fue muy fácil y los médicos fueron muy atentos durante todo el tratamiento.",
    date: "Hace 2 meses",
  },
  {
    name: "Carlos R.",
    location: "Guadalajara",
    rating: 5,
    text: "Estaba escéptico sobre el tratamiento en línea, pero Uñas Sanas superó mis expectativas. Profesional, discreto y lo más importante, ¡funcionó!",
    date: "Hace 1 mes",
  },
  {
    name: "Ana L.",
    location: "Monterrey",
    rating: 5,
    text: "El enfoque personalizado marcó toda la diferencia. Mi médico ajustó mi plan de tratamiento según mi progreso. ¡Altamente recomendado!",
    date: "Hace 3 semanas",
  },
  {
    name: "David K.",
    location: "Puebla",
    rating: 4,
    text: "Excelente experiencia en general. El tratamiento tomó más tiempo de lo esperado pero los resultados valen la pena. Mis uñas se ven más saludables que nunca.",
    date: "Hace 1 mes",
  },
];

const Reviews = () => {
  return (
    <section id="reviews" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Historias de Pacientes
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mt-4 mb-6">
            Resultados Reales de{" "}
            <span className="text-gradient">Pacientes Reales</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Únete a miles de pacientes satisfechos que han recuperado su confianza 
            con nuestros planes de tratamiento personalizados.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {[
            { value: "50,000+", label: "Pacientes Tratados" },
            { value: "4.8/5", label: "Calificación Promedio" },
            { value: "95%", label: "Tasa de Éxito" },
            { value: "24/7", label: "Soporte Disponible" },
          ].map((stat, index) => (
            <div key={index} className="text-center p-6 bg-secondary rounded-2xl">
              <div className="text-3xl md:text-4xl font-serif font-bold text-primary mb-1">
                {stat.value}
              </div>
              <div className="text-muted-foreground text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="card-elevated hover:scale-[1.02] transition-transform duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <Quote className="w-10 h-10 text-primary/20" />
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < review.rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-muted"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-foreground mb-6 leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div>
                  <p className="font-semibold">{review.name}</p>
                  <p className="text-muted-foreground text-sm">{review.location}</p>
                </div>
                <span className="text-muted-foreground text-sm">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
