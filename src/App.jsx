import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Layout from "./components/Layout/Layout"
import Home from "./components/Home/Home"
import Product from "./components/Product/Product"
import Register from "./components/Register/Register"
import Login from "./components/Login/Login"
import NotFound from "./components/NotFound/NotFound"

 function App() {
  let pathes= createBrowserRouter([
    {path:"", element:<Layout/>, children:[
      {index:true, element:<Home/>},
      {path:"Home", element:<Home/>},
      {path:"Product",element:<Product/>},
      {path:"Register", element:<Register/>},
      {path:"Login", element:<Login/>},
    ]},
    {path:"*", element:<NotFound/>}
  ])
  return (
    <>
    <RouterProvider router={pathes}></RouterProvider>
    </>
  )
}
export default App
