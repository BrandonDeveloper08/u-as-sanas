import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

const Footer = () => {
  return (
    <footer className="bg-medical-navy text-white">
      {/* CTA Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-primary to-accent rounded-3xl p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
            ¿Listo para Comenzar tu Tratamiento?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Da el primer paso hacia uñas saludables y claras. Obtén tu plan de
            tratamiento personalizado hoy.
          </p>
          <Button className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-6 rounded-full text-lg group">
            <Link href="/onboarding" >
              Tratamiento Personalizado
            </Link>
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" /><ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>

      {/* Footer Links */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="md:col-span-1">
              <span className="font-serif text-2xl font-bold">
                Uñas<span className="text-accent">Sanas</span>
              </span>
              <p className="text-white/60 mt-4 text-sm">
                Tu aliado de confianza en salud de uñas. Tratamientos aprobados por la FDA
                prescritos por médicos licenciados.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Enlaces Rápidos</h4>
              <ul className="space-y-2">
                {[
                  { label: "Nosotros", href: "#about" },
                  { label: "Tratamiento", href: "#treatment" },
                  { label: "Testimonios", href: "#reviews" },
                  { label: "Preguntas Frecuentes", href: "#faqs" },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/60 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                {["Política de Privacidad", "Términos de Servicio", "Aviso de Privacidad", "Política de Reembolso"].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-white/60 hover:text-white transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold mb-4">Contacto</h4>
              <ul className="space-y-2 text-white/60 text-sm">
                <li>unassanasoficial@gmail.com</li>
                <li>+51 923982072</li>
                <li>Lun - Vie: 9AM - 8PM (Hora Centro)</li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">
              © 2024 Uñas Sanas. Todos los derechos reservados.
            </p>
            <p className="text-white/40 text-sm text-center md:text-right">
              Este sitio web no proporciona consejo médico. Consulta a un médico para diagnóstico.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
