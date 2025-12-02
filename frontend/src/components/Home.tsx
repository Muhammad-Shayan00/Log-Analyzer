import { LandingSection } from './landing-section'
import { HeroSection } from './hero-section'

const Home = ({ setCurrentSection }) => {
  return (
    <div className=""
    >
      <LandingSection setCurrentSection={setCurrentSection} />


      
      {/* <HeroSection /> */}
    </div>
  )
}

export default Home
