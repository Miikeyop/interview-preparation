
import { Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/register'
import Home from './pages/home'
import Protectedroute from './route/Protectedroute'


const App = () => {

 
 

  return (
    <div className='bg-zinc-800 h-screen'>
      <Routes>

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