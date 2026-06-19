import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Login from './Login.jsx'
import Home from './Home.jsx'
import Error from './Error.jsx'
import Post from './Post.jsx'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'

const router=createBrowserRouter([{path:'/',element:<Home/>,errorElement:<Error/>},{path:'/Login',element:<Login/>},{path:'/post/:id',element:<Post/>}])

createRoot(document.getElementById('root')).render(

  
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
