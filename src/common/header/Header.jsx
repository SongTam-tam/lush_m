import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { HeaderStyle } from './style';
import HeaderMenu from './menu/Menu';
const Header = () => {
    return (
        <HeaderStyle>
            <h1 className="logo">
                <Link to="/">
                    <img src="./images/LOGO.png" alt="" />
                </Link>
            </h1>
            <HeaderMenu />
        </HeaderStyle>
    );
};

export default Header;
