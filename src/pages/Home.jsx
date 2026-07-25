import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeaturedPages from "../components/FeaturedPages";
import Categories from "../components/Categories";
import MediaGallery from "../components/MediaGallery";
import Footer from "../components/Footer"


const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedPages />
      <Categories />
      <MediaGallery />
      <Footer/>

    </>
  );
};

export default Home;