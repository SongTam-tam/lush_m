import React from 'react';
import { MainStyle } from './style';
import MainVisual from '../../component/main/visual/MainVisual';
import BestSeller from '../../component/main/content1/BestSeller';
import MainNew from '../../component/main/content2/MainNew';
import MainReview from '../../component/main/content3/MainReview';
import Product from '../../component/main/content4/Product';
import Wonder from '../../component/main/content5/Wonder';
import MainHara from '../../component/main/content6/MainHara';
import MainValue from '../../component/main/content7/MainValue';

const Main = () => {
    return (
        <MainStyle>
            <MainVisual />
            <BestSeller />
            <MainNew />
            <MainReview />
            <Product />
            <Wonder />
            <MainHara />
            <MainValue />
        </MainStyle>
    );
};

export default Main;
