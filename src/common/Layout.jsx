import React from 'react';
import Header from './header/Header';
import Footer from './footer/Footer';
import { Outlet } from 'react-router-dom';
import NavBar from './navBar/NavBar';
const Layout = () => {
    return (
        <div className="wrap" style={{ maxWidth: 390, margin: 'auto', position: 'relative' }}>
            <Header />
            <main>
                <Outlet />
                <NavBar />
            </main>

            <Footer />
        </div>
    );
};

export default Layout;
