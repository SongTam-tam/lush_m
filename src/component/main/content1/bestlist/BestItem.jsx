import React from 'react';

const BestItem = ({ best }) => {
    const { img } = best;
    return (
        <div>
            <img src={img} alt="" />
        </div>
    );
};

export default BestItem;
