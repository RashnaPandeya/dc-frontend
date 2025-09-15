import Navbar from "./components/NavBar"
import HeroSection from "./components/HeroSection"
import Partners from "./components/Partners"
import ServicesSection from "./components/ServicesSection"
import GetConnected from "./components/GetConnected"
import Testimonial from "./components/Testimonials/Testimonial"
import ServiceFeatures from "./components/ServiceFeatures/ServiceFeatures"
import SuccessStories from "./components/SuccessStories/SuccessStories"
import Footer from "./components/Footer"


function App() {
  return (
    <div>
       <Navbar/>
       <HeroSection/>
       <Partners/>
       <ServicesSection/>
       <ServiceFeatures/>
       <SuccessStories/>
       <Testimonial/>
       <GetConnected/> 
       <Footer/>
         
    </div>
  )
}

export default App
