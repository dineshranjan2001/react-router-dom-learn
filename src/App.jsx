import { Route, Routes,BrowserRouter } from "react-router-dom"
import Home from "./pages/Home"
import AboutUs from "./pages/AboutUs"
import ContactUs from "./pages/ContactUs"
import Navbar from "./components/Navbar"

function App() {

  return (
     <BrowserRouter>
       <Navbar/>
     </BrowserRouter>
      
      // <Routes>
       
      //   {/* <Route path="/" element={<Home/>}></Route>
      //   <Route path="/about-us" element={<AboutUs/>}></Route> */}
      //   <Route path="/contact-us" element={<ContactUs/>}></Route> */}
      // </Routes>
  )
}

export default App
