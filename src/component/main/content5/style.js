import styled from 'styled-components';

export const WonderStyle = styled.section`
    width: 100%;
    overflow: hidden;
    height: 268px;
    position: relative;
    h2 {
        position: absolute;
        top: 0;
        left: -250px;
        text-transform: uppercase;
        color: var(--GrayScale-5, #dbdbdb);
        font-size: 30px;
        font-style: normal;
        font-weight: 700;
        line-height: normal;
        white-space: nowrap;
        &:nth-child(2) {
            font-family: 'Lush Handwritten WLat Bold', sans-serif;
            top: 36px;
            left: -250px;
            span {
                font-family: 'Lush Handwritten WLat Bold', sans-serif;
            }
        }
        span {
            color: var(--GrayScale-3, #aaa);
            font-family: 'Lush Handwritten WLat';
            font-size: 30px;
            font-style: normal;
            font-weight: 700;
            line-height: normal;
        }
    }
    .txtBox {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        top: 129px;
        color: var(--Main-DarkGray, #353535);
        text-align: center;
        font-family: Pretendard;
        font-size: 14px;
        font-style: normal;
        font-weight: 300;
        line-height: 18px; /* 128.571% */
        white-space: nowrap;
        span {
            color: var(--Main-DarkGray, #353535);
            font-family: Pretendard;
            font-size: 14px;
            font-style: normal;
            font-weight: 600;
            line-height: 18px;
        }
    }
    strong {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        top: 188px;
        color: var(--GrayScale-3, #aaa);
        text-align: center;
        font-family: Pretendard;
        font-size: 10px;
        font-style: normal;
        font-weight: 400;
        line-height: normal;
    }
`;
