import Header from '@/components/Layout/Header';
import Footer from '@/components/Layout/Footer';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { Star, ShoppingCart, Eye, Check, Truck, Clock, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { usePay } from "@/hooks/usePay";

// Data for heavy machinery (as provided)
const machinery = [
  {
    id: 1,
    name: 'Malaxeur a beton',
    image: '/image/malaxeur a beton.jpg',
    price: 80000,
    oldPrice: null,
    description: 'Malaxeur à béton robuste de grande capacité, idéal pour préparer efficacement le béton sur les chantiers de moyenne et grande envergure.',
    stock: 5,
    isNew: true,
    promo: true,
    promoPercent: 6,
    rating: 4.8,
    category: 'Concrete Mixers',
    brand: 'SANY',
    capacity: '500L',
    power: '25 HP',
    delivery: '5-7 days',
    seller: 'HeavyMachinery Pro',
  },
  {
    id: 2,
    name: 'Mélangeur mobile',
    image: '/image/mobilemelangeur.avif',
    price: 11500,
    oldPrice: null,
    description: 'Mélangeur mobile polyvalent, conçu pour faciliter le mélange homogène des matériaux directement sur vos chantiers, avec rapidité et efficacité.',
    stock: 3,
    isNew: false,
    promo: false,
    promoPercent: 0,
    rating: 4.5,
    category: 'Concrete Batchers',
    brand: 'Zoomlion',
    capacity: '30 m³/h',
    power: '40 kW',
    delivery: '7-10 days',
    seller: 'BuildTech Solutions',
  },
  {
    id: 3,
    name: 'Malaxeur pro',
    image: '/image/maxpro.jpg',
    price: 60000,
    oldPrice: null,
    description: 'Malaxeur professionnel haute performance, idéal pour un mélange rapide et homogène des matériaux sur les chantiers les plus exigeants.',
    stock: 2,
    isNew: true,
    promo: true,
    promoPercent: 6,
    rating: 4.9,
    category: 'Cranes',
    brand: 'Liebherr',
    capacity: '10 tons',
    power: '75 kW',
    delivery: '10-14 days',
    seller: 'CraneWorld',
  },
  {
    id: 4,
    name: 'Mélangeur',
    image: '/image/melangeur.webp',
    price: 30000,
    oldPrice: null,
    description: 'Mélangeur à béton haute capacité de 500 L pour les projets de construction moyens à grands.',
    stock: 4,
    isNew: false,
    promo: true,
    promoPercent: 5,
    rating: 4.6,
    category: 'Excavators',
    brand: 'Caterpillar',
    capacity: '20 tons',
    power: '150 HP',
    delivery: '7-10 days',
    seller: 'HeavyMachinery Pro',
  },
  {
    id: 5,
    name: 'Types de grues a tour',
    image: '/image/Types-de-grues-a-tour.jpg',
    price: 900000,
    oldPrice: null,
    description: 'Grues à tour disponibles en différents types (à flèche horizontale, à flèche relevable, automontantes) pour répondre aux besoins variés des chantiers de construction.',
    stock: 6,
    isNew: true,
    promo: false,
    promoPercent: 0,
    rating: 4.7,
    category: 'Loaders',
    brand: 'Komatsu',
    capacity: '3 tons',
    power: '120 HP',
    delivery: '5-7 days',
    seller: 'BuildTech Solutions',
  },
  {
    id: 6,
    name: 'Grue a tour',
    image: '/image/Grue-a-tour.jpg',
    price: 900000,
    oldPrice: null,
    description: 'Grues à tour disponibles en différents types (à flèche horizontale, à flèche relevable, automontantes) pour répondre aux besoins variés des chantiers de construction.',
    stock: 1,
    isNew: false,
    promo: true,
    promoPercent: 8,
    rating: 4.8,
    category: 'Cranes',
    brand: 'SANY',
    capacity: '25 tons',
    power: '200 kW',
    delivery: '10-14 days',
    seller: 'CraneWorld',
  },
];

const sortOptions = [
  { value: 'default', label: 'Pertinence' },
  { value: 'price-asc', label: 'Prix croissant' },
  { value: 'price-desc', label: 'Prix décroissant' },
  { value: 'name', label: 'Nom' },
  { value: 'new', label: 'Nouveautés' },
];

export default function Machinery() {
  const [sort, setSort] = useState('default');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [quickView, setQuickView] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0); // State for carousel
  const { open: openPay } = usePay();

  // Sort machinery
  let sortedMachinery = [...machinery].sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    if (sort === 'name') return a.name.localeCompare(b.name);
    if (sort === 'new') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    return 0;
  });

  // Carousel navigation
  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % sortedMachinery.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + sortedMachinery.length) % sortedMachinery.length);
  };

  const goToSlide = (index) => {
    setActiveSlide(index);
  };

  // Engagements
  

  return (
    <>
      <Header />
      {/* Mini cart */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="flex items-center gap-2 bg-white shadow-lg rounded-full px-4 py-2 border border-blue-200 cursor-pointer" onClick={() => setShowCart(s => !s)}>
          <ShoppingCart className="h-6 w-6 text-blue-600" />
          <span className="font-bold text-blue-700">{cart.length}</span>
        </div>
        {showCart && (
          <div className="mt-2 bg-white rounded-lg shadow-xl p-4 w-80 border">
            <h3 className="font-bold mb-2">Mon panier</h3>
            {cart.length === 0 ? <div className="text-gray-500">Panier vide</div> : (
              <ul className="divide-y">
                {cart.map((item, idx) => (
                  <li key={idx} className="flex items-center justify-between py-2">
                    <span>{item.name}</span>
                    <span className="font-bold text-blue-700">{item.price.toLocaleString('fr-FR')} FCFA</span>
                    <button className="ml-2 text-red-500" onClick={() => setCart(c => c.filter((_, i) => i !== idx))}><X className="h-4 w-4" /></button>
                  </li>
                ))}
              </ul>
            )}
            {cart.length > 0 && (
              <>
                <div className="mt-2 font-bold text-right">Total : {cart.reduce((t, i) => t + i.price, 0).toLocaleString('fr-FR')} FCFA</div>
                <div className="mt-3 flex gap-2">
                  <Button 
                    size="sm" 
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                    onClick={() => openPay({
                      amount: cart.reduce((t, i) => t + i.price, 0),
                      description: `Panier - ${cart.length} article(s)`,
                      customerName: "Client HeavyMachinery",
                      customerEmail: "",
                      customerPhone: ""
                    })}
                  >
                    Acheter
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={() => setCart([])}
                  >
                    Vider
                  </Button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
      {/* Promo slider */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-400 text-white py-6 px-2 text-center text-lg font-bold mb-4">
        <span className="mr-4">5% sur les grues ce mois-ci !</span>
        <span className="mr-4">Livraison spécialisée incluse</span>
        <span>Garantie 1 an sur toutes les machines</span>
      </div>
      <main className="max-w-7xl mx-auto mb-20 py-6 px-2 md:px-6">
        <section className="flex-1">
          <div className="flex justify-between mb-6">
            <div className="text-gray-600 text-sm">{sortedMachinery.length} résultat{sortedMachinery.length > 1 ? 's' : ''}</div>
            <div className="flex gap-2 items-center">
              <label className="text-sm mr-2">Tri :</label>
              <select value={sort} onChange={e => setSort(e.target.value)} className="border rounded px-3 py-2">
                {sortOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
              </select>
            </div>
          </div>
          {/* Carousel */}
          {sortedMachinery.length === 0 ? (
            <div className="text-center text-gray-500">Aucune machine trouvée</div>
          ) : (
            <div className="relative">
              {/* Carousel Slide */}
              <Card className="overflow-hidden shadow-lg">
                <div className="flex flex-col md:flex-row items-center p-6">
                  <div className="relative w-full md:w-1/2 h-96 aspect-[4/3]">
                    <Image
                      src={sortedMachinery[activeSlide].image}
                      alt={sortedMachinery[activeSlide].name}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="rounded-lg object-contain"
                      onError={(e) => { (e.target as HTMLImageElement).src = '/image/placeholder.jpg'; }} // Fallback for missing images
                    />
                    {sortedMachinery[activeSlide].isNew && <Badge className="absolute top-2 left-2 bg-green-600">Nouveau</Badge>}
                    {sortedMachinery[activeSlide].promo && <Badge className="absolute top-2 right-2 bg-red-600">Promo</Badge>}
                    {sortedMachinery[activeSlide].stock === 0 && <Badge className="absolute bottom-2 left-2 bg-gray-500">Rupture</Badge>}
                    <Button size="icon" variant="secondary" className="absolute top-2 right-2" onClick={() => setQuickView(sortedMachinery[activeSlide])}>
                      <Eye className="h-5 w-5" />
                    </Button>
                  </div>
                  <CardContent className="p-6 md:w-1/2">
                    <h2 className="text-2xl font-bold mb-2">{sortedMachinery[activeSlide].name}</h2>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-blue-700 font-bold text-xl">{sortedMachinery[activeSlide].price.toLocaleString('fr-FR')} FCFA</span>
                      {sortedMachinery[activeSlide].promo && (
                        <span className="text-red-600 text-xs font-bold">-{sortedMachinery[activeSlide].promoPercent}%</span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 mb-2">
                      {[1, 2, 3, 4, 5].map(i => (
                        <Star key={i} className={`h-4 w-4 ${i <= Math.round(sortedMachinery[activeSlide].rating) ? 'text-yellow-400' : 'text-gray-300'}`} />
                      ))}
                      <span className="text-xs text-gray-500 ml-1">({sortedMachinery[activeSlide].rating})</span>
                    </div>
                    <div className="text-gray-500 text-sm mb-4">{sortedMachinery[activeSlide].description}</div>
                    <div className="text-xs text-gray-500 mb-2">Capacité : {sortedMachinery[activeSlide].capacity}</div>
                    <div className="text-xs text-gray-500 mb-4">Puissance : {sortedMachinery[activeSlide].power}</div>
                    <div className="flex items-center gap-2 mb-4">
                      <Button
                        size="sm"
                        variant="outline"
                        className="w-1/2"
                        onClick={() =>
                          openPay({
                            amount: sortedMachinery[activeSlide].price,
                            description: sortedMachinery[activeSlide].name,
                            customerName: "Client HeavyMachinery",
                            customerEmail: "",
                            customerPhone: "",
                          })
                        }
                      >
                        Acheter
                      </Button>
                      <Button
                        size="sm"
                        className="w-1/2"
                        onClick={() => setCart(c => [...c, sortedMachinery[activeSlide]])}
                      >
                        Ajouter au panier
                      </Button>
                    </div>
                    <div className="text-xs text-gray-500 flex flex-wrap gap-2">
                      {sortedMachinery[activeSlide].stock > 0 ? (
                        <span className="text-green-600">En stock ({sortedMachinery[activeSlide].stock})</span>
                      ) : (
                        <span className="text-red-600">Indisponible</span>
                      )}
                      <span className="flex items-center gap-1"><Truck className="h-4 w-4" /> {sortedMachinery[activeSlide].delivery}</span>
                      <span className="flex items-center gap-1"><Check className="h-4 w-4" /> {sortedMachinery[activeSlide].seller}</span>
                    </div>
                  </CardContent>
                </div>
              </Card>
              {/* Navigation Arrows */}
              <Button
                size="icon"
                variant="outline"
                className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white"
                onClick={prevSlide}
                aria-label="Previous slide"
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
              <Button
                size="icon"
                variant="outline"
                className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white"
                onClick={nextSlide}
                aria-label="Next slide"
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
              {/* Thumbnail Navigation */}
              <div className="flex justify-center gap-2 mt-4">
                {sortedMachinery.map((item, index) => (
                  <button
                    key={item.id}
                    className={`w-16 h-16 rounded-lg overflow-hidden ${index === activeSlide ? 'ring-2 ring-blue-600' : ''}`}
                    onClick={() => goToSlide(index)}
                    aria-label={`Go to ${item.name}`}
                  >
                    <Image
                      src={item.image}
                      alt={`${item.name} thumbnail`}
                      width={64}
                      height={64}
                      className="object-contain"
                      onError={(e) => { (e.target as HTMLImageElement).src = '/image/placeholder.jpg'; }}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
          {/* Quick view modal */}
          {quickView && (
            <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center">
              <div className="bg-white rounded-lg shadow-xl max-w-lg w-full p-6 relative">
                <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-700" onClick={() => setQuickView(null)} aria-label="Close quick view">&times;</button>
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="relative w-full h-48 md:w-48 md:h-48 flex-shrink-0 aspect-[4/3]">
                    <Image
                      src={quickView.image}
                      alt={quickView.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-contain rounded"
                      onError={(e) => { (e.target as HTMLImageElement).src = '/image/placeholder.jpg'; }}
                    />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold mb-2">{quickView.name}</h2>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-blue-700 font-bold text-xl">{quickView.price.toLocaleString('fr-FR')} FCFA</span>
                      {quickView.promo && <span className="text-red-600 text-xs font-bold">-{quickView.promoPercent}%</span>}
                    </div>
                    <div className="flex items-center gap-1 mb-2">
                      {[1, 2, 3, 4, 5].map(i => (
                        <Star key={i} className={`h-4 w-4 ${i <= Math.round(quickView.rating) ? 'text-yellow-400' : 'text-gray-300'}`} />
                      ))}
                      <span className="text-xs text-gray-500 ml-1">({quickView.rating})</span>
                    </div>
                    <div className="text-gray-500 text-sm mb-2">{quickView.description}</div>
                    <div className="text-xs text-gray-500 mb-2">Capacité : {quickView.capacity}</div>
                    <div className="text-xs text-gray-500 mb-2">Puissance : {quickView.power}</div>
                    <div className="mt-2 text-xs text-gray-500 flex flex-wrap gap-2">
                      {quickView.stock > 0 ? <span className="text-green-600">En stock ({quickView.stock})</span> : <span className="text-red-600">Indisponible</span>}
                      <span className="flex items-center gap-1"><Truck className="h-4 w-4" /> {quickView.delivery}</span>
                      <span className="flex items-center gap-1"><Check className="h-4 w-4" /> {quickView.seller}</span>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button size="sm" variant="outline" onClick={() => { setCart(c => [...c, quickView]); setQuickView(null); }}>Ajouter au panier</Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {/* Engagements */}
         
        </section>
      </main>
      <Footer />
    </>
  );
}