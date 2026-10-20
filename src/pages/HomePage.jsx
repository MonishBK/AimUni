
import Navbar from '../layouts/Navbar';
import Hero from '../components/Hero';
import StartWithADream from '../components/StartWithADream';
import Destinations from '../components/Destinations';
import StudyFields from '../components/StudyFields';
import HowItWorks from '../components/HowItWorks';
import ApplicationPlan from '../components/ApplicationPlan';
import Testimonial from '../components/Testimonial';
import Faqs from '../components/Faqs';
import Footer from '../layouts/Footer';
import { useScrollReveal } from '../hooks/useScrollReveal';

const HomePage = () => {
  useScrollReveal();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StartWithADream />
        <Destinations />
        <StudyFields />
        <HowItWorks />
        <ApplicationPlan />
        <Testimonial />
        <Faqs />
      </main>
      <Footer />
    </>
  );
};

export default HomePage