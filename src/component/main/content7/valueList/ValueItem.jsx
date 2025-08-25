import React from 'react';

const ValueItem = ({ item }) => {
    const { id, img, icons, onClass, desc, subtitle, em } = item;
    return (
        <div>
            <div className="bg">
                <img src={img} alt="" />
            </div>
            <div className="pic">
                <img src={icons} alt="" />
            </div>
            <p>{desc}</p>
            <strong>{subtitle}</strong>
            <div className="box">
                <span>{em}</span>
            </div>
        </div>
    );
};

export default ValueItem;
