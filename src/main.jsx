import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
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
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
