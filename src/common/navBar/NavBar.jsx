import React from 'react';
import { NavStyle } from './style';
import { Link } from 'react-router-dom';
import { IoMdMenu } from 'react-icons/io';
import { GoHome } from 'react-icons/go';
const NavBar = () => {
    return (
        <NavStyle>
            <ul>
                <li>
                    <Link to="/">
                        <i>
                            <IoMdMenu />
                        </i>
                        전체메뉴
                    </Link>
                </li>
                <li>
                    <Link to="/">
                        <i>
                            <IoMdMenu />
                        </i>
                        전체메뉴
                    </Link>
                </li>
                <li>
                    <Link to="/">
                        <i>
                            <GoHome />
                        </i>
                        전체메뉴
                    </Link>
                </li>
                <li>
                    <Link to="/">
                        <i>
                            <IoMdMenu />
                        </i>
                        전체메뉴
                    </Link>
                </li>
                <li>
                    <Link to="/">
                        <i>
                            <IoMdMenu />
                        </i>
                        전체메뉴
                    </Link>
                </li>
            </ul>
            <div className="bar"></div>
        </NavStyle>
    );
};

export default NavBar;
