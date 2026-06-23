
import { Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import Protectedroute from './route/Protectedroute'


const App = () => {

 
 

  return (
    <div className='min-h-screen bg-zinc-800'>
      <Routes>
        <Route path='/' element={<Login />} />

        <Route path='/login' element={<Login />} />

        <Route path='/register' element={<Register />} />

        <Route
          path='/home'
          element={
            <Protectedroute>
    <Home />
            </Protectedroute>
            
          
         
          }
        />

      </Routes>
    </div>
  )
}

export default App
