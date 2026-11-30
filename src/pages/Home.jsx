import Hero from '../components/home/Hero.jsx';
import MysteryCookie from '../components/home/MysteryCookie.jsx';
import FreshlyBaked from '../components/home/FreshlyBaked.jsx';
import BuildABox from '../components/home/BuildABox.jsx';
import Testimonials from '../components/home/Testimonials.jsx';
import GooeyCTA from '../components/home/GooeyCTA.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <MysteryCookie />
      <FreshlyBaked />
      <BuildABox />
      <Testimonials />
      <GooeyCTA />
    </>
  );
}
