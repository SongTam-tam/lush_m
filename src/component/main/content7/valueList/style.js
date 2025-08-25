import styled from 'styled-components';

export const MainValueListStyle = styled.div`
    width: 100%;
    .swiper {
        width: 100%;
        height: 260px;
        position: relative;
    }

    .swiper-slide {
        .bg {
            position: absolute;
            left: 0;
            top: 0;
            width: 100vw;
            img {
                width: 100vw;
                height: 260px;
            }
        }
        .pic {
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            top: 55px;
            width: 45px;
            display: flex;
            align-items: center;
            justify-content: center;
            img {
                width: 45px;
            }
        }
        p {
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            top: 96px;
            color: var(--Main-white, #fff);
            text-align: center;
            font-family: Pretendard;
            font-size: 20px;
            font-style: normal;
            font-weight: 500;
            white-space: nowrap;
            line-height: normal;
        }
        strong {
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            top: 124px;
            color: var(--GrayScale-5, #dbdbdb);
            text-align: center;
            font-family: Pretendard;
            font-size: 10px;
            font-style: normal;
            font-weight: 500;
            line-height: normal;
            white-space: nowrap;
        }
        .box {
            position: absolute;
            left: 50%;
            top: 165px;
            transform: translateX(-50%);
            display: flex;
            width: 260px;
            height: 40px;
            justify-content: center;
            align-items: center;
            gap: 7px;
            flex-shrink: 0;
            border: 0.5px solid #919191;
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(1px);
            span {
                color: var(--Main-white, #fff);
                text-align: center;
                font-family: Pretendard;
                font-size: 12px;
                font-style: normal;
                font-weight: 500;
                line-height: normal;
            }
        }
    }
    .swiper-button-next {
        background-image: url(./images/main/arrow-right.png);
        background-position: 50% 50%;
        background-repeat: no-repeat;
        background-size: cover;
        width: 24px;
        height: 24px;
        &::after {
            content: none;
        }
        &.swiper-button-disabled {
            &::after {
                content: none;
            }
        }
    }
    .swiper-button-prev {
        background-image: url(./images/main/arrow-left.png);
        background-position: 50% 50%;
        background-repeat: no-repeat;
        background-size: cover;
        width: 24px;
        height: 24px;
        &::after {
            content: none;
        }
        &.swiper-button-disabled {
            &::after {
                content: none;
            }
        }
    }
`;
