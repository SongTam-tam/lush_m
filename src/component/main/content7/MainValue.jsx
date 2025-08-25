import React from 'react';
import { MainValueStyle } from './style';
import ValueList from './valueList/ValueList';

const MainValue = () => {
    return (
        <MainValueStyle>
            <ValueList />
        </MainValueStyle>
    );
};

export default MainValue;
