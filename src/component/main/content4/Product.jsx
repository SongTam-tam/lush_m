import React from 'react';
import { ProductStyle } from './style';

const Product = () => {
    return (
        <ProductStyle>
            <h2>OUR PRODUCT</h2>
            <div className="pic1">
                <img src="/images/main/Group_3.png" alt="" />
            </div>
            <div className="pic2">
                <img src="/images/main/Group_2.png" alt="" />
            </div>
            <button>제품 더보기</button>
        </ProductStyle>
    );
};

export default Product;
