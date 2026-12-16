// Imported libraries
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// import { BrowserRouter, Routes, Route } from 'react-router';

// Imported css style sheets
//import './index.css'

// Other imports
import App from './App.jsx';

// BrowserRouter + Routes   -   TODO: Implement after lecture
// <BrowserRouter>
//   <Routes>
//     <Route path="/" element={<App/>}>
//       <Route index element={<p>Home</p>} />
//       <Route path="one" element={<p>Page one</p>} />
//       <Route path="two" element={<p>Page two</p>} />
//       <Route path="three" element={<p>Page three</p>} />
//     </Route>
//   </Routes>
// </BrowserRouter>

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
