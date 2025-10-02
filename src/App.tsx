import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin, Star, Award, Users, Clock, Shield, ChevronDown, ChevronUp } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [expandedTreatment, setExpandedTreatment] = useState<number | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVideoPlaying(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed w-full top-0 bg-black/80 backdrop-blur-md z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <span className="text-xl md:text-3xl font-thin text-white tracking-widest">HAIDAR ESTHETICS</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#hem" className="text-white hover:text-gray-300 transition-colors font-medium">Hem</a>
              <a href="#behandlingar" className="text-white hover:text-gray-300 transition-colors font-medium">Behandlingar</a>
              <a href="#om-oss" className="text-white hover:text-gray-300 transition-colors font-medium">Om Oss</a>
              <a href="#recensioner" className="text-white hover:text-gray-300 transition-colors font-medium">Recensioner</a>
              <a href="#kontakt" className="text-white hover:text-gray-300 transition-colors font-medium">Kontakt</a>
              <button className="bg-white text-black px-6 py-2 rounded-sm font-semibold hover:bg-gray-200 transition-all duration-200">
                Boka Nu
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6 text-white" /> : <Menu className="h-6 w-6 text-white" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/90 backdrop-blur-md">
            <div className="px-4 py-4 space-y-3">
              <a href="#hem" className="block text-white hover:text-gray-300 transition-colors font-medium">Hem</a>
              <a href="#behandlingar" className="block text-white hover:text-gray-300 transition-colors font-medium">Behandlingar</a>
              <a href="#om-oss" className="block text-white hover:text-gray-300 transition-colors font-medium">Om Oss</a>
              <a href="#recensioner" className="block text-white hover:text-gray-300 transition-colors font-medium">Recensioner</a>
              <a href="#kontakt" className="block text-white hover:text-gray-300 transition-colors font-medium">Kontakt</a>
              <button className="w-full bg-white text-black px-6 py-2 rounded-sm font-semibold mt-4 hover:bg-gray-200 transition-all duration-200">
                Boka Nu
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section with Video */}
      <section id="hem" className="relative h-screen flex items-center justify-center overflow-hidden">
        <video
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${isVideoPlaying ? 'opacity-100' : 'opacity-0'}`}
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="https://videos.tresiocdn.com/qyk01iTDKCR1YGZNt51r6jrNggy5c01JCK/medium.mp4" type="video/mp4" />
        </video>
        
        <div className="absolute inset-0 bg-black/40"></div>
        
        <div className="relative z-10 text-center text-white max-w-4xl px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Aesthetic Medicin
            <span className="text-white"> For Your Health & Beauty</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 animate-fade-in-delay">
            Professionell estetisk medicin med vetenskapligt beprövade metoder och högsta säkerhetsstandard
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-delay-2">
            <button className="bg-white text-gray-900 px-8 py-4 rounded-sm text-lg font-semibold hover:bg-gray-100 transition-all duration-300">
              Boka Nu
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-sm text-lg font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300">
              Läs Mer
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="behandlingar" className="py-16 md:py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-thin text-gray-900 mb-6 tracking-wide">Våra Behandlingar</h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto font-light">
              Elegans i varje behandling
            </p>
          </div>

          <div className="space-y-8">
            {[
              {
                title: "Botulinumtoxin",
                subtitle: "Elegans i varje uttryck",
                description: "Professionell behandling som mjukar upp mimiska linjer och ger ett naturligt, föryngrande resultat.",
                image: "https://images.pexels.com/photos/3985360/pexels-photo-3985360.jpeg?auto=compress&cs=tinysrgb&w=800",
                position: "left",
                details: {
                  howItWorks: [
                    "Botulinumtoxin blockerar nervsignaler till muskeln",
                    "Muskeln slappnar av och rynkor orsakade av ansiktets mimik mjukas upp",
                    "Effekten är tillfällig och varar vanligtvis 3-4 månader"
                  ],
                  results: [
                    "Mjukare linjer i pannan",
                    "Minskad 'argrynka' mellan ögonbrynen",
                    "Mindre kråksparkar runt ögonen",
                    "Ett piggare och mer avslappnat utseende"
                  ],
                  areas: [
                    "Panna - horisontella linjer",
                    "Glabella - 'argrynkan' mellan ögonbrynen",
                    "Kråksparkar - linjer vid ögonen",
                    "Gummy smile - minskar att tandköttet syns vid leende",
                    "Lip flip - subtil förstärkning av överläppen"
                  ],
                  followUp: "Effekten kommer oftast inom några dagar och är som starkast efter cirka 2 veckor. Behandlingen håller i genomsnitt 3-4 månader."
                }
              },
              {
                title: "Polynukleotider",
                subtitle: "Hudförnyelse på djupet",
                description: "Innovativ behandling som stimulerar hudens naturliga reparationsprocesser för en föryngring inifrån.",
                image: "https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg?auto=compress&cs=tinysrgb&w=800",
                position: "right",
                details: {
                  howItWorks: [
                    "Binder vatten i vävnaden → kraftfull återfuktning",
                    "Neutraliserar fria radikaler och skyddar hudceller",
                    "Stimulerar fibroblaster → ökad produktion av kollagen och elastin",
                    "Stödjer hudens regenerering och läkning"
                  ],
                  results: [
                    "Mer återfuktad och elastisk hud",
                    "Minskning av fina linjer",
                    "Förbättrad hudton och struktur",
                    "Mindre synliga ärr eller ojämnheter",
                    "Ett fräschare och föryngrat utseende"
                  ],
                  areas: [
                    "Ansikte",
                    "Hals och dekolletage",
                    "Ögonområdet - t.ex. mörka ringar och tunn hud under ögonen",
                    "Ärr eller ojämnheter i huden",
                    "Händer"
                  ],
                  followUp: "En kur med 2-4 behandlingar rekommenderas, med några veckors mellanrum. Därefter kan underhållsbehandling göras 1-2 gånger per år beroende på individuella behov."
                }
              },
              {
                title: "Skinbooster",
                subtitle: "Lyster som strålar inifrån",
                description: "Återfuktar huden på djupet och ger en naturlig lyster som får dig att stråla av hälsa och vitalitet.",
                image: "https://images.pexels.com/photos/3985327/pexels-photo-3985327.jpeg?auto=compress&cs=tinysrgb&w=800",
                position: "left",
                details: {
                  howItWorks: [
                    "Innehåller hyaluronsyra i en tunnare form än fillers",
                    "Injiceras ytligt i huden i små mängder",
                    "Hyaluronsyran binder vatten → huden blir återfuktad inifrån",
                    "Stimulerar kollagen- och elastinproduktion över tid"
                  ],
                  results: [
                    "Mer lyster och jämnare hudton",
                    "Ökad spänst och elasticitet",
                    "Minskning av fina linjer",
                    "En fräschare och återfuktad look"
                  ],
                  areas: [
                    "Ansikte - hela eller delar (t.ex. kinder, runt munnen)",
                    "Hals och dekolletage",
                    "Händer"
                  ],
                  followUp: "Man brukar rekommendera en kur på 2-3 behandlingar med några veckors mellanrum, följt av underhåll 1-2 gånger per år."
                }
              }
            ].map((service, index) => (
              <div key={index} className="group">
                <div className={`grid md:grid-cols-2 gap-0 bg-white rounded-2xl shadow-2xl overflow-hidden hover:shadow-3xl transition-all duration-700 ${service.position === 'right' ? 'md:grid-flow-col-dense' : ''}`}>
                  {/* Image Side */}
                  <div className={`relative overflow-hidden ${service.position === 'right' ? 'md:col-start-2' : ''}`}>
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-64 md:h-96 object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                    <div className="absolute bottom-6 left-6 text-white">
                      <h3 className="text-3xl md:text-4xl font-thin tracking-wide mb-2">{service.title}</h3>
                      <p className="text-lg font-light opacity-90">{service.subtitle}</p>
                    </div>
                  </div>
                  
                  {/* Content Side */}
                  <div className={`p-8 md:p-12 flex flex-col justify-center ${service.position === 'right' ? 'md:col-start-1' : ''}`}>
                    <div className="mb-8">
                      <p className="text-gray-600 text-lg leading-relaxed font-light mb-6">
                        {service.description}
                      </p>
                      
                      <button 
                        onClick={() => setExpandedTreatment(expandedTreatment === index ? null : index)}
                        className="inline-flex items-center text-gray-900 font-medium hover:text-gray-600 transition-colors duration-200 group/btn"
                      >
                        <span className="mr-2">
                          {expandedTreatment === index ? 'Visa mindre' : 'Läs mer'}
                        </span>
                        {expandedTreatment === index ? (
                          <ChevronUp className="h-5 w-5 group-hover/btn:transform group-hover/btn:-translate-y-1 transition-transform duration-200" />
                        ) : (
                          <ChevronDown className="h-5 w-5 group-hover/btn:transform group-hover/btn:translate-y-1 transition-transform duration-200" />
                        )}
                      </button>
                    </div>
                    
                    <button className="bg-gray-900 text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl">
                      Boka Konsultation
                    </button>
                  </div>
                </div>
                
                {expandedTreatment === index && (
                  <div className="bg-gradient-to-r from-gray-50 to-white rounded-2xl shadow-xl mt-4 overflow-hidden">
                    <div className="p-8 md:p-12 space-y-8">
                      
                      {service.details.howItWorks && (
                        <div className="bg-white/70 backdrop-blur-sm p-6 rounded-xl border border-gray-100">
                          <h4 className="font-semibold text-gray-900 mb-4 text-xl flex items-center">
                            <span className="w-3 h-3 bg-gray-900 rounded-full mr-3"></span>
                            Så fungerar det:
                          </h4>
                          <ul className="space-y-3 ml-6">
                            {service.details.howItWorks.map((item, i) => (
                              <li key={i} className="flex items-start">
                                <span className="w-2 h-2 bg-gray-400 rounded-full mt-2 mr-4 flex-shrink-0"></span>
                                <span className="text-gray-700 font-light">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {service.details.results && (
                        <div className="bg-white/70 backdrop-blur-sm p-6 rounded-xl border border-gray-100">
                          <h4 className="font-semibold text-gray-900 mb-4 text-xl flex items-center">
                            <span className="w-3 h-3 bg-gray-900 rounded-full mr-3"></span>
                            Resultat många upplever:
                          </h4>
                          <ul className="space-y-3 ml-6">
                            {service.details.results.map((item, i) => (
                              <li key={i} className="flex items-start">
                                <span className="w-2 h-2 bg-gray-400 rounded-full mt-2 mr-4 flex-shrink-0"></span>
                                <span className="text-gray-700 font-light">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {service.details.areas && (
                        <div className="bg-white/70 backdrop-blur-sm p-6 rounded-xl border border-gray-100">
                          <h4 className="font-semibold text-gray-900 mb-4 text-xl flex items-center">
                            <span className="w-3 h-3 bg-gray-900 rounded-full mr-3"></span>
                            Vanliga behandlingsområden:
                          </h4>
                          <ul className="space-y-3 ml-6">
                            {service.details.areas.map((item, i) => (
                              <li key={i} className="flex items-start">
                                <span className="w-2 h-2 bg-gray-400 rounded-full mt-2 mr-4 flex-shrink-0"></span>
                                <span className="text-gray-700 font-light">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {service.details.followUp && (
                        <div className="bg-gradient-to-r from-gray-100 to-gray-50 p-6 rounded-xl border border-gray-200">
                          <h4 className="font-semibold text-gray-900 mb-3 text-xl flex items-center">
                            <span className="w-3 h-3 bg-gray-900 rounded-full mr-3"></span>
                            Behandlingsupplägg:
                          </h4>
                          <p className="text-gray-800 leading-relaxed font-light">{service.details.followUp}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="om-oss" className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Om Haidar Esthetics</h2>
              <p className="text-lg text-gray-600 mb-6">
                Vi är en medicinsk estetisk klinik som specialiserar sig på säkra och effektiva behandlingar. 
                Vår legitimerade personal har gedigen utbildning och mångårig erfarenhet inom estetisk medicin.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Shield className="h-6 w-6 text-gray-900 mr-3" />
                  <span className="text-gray-700">Certifierad klinik med högsta säkerhetsstandard</span>
                </div>
                <div className="flex items-center">
                  <Users className="h-6 w-6 text-gray-900 mr-3" />
                  <span className="text-gray-700">Individuell behandlingsplan och uppföljning</span>
                </div>
              </div>
              <button className="mt-8 bg-gray-900 text-white px-8 py-3 rounded-sm text-lg font-semibold hover:bg-gray-800 transition-all duration-200">
                Läs Mer Om Oss
              </button>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Haidar Esthetics interior" 
                className="rounded-sm shadow-lg w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="recensioner" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Våra Nöjda Kunder</h2>
            <p className="text-xl text-gray-600">Professionella resultat som talar för sig själva</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Anna Larsson",
                treatment: "Botox Behandling",
                rating: 5,
                text: "Professionell behandling med utmärkt resultat. Kliniken håller högsta medicinska standard."
              },
              {
                name: "Maria Andersson",
                treatment: "Fillers",
                rating: 5,
                text: "Säker behandling med naturligt resultat. Legitimerad personal som verkligen kan sitt yrke."
              },
              {
                name: "Sofia Johansson",
                treatment: "Kemisk Peeling",
                rating: 5,
                text: "Excellent behandling med tydlig förbättring. Professionell uppföljning genom hela processen."
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-gray-50 rounded-sm shadow-md p-8 border border-gray-200">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-gray-900 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.treatment}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="kontakt" className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Kontakta Oss</h2>
            <p className="text-xl text-gray-300">Boka din konsultation idag</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <Phone className="h-12 w-12 text-white mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Telefon</h3>
              <p className="text-gray-300">08-123 456 789</p>
            </div>
            <div className="text-center">
              <Mail className="h-12 w-12 text-white mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">E-post</h3>
              <p className="text-gray-300">info@bellaklinik.se</p>
            </div>
            <div className="text-center">
              <MapPin className="h-12 w-12 text-white mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Adress</h3>
              <p className="text-gray-300">Storgatan 123<br />111 22 Stockholm</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <button className="bg-white text-gray-900 px-12 py-4 rounded-sm text-xl font-semibold hover:bg-gray-100 transition-all duration-300">
              Boka Din Konsultation Nu
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
            <div>
              <span className="text-xl md:text-3xl font-thin text-white tracking-widest">HAIDAR ESTHETICS</span>
            </div>
            <div className="text-center md:text-right text-sm md:text-base">
              <p className="text-gray-300">© 2025 Haidar Esthetics</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;