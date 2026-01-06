import React from "react";
import { useNavigate } from "react-router-dom";
import { Star } from "lucide-react";

export default function PaginaAcercaDe() {
  const navigate = useNavigate();

  const galleryImages = [
    "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=400&fit=crop",
  ];

  const testimonials = [
    {
      name: "Sofía Rodríguez",
      rating: 5,
      text: "Jaguares ha transformado mi vida fitness. Los entrenadores son excepcionales y la comunidad es increíblemente solidaria. ¡La variedad de clases me mantiene motivada!",
    },
    {
      name: "Ethan Carter",
      rating: 5,
      text: "He sido miembro durante más de un año y me encanta la calidad de las clases y el ambiente amigable. El personal siempre está dispuesto a ayudar.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-neutral-900 to-stone-900 text-white">
      {/* Header */}
      <header className="px-8 py-6 flex items-center justify-between border-b border-zinc-800/50 bg-black/20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center">
            <span className="text-xl">🐆</span>
          </div>
          <h1 className="text-2xl font-bold">Jaguares</h1>
        </div>

        <nav className="flex items-center gap-6">
          <button
            onClick={() => navigate("/")}
            className="text-gray-300 hover:text-white transition-colors"
          >
            Inicio
          </button>
          <button
            onClick={() => navigate("/membresias")}
            className="text-gray-300 hover:text-white transition-colors"
          >
            Membresías
          </button>
          <button
            onClick={() => navigate("/acerca-de")}
            className="text-white font-semibold"
          >
            Acerca de Nosotros
          </button>
          <button
            onClick={() => navigate("/admin/login")}
            className="bg-yellow-400 text-black px-6 py-2.5 rounded-lg font-semibold hover:bg-yellow-500 transition-all"
          >
            Acceso Admin
          </button>
        </nav>
      </header>

      {/* Hero Section with Background Image */}
      <section className="relative h-96 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&h=600&fit=crop"
            alt="Gimnasio Interior"
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        <div className="relative h-full flex items-center justify-start px-8 md:px-20">
          <h2 className="text-6xl font-bold">Acerca de Nosotros</h2>
        </div>
      </section>

      {/* Content Sections */}
      <main className="max-w-5xl mx-auto px-8 py-16 space-y-16">
        {/* Nuestra Historia */}
        <section>
          <h3 className="text-3xl font-bold mb-6">Nuestra Historia</h3>
          <p className="text-gray-300 leading-relaxed text-lg">
            Fundado en 2020, el Centro Deportivo Jaguares ha sido un pilar de
            esta comunidad. Comenzamos como un pequeño gimnasio dirigido por
            entusiastas apasionados del fitness que querían crear un espacio
            donde las personas se sintieran cómodas e inspiradas para alcanzar
            sus objetivos. Con los años, hemos crecido desde una habitación con
            equipo básico hasta un centro de fitness integral que ofrece
            CrossFit, artes marciales, boxeo y varias clases grupales.
          </p>
        </section>

        {/* Nuestra Misión */}
        <section>
          <h3 className="text-3xl font-bold mb-6">Nuestra Misión</h3>
          <p className="text-gray-300 leading-relaxed text-lg">
            Nuestra misión es empoderar a las personas para que alcancen sus
            objetivos de fitness a través de entrenamiento personalizado, clases
            innovadoras y una comunidad solidaria. Creemos en hacer que el
            fitness sea accesible para todos, independientemente de su punto de
            partida, y en brindar un servicio excepcional que inspire un
            compromiso a largo plazo con la salud y el bienestar.
          </p>
        </section>

        {/* Nuestros Valores */}
        <section>
          <h3 className="text-3xl font-bold mb-6">Nuestros Valores</h3>
          <p className="text-gray-300 leading-relaxed text-lg">
            Estamos comprometidos con la excelencia, la integridad y la
            comunidad. Creemos que el fitness debe ser accesible, inspirador y
            divertido. Nuestro equipo de entrenadores certificados y personal
            dedicado está aquí para apoyarte en cada paso, brindando un servicio
            personalizado que respeta tus objetivos únicos y tu viaje. Nuestros
            valores nos guían en cada decisión, asegurando un ambiente acogedor
            e inclusivo.
          </p>
        </section>

        {/* Galería */}
        <section>
          <h3 className="text-3xl font-bold mb-8 text-center">Galería</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="aspect-square rounded-lg overflow-hidden border border-zinc-800 hover:border-yellow-400/50 transition-all"
              >
                <img
                  src={image}
                  alt={`Galería ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Testimonios */}
        <section>
          <h3 className="text-3xl font-bold mb-8 text-center">Testimonios</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-xl p-8"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center text-2xl font-bold text-black">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{testimonial.name}</h4>
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-300 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black/40 border-t border-zinc-800/50">
        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center">
                  <span className="text-xl">🐆</span>
                </div>
                <h3 className="text-xl font-bold">Jaguares</h3>
              </div>
              <p className="text-gray-400 text-sm">
                Tu camino hacia la grandeza comienza aquí.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Enlaces Rápidos</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <button
                    onClick={() => navigate("/acerca-de")}
                    className="hover:text-white transition-colors"
                  >
                    Acerca de
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate("/membresias")}
                    className="hover:text-white transition-colors"
                  >
                    Membresías
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate("/")}
                    className="hover:text-white transition-colors"
                  >
                    Contacto
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Síguenos</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Facebook
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Twitter
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-zinc-800 pt-8 text-center text-sm text-gray-400">
            © 2024 Centro Deportivo Jaguares. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}
