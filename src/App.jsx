import {BrowserRouter,Routes,Route,Link} from 'react-router-dom'
import Home from './Home.jsx';
import Contact from './Contact.jsx';
import Login from './Login.jsx'
import Dashboard from './Dashboard.jsx'

export default function App() {


  return (
    <>
    <BrowserRouter>

        <nav>
        <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/login">Login</Link></li>
        </ul>
      </nav>


    <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/login" element={<Login />} />
    <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
    </BrowserRouter>
    </>
  )
}











