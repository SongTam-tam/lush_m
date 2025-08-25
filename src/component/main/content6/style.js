import styled from 'styled-components';

export const MainHaraStyle = styled.section`
    width: 100%;
    height: 300px;
    background-image: url(/images/main/HARA.png);
    background-repeat: no-repeat;
    background-size: cover;
    background-position: 0 0;
    box-sizing: border-box;
    padding-top: 54px;
    margin-bottom: 128px;
    position: relative;
    .fi {
        color: var(--GrayScale-6, #ededed);
        text-align: center;
        font-family: Pretendard;
        font-size: 16px;
        font-style: normal;
        font-weight: 600;
        line-height: normal;
        margin-bottom: 2px;
    }
    .se {
        color: var(--GrayScale-6, #ededed);
        text-align: center;
        font-family: Pretendard;
        font-size: 16px;
        font-style: normal;
        font-weight: 600;
        line-height: normal;
    }
    h2 {
        margin-top: 31px;
        text-align: center;
        img {
            width: 72px;
        }
        span {
            display: block;
            color: var(--GrayScale-2, #848484);
            font-family: Pretendard;
            font-size: 6px;
            font-style: normal;
            font-weight: 500;
            line-height: normal;
            em {
                color: var(--Sub-Lime, #b6d72a);
                font-family: Pretendard;
                font-size: 6px;
                font-style: normal;
                font-weight: 500;
                line-height: normal;
            }
        }
    }
    h3 {
        color: var(--GrayScale-2, #848484);
        font-family: 'Lush Handwritten WLat Bold', sans-serif;
        font-size: 20px;
        font-style: normal;
        line-height: normal;
        text-transform: uppercase;
        text-align: center;
        margin-bottom: 18px;
    }
    div {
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
        box-sizing: border-box;
        margin-left: 66.5px;
        p {
            display: flex;
            justify-content: center;
            align-items: center;
            color: var(--Main-white, #fff);
            text-align: center;
            font-family: Pretendard;
            font-size: 12px;
            font-style: normal;
            font-weight: 500;
            line-height: normal;
            img {
                width: 35px;
                margin-right: 7px;
            }
        }
    }
    ul {
        position: absolute;
        bottom: -128px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        li {
            img {
                width: 83px;
                height: 128px;
            }
        }
    }
`;
