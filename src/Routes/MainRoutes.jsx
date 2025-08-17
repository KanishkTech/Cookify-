import { Routes ,Route} from "react-router-dom"
import Home from "../pages/Home"
import About from "../pages/About"
import Recipes from "../pages/Recipes"
import Create from "../pages/Create"
import SingleRecipe from "../pages/SingleRecipe"
import Favorite from "../pages/Favourite"

const MainRoutes = () => {
  return (
    <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>}/>
        <Route path="/recipes" element={<Recipes/>}/>
        <Route path='/recipe/details/:id' element={<SingleRecipe/>}></Route>
        <Route path="/create" element={<Create/>}/>
        <Route path='/Favorite' element={<Favorite/>}></Route>
    </Routes>
  )
}

export default MainRoutes