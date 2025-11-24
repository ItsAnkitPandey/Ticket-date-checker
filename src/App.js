import './App.css';
import { Route, Routes, BrowserRouter as Router }  from 'react-router';
import Navbar from './Components/NavBar/Navbar';
import Home from './Pages/Home/Home';
import 'react-date-picker/dist/DatePicker.css';
import 'react-calendar/dist/Calendar.css';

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
