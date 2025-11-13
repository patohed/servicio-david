'use client'

import { motion } from 'framer-motion'
import { Wrench, CheckCircle, Clock, Shield } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/Card'
import { Badge } from './ui/Badge'
import { Button } from './ui/Button'

const services = [
  {
    icon: Wrench,
    title: 'Plomería',
    description: 'Reparación de fugas, instalación de tuberías y mantenimiento',
  },
  {
    icon: Wrench,
    title: 'Electricidad',
    description: 'Instalaciones eléctricas, reparación de circuitos y cableado',
  },
  {
    icon: Wrench,
    title: 'Carpintería',
    description: 'Reparación de muebles, puertas, ventanas y trabajos en madera',
  },
  {
    icon: Wrench,
    title: 'Pintura',
    description: 'Pintura interior y exterior, acabados profesionales',
  },
]

const features = [
  {
    icon: CheckCircle,
    title: 'Profesional',
    description: 'Trabajo de calidad garantizada',
  },
  {
    icon: Clock,
    title: 'Efectivo',
    description: 'Respuesta rápida y eficiente',
  },
  {
    icon: Shield,
    title: 'Confiable',
    description: 'Años de experiencia respaldan mi trabajo',
  },
]

export default function HeroSection() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 py-20 sm:px-8 lg:px-12">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20"></div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-6xl text-center"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mb-6 inline-block"
          >
            <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30 px-4 py-2 text-sm backdrop-blur-sm">
              ✨ Servicio Profesional de Reparaciones
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-6 text-5xl font-bold text-white sm:text-6xl lg:text-7xl"
          >
            David
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Reparaciones Domésticas
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mb-8 text-xl text-slate-300 sm:text-2xl"
          >
            Profesional • Confiable • Efectivo
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/30 transition-all hover:shadow-xl hover:shadow-blue-500/40 text-lg px-8 py-6"
              onClick={() => window.open('https://wa.me/5491127262997?text=Hola%20David,%20necesito%20un%20servicio%20de%20reparación', '_blank')}
            >
              📱 Contáctame por WhatsApp
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-slate-600 bg-slate-800/50 text-white hover:bg-slate-800 backdrop-blur-sm text-lg px-8 py-6"
              onClick={() => document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Ver Servicios
            </Button>
          </motion.div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="relative mx-auto mt-20 grid max-w-6xl gap-6 sm:grid-cols-3"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <Card className="border-slate-700 bg-slate-800/50 backdrop-blur-sm hover:bg-slate-800/70 transition-all">
                  <CardHeader>
                    <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/20">
                      <Icon className="h-6 w-6 text-blue-400" />
                    </div>
                    <CardTitle className="text-white">{feature.title}</CardTitle>
                    <CardDescription className="text-slate-400">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="relative px-6 py-20 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mx-auto max-w-6xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
              Servicios Disponibles
            </h2>
            <p className="text-xl text-slate-300">
              Soluciones completas para tu hogar
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -10 }}
                >
                  <Card className="h-full border-slate-700 bg-slate-800/50 backdrop-blur-sm hover:bg-slate-800/70 hover:border-blue-500/50 transition-all">
                    <CardHeader>
                      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <CardTitle className="text-xl text-white">{service.title}</CardTitle>
                      <CardDescription className="text-slate-400">
                        {service.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section className="relative px-6 py-20 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mx-auto max-w-4xl"
        >
          <Card className="border-slate-700 bg-gradient-to-br from-slate-800/80 to-blue-900/50 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl text-white sm:text-4xl">
                ¿Necesitas una reparación?
              </CardTitle>
              <CardDescription className="text-lg text-slate-300">
                Contáctame hoy y obtén una cotización gratuita
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-6">
              <div className="flex flex-col gap-4 text-center sm:flex-row sm:gap-8">
                <div className="flex flex-col items-center">
                  <p className="text-sm text-slate-400">WhatsApp</p>
                  <p className="text-xl font-semibold text-white">11 2726-2997</p>
                </div>
                <div className="flex flex-col items-center">
                  <p className="text-sm text-slate-400">Disponibilidad</p>
                  <p className="text-xl font-semibold text-white">Lun - Sáb | 8am - 8pm</p>
                </div>
              </div>
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-lg shadow-blue-500/30 transition-all hover:shadow-xl hover:shadow-blue-500/40 text-lg px-10 py-6"
                onClick={() => window.open('https://wa.me/5491127262997?text=Hola%20David,%20necesito%20solicitar%20un%20servicio%20de%20reparación.%20¿Podrías%20ayudarme?', '_blank')}
              >
                💬 Enviar Mensaje por WhatsApp
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-slate-800 px-6 py-8 text-center">
        <p className="text-slate-400">
          © {new Date().getFullYear()} David - Reparaciones Domésticas. Todos los derechos reservados.
        </p>
      </footer>
    </div>
  )
}
