
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import './index.css';

import Navbar from './landing_page/Navbar';
import Login from './landing_page/login/Login';

import HomePage from './landing_page/home/HomePage';
import About from './landing_page/about/AboutPage';
import Products from './landing_page/products/Products';
import Pricing from './landing_page/pricing/PricingPage';
import Signup from './landing_page/signup/Signup';
import NotFound from './NotFound';
import SupportPage from './landing_page/support/SupportPage';

const root = ReactDOM.createRoot(
    document.getElementById('root')
);

root.render(
    <BrowserRouter>
        <Navbar />

        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    </BrowserRouter>
);

