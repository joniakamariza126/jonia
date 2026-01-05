import { BrowserRouter  as Router,Routes,Route} from "react-router-dom";
import Home from './include/Home.jsx';
import About from './include/About.jsx';
import Contact from './include/Contact.jsx';
import Login from './include/login.jsx';
import NavBar from './include/NavBar.jsx';
import Registration from "./include/Registration.jsx";
import './App.css';
const App=()=>{
  return(
  <div className="App">
  <Router>
    <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
         <Route path="/Login" element={<Login />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Registration" element={<Registration />} />
      </Routes>
    
  </Router>

  </div>
  )
}
export default App;
