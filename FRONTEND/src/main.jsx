import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import Header from './header.jsx'
import MyNavbar from './Navbar.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import Admin from './Admin.jsx'
import Categories from './Categories.jsx'
import CategoryPage from './CategoryPage.jsx'
import Cart from './Cart.jsx'
import Register from './Register.jsx'
import Login from './Login.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
<BrowserRouter>
<Routes>
<Route path='/' element={<App/>} />
<Route path='/' element={<Header/>} />
<Route path='/' element={<MyNavbar/>} />
<Route path='/admin' element={<Admin/>} />
<Route path='/categories' element={<Categories/>} />
<Route path='/cart' element={<Cart/>} />
<Route path='/category/:name' element={<CategoryPage/>} />

<Route path='/register' element={<Register/>}/>
<Route path='/login' element={<Login/>}/>
</Routes>
</BrowserRouter>

  </StrictMode>,
)
