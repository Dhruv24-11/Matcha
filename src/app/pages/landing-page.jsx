import Nav from '../components/nav';
import Hero from '../components/hero';
import Ticker from '../components/ticker';
import HowItWorks from '../components/how-it-works';
import DualSide from '../components/dual-side';
import MatchMoment from '../components/match-moment';
import CTASection from '../components/cta-section';
import Footer from '../components/footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Nav />
      <Hero />
      <Ticker />
      <HowItWorks />
      <DualSide />
      <MatchMoment />
      <CTASection />
      <Footer />
    </div>
  );
}
