import React, { useState } from 'react';
import { NewListStyle } from './style';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import { Navigation } from 'swiper/modules';
import newData from '../../../../assets/api/shopNewData';
import NewItem from './NewItem';
const NewList = () => {
    const [data, setData] = useState(newData);
    return (
        <NewListStyle>
            <Swiper
                navigation={true}
                modules={[Navigation]}
                spaceBetween={20}
                className="mySwiper"
                loop={true}
            >
                {data.map((item, idx) => (
                    <SwiperSlide key={item.id}>
                        <NewItem item={item} />
                    </SwiperSlide>
                ))}
            </Swiper>
        </NewListStyle>
    );
};

export default NewList;
