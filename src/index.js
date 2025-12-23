//dit is de root file van onze app
//alles wat hier ingeladen wordt wordt toegepast op alle elementen in onze app

//hier wordt react geimporteerd
import React from 'react';
import ReactDOM from 'react-dom/client';
//hier importeer ik ook de css deze is dus nu globaal bereikbaar 
import './index.css';

//ik importeer de pagina s naar waar ik wil navigeren 
import Contact from './Contactform';
import App from './App';
import './firebase';

import reportWebVitals from './reportWebVitals';
//hier importeer ik de router die zal ervoor zorgen dat ik kan navigeren naar de verschillende pagina s 
//zonder dqat deze worden herladen
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

 //hier zeggen we alles dat hier wordt ingeladen dat dit de root is van ons project 
 //dus alle aanpqassingen hier zijn voor de backbonen van onze app
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  //StrictMode zegt dat alles wat je schrijft strict is dit will zeggen dat de code 100% moet kloppen 
  <React.StrictMode>
    <Router>
      <Routes>
        <Route
         //we zetten de router op de root 
         //nu kunnen we die over heel onze app gebruiken 
          path="/"
          element={
            //app wordt nu getoont als we de webapp opstarten 
            //moest ik dit veranderen naar mijn contact from wordt dit getoont
            //er onder heb ik dan ook nog 2 route s toegevoegd waar ik dan naar toe kan navigeren met link 
            <App />
          }
        />

        <Route path="/App" element={<App />} />
        <Route path="/Contactform" element={<Contact />} />
      </Routes>
    </Router>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
