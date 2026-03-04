import Header from "../layout2/Header";
import Hero from "../layout2/Hero.jsx";
import FeatureList from "../layout2/FeatureList.jsx";
import Contents from "../layout2/Contents.jsx";
import Footer from "../layout2/Footer.jsx";



const Home = ({onMove}) => {


  return (
    <>
      <Contents onMove={onMove} />
      <Header />
      <Hero />
      <FeatureList />
      <Contents onMove={onMove} />
      <Footer />
    </>
  );
}

export default Home
