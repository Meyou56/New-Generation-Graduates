import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import UserPage from './pages/UserPage';
// import UserDetailPage from './pages/UserDetailPage';


function App() {

  return (
    <>
      <style>
      </style>

      <BrowserRouter>
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-logo">
              MyWebsite
            </Link>
            <ul className="nav-menu">
              <li>
                <Link to="/" className="nav-link">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="nav-link">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="nav-link">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </nav>
        <Routes>
          <Route path="/user" element={<UserPage/>}></Route>
          {/* <Route path="/user/:id" element={<UserDetailPage/>}></Route> */}
         
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App