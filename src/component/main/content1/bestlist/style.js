import styled from 'styled-components';

export const BestListStyle = styled.div`
    width: 100%;
    position: relative;
    overflow: hidden;
    .swiper {
        width: 240px;
        height: 240px;
        overflow: visible;
        position: relative;
    }
    .swiper-wrapper {
        position: absolute;
        top: 0;
        left: -265px;
    }
    .swiper-slide {
        text-align: center;
        font-size: 18px;
        display: flex;
        justify-content: center;
        align-items: center;
        width: 240px;
        height: 240px;
        div {
            width: 240px;
            height: 240px;
            border: 1px solid #e0e0e0;
            background: url(<path-to-image>) lightgray 50% / cover no-repeat;
            img {
                width: 240px;
                height: 240px;
            }
        }
    }
`;
