import React from 'react';

const NewItem = ({ item }) => {
    const { img, title, price, category } = item;
    return (
        <div>
            <img src={img} alt="" />
            <div className="text">
                <strong>{title}</strong>
                <span>{category}</span>
                <p>₩{price}</p>
            </div>
        </div>
    );
};

export default NewItem;
