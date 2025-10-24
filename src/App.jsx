import { About, Hero, Navbar, Numbers, ImageCarousel, SearchListings, Services, Affiliates, Contact, Map, Footer } from './components/sections';


const App = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950/97 text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Numbers />
      <Services />
      <ImageCarousel />
      <Affiliates />
      <SearchListings />
      <Contact />
      <Map />
      <Footer />
    </div >
  );
};

export default App
