import Navbar from "./components/Navbar"
import Banner from "./components/banner/Banner"
import Features from "./components/features/Features"
import Projects from "./components/projects/Projects"
import Resume from "./components/resume/Resume"
import Testimonial from "./components/tesimonial/Testimonial"


function App() {

  return (
   <div className="w-full h-auto text-[#c4cfde] px-4 bg-[#212428]" >
     <Navbar />
     <div className="p-20 w-full">
       <Banner/>
       <Features/>
       <Projects/>
       <Resume/>
       <Testimonial/>
     </div>
   </div>
  )
}

export default App
