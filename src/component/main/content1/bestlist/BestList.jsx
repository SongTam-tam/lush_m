import React, { useState } from 'react';
import 'swiper/css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { BestListStyle } from './style';
import bestData from '../../../../assets/api/shopBestData';
import BestItem from './BestItem';
const BestList = () => {
    const [data, setData] = useState(bestData);
    return (
        <BestListStyle>
            <Swiper className="mySwiper" loop={true} spaceBetween={20}>
                {data.map((best) => (
                    <SwiperSlide key={best.id}>
                        <BestItem best={best} />
                    </SwiperSlide>
                ))}
            </Swiper>
        </BestListStyle>
    );
};

export default BestList;
