import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "¿Qué causa los hongos en las uñas?",
    answer: "Los hongos en las uñas (onicomicosis) son causados por varios organismos fúngicos, más comúnmente dermatofitos. Pueden propagarse en ambientes cálidos y húmedos como piscinas, duchas y gimnasios. Los factores de riesgo incluyen edad, circulación sanguínea reducida, diabetes y sistema inmunológico debilitado.",
  },
  {
    question: "¿Qué tan efectivo es el tratamiento?",
    answer: "La terbinafina oral tiene una tasa de éxito superior al 90% para tratar hongos en las uñas. Los resultados típicamente se vuelven visibles dentro de 3-6 meses a medida que crece la uña sana. El crecimiento completo de la uña puede tomar de 12-18 meses para las uñas de los pies.",
  },
  {
    question: "¿Se requiere una visita presencial?",
    answer: "No, todo nuestro proceso se realiza en línea. Completarás un cuestionario de salud y subirás fotos de tus uñas afectadas. Un médico licenciado revisará tu caso y prescribirá el tratamiento apropiado, todo desde la comodidad de tu hogar.",
  },
  {
    question: "¿Hay efectos secundarios?",
    answer: "Los medicamentos antifúngicos orales pueden causar efectos secundarios leves en algunos pacientes, incluyendo malestar estomacal, dolor de cabeza o erupción cutánea. Los efectos secundarios graves son raros. Nuestros médicos revisarán tu historial médico para asegurar que el tratamiento sea seguro para ti.",
  },
  {
    question: "¿Cuánto tiempo dura el tratamiento?",
    answer: "La duración del tratamiento varía según la gravedad. Los medicamentos orales típicamente se toman durante 6-12 semanas para uñas de manos y 12-16 semanas para uñas de pies. La mejora visible continúa a medida que crece la nueva uña sana.",
  },
  {
    question: "¿El medicamento está cubierto por el seguro?",
    answer: "Muchos planes de seguro cubren medicamentos antifúngicos. Proporcionamos recibos detallados que puedes enviar a tu seguro para reembolso. Nuestro equipo puede ayudar a responder preguntas sobre cobertura.",
  },
  {
    question: "¿Qué pasa si el tratamiento no funciona?",
    answer: "Si no ves mejoría, nuestros médicos pueden ajustar tu plan de tratamiento. Ofrecemos consultas de seguimiento para monitorear tu progreso y hacer cualquier cambio necesario para asegurar el mejor resultado posible.",
  },
];

const FAQs = () => {
  return (
    <section id="faqs" className="py-20 section-gradient">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Preguntas Comunes
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mt-4 mb-6">
              Preguntas{" "}
              <span className="text-gradient">Frecuentes</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Todo lo que necesitas saber sobre el tratamiento de hongos en las uñas
            </p>
          </div>

          {/* Accordion */}
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card rounded-xl px-6 border-none shadow-sm"
              >
                <AccordionTrigger className="text-left font-semibold hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQs;
