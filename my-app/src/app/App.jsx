
import './App.css';
import Navbar from '../navbar/Navbar';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from '../home/Home';
import Error   from '../Error';
import Login from '../login/Login';
import Favourite from '../Favourite';
import Shop from '../shop/Shop';
function App() {
  return (
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login/>} />
        <Route path='*' element={<Error />} />
        <Route path='/fav' element={<Favourite/>}/>
        <Route path='/shop' element={<Shop/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
