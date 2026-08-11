import { Layout } from './components/Layout';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Services } from './components/Services';
import { WhyUs } from './components/WhyUs';
import { Results } from './components/Results';
import { HowItWorks } from './components/HowItWorks';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { RuixenGradientFooter } from './components/ui/ruixen-gradient-footer';

function App() {
  return (
    <>
      <Layout>
        <Hero />
        <Experience />
      </Layout>

      {/* Services needs to live outside Layout padding so cards can overflow */}
      <Services />

      <Layout noPaddingTop>
        <WhyUs />
        <Results />
        <HowItWorks />
        <FAQ />
        <RuixenGradientFooter gradientHeight="45vh" minReveal={0}>
          <Contact />
        </RuixenGradientFooter>
      </Layout>
    </>
  );
}

export default App;
