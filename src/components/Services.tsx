import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import ServiceGalleryModal from './ServiceGalleryModal'

// Service data with folder mapping
const services = [
  {
    id: 1,
    title: 'Wedding Photography',
    description: 'Timeless captures of your most cherished day.',
    image: '/images/wedding/Wedding-1.jpeg',
    folder: 'wedding',
    images: [
      '/images/wedding/Wedding-1.jpeg',
      '/images/wedding/Wedding-2.jpeg',
      '/images/wedding/2I1A3067.JPG',
      '/images/wedding/7A3473BF-0B71-4170-BB32-3A810A72D699.jpeg',
    ],
  },
  {
    id: 2,
    title: 'Pre-Wedding',
    description: 'Romantic sessions that tell your love story.',
    image: '/images/prewedding/prewedding-01.jpg',
    folder: 'prewedding',
    images: Array.from({ length: 47 }, (_, i) => `/images/prewedding/prewedding-${(i + 1).toString().padStart(2, '0')}.jpg`),
  },
  {
    id: 3,
    title: 'Maternity',
    description: 'Celebrating the beautiful anticipation of new life.',
    image: '/images/maternity/maternity-01.jpg',
    folder: 'maternity',
    images: [
      '/images/maternity/maternity-01.jpg',
      '/images/maternity/maternity-02.jpg',
      '/images/maternity/maternity-03.jpg',
      '/images/maternity/maternity-04.jpg',
      '/images/maternity/maternity-05.jpg',
      '/images/maternity/maternity-06.jpg',
      '/images/maternity/maternity-07.jpg',
      '/images/maternity/maternity-08.jpg',
      '/images/maternity/maternity-09.jpg',
      '/images/maternity/maternity-10.jpg',
      '/images/maternity/CNY01437.JPG.jpeg',
      '/images/maternity/CNY01449.JPG.jpeg',
      '/images/maternity/CNY01489 CC.jpg.jpeg',
      '/images/maternity/CNY04744.jpg.jpeg',
      '/images/maternity/CNY05490 CC.jpg.jpeg',
      '/images/maternity/CNY05492 CC.jpg.jpeg',
      '/images/maternity/CNY05497 CC.jpg.jpeg',
      '/images/maternity/CNY05504 CAndy cc.jpg.jpeg',
      '/images/maternity/CNY05524.jpg CC.jpg.jpeg',
      '/images/maternity/CNY05528.jpg CC.jpg.jpeg',
      '/images/maternity/CNY05550.jpg CC.jpg.jpeg',
      '/images/maternity/CNY07671 Wlcm.jpg.jpeg',
      '/images/maternity/CNY07678 Happiness Is On The Way.jpg.jpeg',
      '/images/maternity/Motherhood.jpg.jpeg',
      '/images/maternity/Neeyum Naanum Anbe.jpg.jpeg',
      '/images/maternity/Thaimai Candy.jpg.jpeg',
      '/images/maternity/Tharame Candy.jpg.jpeg',
    ],
  },
  {
    id: 4,
    title: 'Baby & Kids',
    description: 'Capturing precious moments of your little ones.',
    image: '/images/baby/baby-01.jpg',
    folder: 'baby',
    images: Array.from({ length: 17 }, (_, i) => `/images/baby/baby-${(i + 1).toString().padStart(2, '0')}.jpg`),
  },
  {
    id: 5,
    title: 'Album Collection',
    description: 'Curated collections that tell your complete story.',
    image: '/images/Album/15.jpg.jpeg',
    folder: 'album',
    images: [
      '/images/Album/15.jpg.jpeg',
      '/images/Album/16.jpg.jpeg',
      '/images/Album/17.jpg.jpeg',
      '/images/Album/18.jpg.jpeg',
      '/images/Album/19.jpg.jpeg',
      '/images/Album/20.jpg.jpeg',
      '/images/Album/24.jpg.jpeg',
      '/images/Album/25.jpg.jpeg',
      '/images/Album/26.jpg.jpeg',
      '/images/Album/27.jpg.jpeg',
      '/images/Album/28.jpg.jpeg',
      '/images/Album/29.jpg.jpeg',
      '/images/Album/30.jpg.jpeg',
    ],
  },
  {
    id: 6,
    title: 'Modeling',
    description: 'Cinematic fashion and portfolio photography.',
    image: '/images/model/model-09.jpg',
    folder: 'model',
    images: Array.from({ length: 49 }, (_, i) => `/images/model/model-${(i + 9).toString().padStart(2, '0')}.jpg`),
  },
  {
    id: 7,
    title: 'Product',
    description: 'Professional imagery for your products.',
    image: '/images/product/Crackling Coco.jpg',
    folder: 'product',
    images: [
      '/images/product/Crackling Coco.jpg',
      '/images/product/Silver Coco.jpg',
      '/images/product/Neon Pink- Sree Krishna.jpg',
      '/images/product/Eterral Blis- Sree Krishna.jpg',
      '/images/product/Kiko Blossoms- Sree Krishna.jpg',
      '/images/product/Nippon Light - Sree Krishna 01 (2).jpg',
      '/images/product/Ping Pong  Final.jpg',
    ],
  },
  {
    id: 8,
    title: 'Birthday Events',
    description: 'Capturing celebrations and happy moments.',
    image: '/images/birthday/birthday-01.jpg',
    folder: 'birthday',
    images: Array.from({ length: 13 }, (_, i) => `/images/birthday/birthday-${(i + 1).toString().padStart(2, '0')}.jpg`),
  },
  {
    id: 9,
    title: 'Corporate Events',
    description: 'Professional event coverage for businesses.',
    image: '/images/product/Neon Pink- Sree Krishna.jpg',
    folder: 'product',
    images: [
      '/images/product/Neon Pink- Sree Krishna.jpg',
      '/images/product/Crackling Coco.jpg',
      '/images/product/Silver Coco.jpg',
      '/images/product/Eterral Blis- Sree Krishna.jpg',
    ],
  },
]

function ServiceCard({ 
  service, 
  index, 
  onViewGallery 
}: { 
  service: typeof services[0]
  index: number
  onViewGallery: (service: typeof services[0]) => void 
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-30px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative overflow-hidden bg-white cursor-pointer"
      onClick={() => onViewGallery(service)}
    >
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
        
        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-5">
          <h3 className="font-display text-lg md:text-xl font-semibold text-white mb-1">
            {service.title}
          </h3>
          <p className="text-white/80 text-xs md:text-sm leading-relaxed mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            {service.description}
          </p>
          <div className="flex items-center gap-2 text-candy-pink font-medium text-xs md:text-sm opacity-0 group-hover:opacity-100 transition-all duration-500">
            <span>View Gallery</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Services() {
  const titleRef = useRef(null)
  const isInView = useInView(titleRef, { once: true, margin: '-50px' })
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null)

  const handleViewGallery = (service: typeof services[0]) => {
    setSelectedService(service)
  }

  const handleCloseGallery = () => {
    setSelectedService(null)
  }

  return (
    <>
      <section id="services" className="section-lg bg-neutral-50">
        <div className="container-custom">
          {/* Section Header */}
          <motion.div
            ref={titleRef}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center max-w-xl mx-auto mb-10 md:mb-12"
          >
            <span className="inline-block text-candy-pink font-candy text-xl md:text-2xl mb-2">
              What We Offer
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-neutral-900 mb-4">
              Our Photography <span className="text-candy-pink">Services</span>
            </h2>
            <p className="text-neutral-600 text-sm md:text-base leading-relaxed px-4">
              Photography is a way of feeling, touching, and loving. Click any service to explore complete galleries where every photograph captures life's precious moments that deserve to be remembered forever.
            </p>
          </motion.div>

          {/* Services Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {services.map((service, index) => (
              <ServiceCard 
                key={service.id} 
                service={service} 
                index={index} 
                onViewGallery={handleViewGallery}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Modal */}
      <ServiceGalleryModal
        isOpen={selectedService !== null}
        onClose={handleCloseGallery}
        serviceName={selectedService?.title || ''}
        images={selectedService?.images || []}
      />
    </>
  )
}
