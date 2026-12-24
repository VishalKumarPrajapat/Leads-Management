   import { BrowserRouter } from 'react-router-dom';
   import { ToastContainer } from 'react-toastify';
   import AppRoutes from './routes/AppRoutes';

   function App() {
     return (
       <>
         <BrowserRouter>
           <AppRoutes />
         </BrowserRouter>
         {/* Toaster Configuration */}
         <ToastContainer 
           position="top-right" 
           autoClose={3000} 
           hideProgressBar={false} 
           newestOnTop={false} 
           closeOnClick 
           rtl={false} 
           pauseOnFocusLoss 
           draggable 
           pauseOnHover 
           theme="light" 
         />
       </>
     );
   }

   export default App;