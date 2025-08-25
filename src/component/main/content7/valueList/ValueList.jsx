import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import valueData from '../../../../assets/api/mainValueData';
import { MainValueListStyle } from './style';
import ValueItem from './ValueItem';
import { Navigation } from 'swiper/modules';
const ValueList = () => {
    const [valueD, setValueD] = useState(valueData);
    return (
        <MainValueListStyle>
            <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
                {valueD.map((item) => (
                    <SwiperSlide key={item.id}>
                        <ValueItem item={item} />
                    </SwiperSlide>
                ))}
            </Swiper>
        </MainValueListStyle>
    );
};

export default ValueList;
