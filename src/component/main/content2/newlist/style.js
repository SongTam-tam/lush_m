import styled from 'styled-components';

export const NewListStyle = styled.div`
    width: 100%;
    /* overflow: hidden; */
    margin-bottom: 134px;
    .swiper {
        width: 240px;
        height: 240px;
        overflow: visible;
        position: relative;
    }
    .swiper-wrapper {
        position: absolute;
        top: 0;
        left: -260px;
    }
    .swiper-slide {
        text-align: center;
        font-size: 18px;
        /* Center slide text vertically */
        display: flex;
        justify-content: center;
        align-items: center;
        width: 240px;
        height: 240px;
        div {
            width: 240px;
            height: 240px;
            position: relative;
            img {
                width: 240px;
                height: 240px;
            }
        }
        .text {
            display: none;
        }
    }
    .swiper-slide-next {
        border: 1px solid #b6d72a;
        .text {
            display: block;
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            top: 260px;
            strong {
                text-align: center;
                display: block;
                color: #000;
                text-align: center;
                font-size: 16px;
                font-style: normal;
                font-weight: 600;
                line-height: normal;
                white-space: nowrap;
                margin-bottom: 2px;
            }
            span {
                margin-bottom: 4px;
                text-align: center;
                display: block;
                color: #454545;
                text-align: center;
                font-size: 8px;
                font-style: normal;
                font-weight: 300;
                line-height: normal;
                white-space: nowrap;
            }
            p {
                white-space: nowrap;
                color: var(--Main-DarkGray, #353535);
                text-align: center;
                text-align: center;
                font-size: 14px;
                font-style: normal;
                font-weight: 500;
                line-height: normal;
            }
        }
    }
    .swiper-button-prev {
        position: absolute;
        top: 135px;
        left: -60px;
        background-image: url(/images/main/arrow-left.png);
        background-repeat: no-repeat;
        background-position: 50% 50%;
        background-size: cover;
        width: 25px;
        height: 25px;
        &::after {
            content: none;
        }
    }
    .swiper-button-next {
        position: absolute;
        top: 135px;
        right: -60px;
        background-image: url(/images/main/arrow-right.png);
        background-repeat: no-repeat;
        background-position: 50% 50%;
        background-size: cover;
        width: 25px;
        height: 25px;
        &::after {
            content: none;
        }
    }
`;
