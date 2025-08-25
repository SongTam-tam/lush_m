import React from 'react';
import { MainNewStyle } from './style';
import NewList from './newlist/NewList';

const MainNew = () => {
    return (
        <MainNewStyle>
            <h2>NEW ARRIVAL</h2>
            <NewList />
        </MainNewStyle>
    );
};

export default MainNew;
