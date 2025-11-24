import './App.css';
import { Route, Routes, BrowserRouter as Router }  from 'react-router';
import Navbar from './Components/NavBar/Navbar';
import Home from './Pages/Home/Home';

function App() {
  return (
    <>
      <Router>
        <Navbar></Navbar>
        <Routes>
          <Route exact path="/" element={<Home/>}></Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
