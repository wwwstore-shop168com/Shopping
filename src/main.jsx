import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
// icon
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Provider } from './Addtocard/CardContext.jsx';

createRoot(document.getElementById('root')).render(
  <Provider>
    <BrowserRouter>
       <App />
    </BrowserRouter>
  </Provider>
);

