import React from 'react';
import ReactDOM from 'react-dom/client';
import Header from './Header/Header';
import Footer from './Footer/Footer';
import Sidebar from './Sidebar/Sidebar';
import Welcome from './Welcome/Welcome';
import About from './About/About';
import Services from './Services/Services';
import Cases from './Cases/Cases';
import Users from './Users/Users';
import ErrorPagge from './Error/Error';

import './global.css';
import { createBrowserRouter, createRoutesFromElements, Outlet, Route, RouterProvider } from 'react-router-dom';
import UserPage from './Users/UserPage';


const Root = () => {
  return (
    <div className='container'>
      <Header />
      <Sidebar />
      <Outlet />
      <Footer />
    </div>
  )
}

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path ='/' element={ <Root /> }>                                                                                                                                  Root /> }>
      <Route index element = { <Welcome /> } />
      <Route path='/about' element={ <About /> } />
      <Route path='/services' element={ <Services /> } />
      <Route path='/cases' element={ <Cases /> } />
      <Route path='/users' element={ <Users /> } />
      <Route path="/users/:userId" loader={loader} element={ <UserPage /> } errorElement={ <ErrorPagge /> } />
      <Route path="*" element={ <ErrorPagge /> } />
    </Route>
  )
)

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <RouterProvider router={router} />  
);

async function loader({params}){
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  if(!response.ok) {console.log(`HTTP error! status: ${response.status}`); return false;}
  else {
    const jsonData = await response.json();
    const user = jsonData.filter(user => user.username	=== params.userId);
    return user[0];
  }
}

