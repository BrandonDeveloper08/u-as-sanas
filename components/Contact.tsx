import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Content */}
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Contáctanos
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mt-4 mb-6">
              Estamos Aquí para{" "}
              <span className="text-gradient">Ayudarte</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              ¿Tienes preguntas sobre tu tratamiento o necesitas apoyo? Nuestro equipo está
              disponible para ayudarte en tu camino hacia uñas saludables.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Correo Electrónico</p>
                  <a href="mailto:soporte@unassanas.com" className="text-muted-foreground hover:text-primary transition-colors">
                    unassanasoficial@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Llámanos</p>
                  <a href="tel:+525512345678" className="text-muted-foreground hover:text-primary transition-colors">
                    +51 923982072
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Horario</p>
                  <p className="text-muted-foreground">
                    Lun - Vie: 9:00 AM - 8:00 PM (Hora Centro)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Contact Form */}
          <div className="card-elevated">
            <h3 className="text-xl font-serif font-bold mb-6">Envíanos un Mensaje</h3>
            <form className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Nombre</label>
                  <Input placeholder="Juan" className="bg-secondary border-0" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Apellido</label>
                  <Input placeholder="Pérez" className="bg-secondary border-0" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Correo Electrónico</label>
                <Input type="email" placeholder="juan@ejemplo.com" className="bg-secondary border-0" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Teléfono (Opcional)</label>
                <Input type="tel" placeholder="(+51) 983076070" className="bg-secondary border-0" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Mensaje</label>
                <Textarea
                  placeholder="Cuéntanos sobre tu condición de uñas o tus preguntas..."
                  className="bg-secondary border-0 min-h-[120px]"
                />
              </div>
              <Button className="btn-primary w-full group">
                Enviar Mensaje
                <Send className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
