import React from 'react';
import { MenuStyle } from './style';
import { FiSearch } from 'react-icons/fi';
import { CgMenuRightAlt } from 'react-icons/cg';
const HeaderMenu = () => {
    return (
        <MenuStyle>
            <li>
                <i>
                    <FiSearch />
                </i>
            </li>
            <li>
                <i>
                    <CgMenuRightAlt />
                </i>
            </li>
        </MenuStyle>
    );
};

export default HeaderMenu;
