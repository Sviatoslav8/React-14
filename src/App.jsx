import { useState } from 'react'
import './App.css'
import NavBar from './components/NavBar'
import Registration from './pages/Registration'
import SignIn from './pages/SignIn'
import { Routes,Route } from 'react-router-dom'
import Catalog from './pages/Catalog'
import CatalogFilter from './pages/CatalogFilter'
import Profile from './pages/Profile'
import Cart from './pages/Cart'
import CategoryList from './pages/CategoryList'
import useLocalStorage from "./hooks/useLocalStorage"
import { Initialcategories,InitialUsers,InitialProducts } from './mocks/data'
import { useIsAdmin } from './hooks/useIsAdmin'
import AddProduct from './pages/AddProduct'
import UpdateProduct from './pages/UpdateProduct'
import ProductDetails from './pages/ProductDetails'
import NotFound from './pages/NotFound'
import Footer from './components/Footer'
import ProtectedRoutes from './pages/ProtectedRoutes'

function App() {
  const [isActiveModal,setIsActiveModal] = useState(false);
  const [isActiveModalRemove,setIsActiveModalRemove] = useState(false);
  const [isActiveUpdate,setIsActiveUpdate] = useState(false);
  const [isActiveModalRemoveProduct,SetIsActiveModalRemoveProduct] = useState(false);
  const [filterAndSort, setFilterAndSort] = useState({category:"",price:"",name:"",from:0,to:0});
  const [sortingProducts,setSortingProducts] = useState(null)
  const [productId,setProductId] = useState(null);
  
  const [currentUser,setCurrentUser] = useLocalStorage("currentUser",null);
  const [categories,setCategories] = useLocalStorage("categories",Initialcategories);
  const [users,setUsers] = useLocalStorage("users",InitialUsers);
  const [products,setProducts] = useLocalStorage("products",InitialProducts);
  const [cart,setCart] = useLocalStorage("cart",null);
  const [isAdmin,setIsAdmin] = useIsAdmin(currentUser);

  return (
    <div className={`app`}>
      <NavBar isAdmin={isAdmin}/>
      <Routes>
        <Route path='/' element={<Catalog isAdmin={isAdmin} productId={productId} onSetProductId={setProductId} onSetFilterAndSort={setFilterAndSort} onSetSortingProducts={setSortingProducts} setProducts={setProducts} isActiveModalRemoveProduct={isActiveModalRemoveProduct} onSetIsActiveModalRemoveProduct={SetIsActiveModalRemoveProduct} products={sortingProducts == null ? products : sortingProducts}/>} />
        <Route path='/registration' element={<Registration users={users} onSetUsers={setUsers} onSetCurrentUser={setCurrentUser}/>}/>
        <Route path='/signIn' element={<SignIn users={users} onSetCurrentUser={setCurrentUser}/>}/>
        <Route path='/category' element={<CatalogFilter categories={categories} onSetSortingProducts={setSortingProducts} products={products} filterAndSort={filterAndSort} onSetFilterAndSort={setFilterAndSort}/>}/>
        <Route path='/profile' element={<Profile currentUser={currentUser} onSetCurrentUser={setCurrentUser}/>}/>
        <Route path='/cart' element={<Cart cart={cart} product={cart} products={products} currentUser={currentUser} onSetCart={setCart} onSetProducts={setProducts}/>}/>
        <Route path='/product/:id' element={<ProductDetails onSetProduct={setProducts} cart={cart} products={products} currentUser={currentUser} onSetCart={setCart} />}/>
        
          <Route path='/product/update' element={<ProtectedRoutes isAdmin={isAdmin}><UpdateProduct id={productId} categories={categories} products={products} onSetProducts={setProducts}/></ProtectedRoutes>}/>
       
          <Route path='/products/add' element={ <ProtectedRoutes isAdmin={isAdmin}><AddProduct categories={categories} products={products} onSetProducts={setProducts} /></ProtectedRoutes> }/>
        
          <Route path='/category/admin' element={<ProtectedRoutes isAdmin={isAdmin}> <CategoryList onSetIsActiveUpdate={setIsActiveUpdate} isActiveUpdate={isActiveUpdate} categories={categories} isActiveModalRemove={isActiveModalRemove} onSetIsActiveModalRemove={setIsActiveModalRemove}  onSetCategories={setCategories} isActiveModal={isActiveModal} onSetIsActiveModal={setIsActiveModal}/></ProtectedRoutes> }/>  
        
        <Route path='*' element={<NotFound/>}/>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
