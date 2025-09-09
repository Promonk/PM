import {Routes, Route } from "react-router-dom";
import {Home, MovieDatabase, Taskmate, ShoppingCart, UserCart, PageNotFound} from "../pages";

export const AllRoutes = () => {
  return (
    <>
        <Routes>
            <Route path="" element={<Home />}></Route>
            <Route path="movie_database" element={<MovieDatabase />}></Route>
            <Route path="taskmate" element={<Taskmate />}></Route>
            <Route path="shopping_cart" element={<ShoppingCart />}></Route>
            <Route path="shopping_cart/userCart" element={<UserCart />}></Route>
            <Route path="*" element={<PageNotFound />}></Route>
        </Routes>
    </>
  )
}