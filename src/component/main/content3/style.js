import styled from 'styled-components';

export const MainReviewsStyle = styled.section`
    width: 100%;
    background-image: url(/images/main/event_bg.png);
    background-size: cover;
    background-position: 0 0;
    background-repeat: no-repeat;
    height: 260px;
    position: relative;
    padding-top: 39px;
    text-align: center;
    h2 {
        text-align: center;
        img {
            width: 184px;
            height: 62px;
        }
        margin-bottom: 10px;
    }
    p {
        color: #fff;
        text-align: center;
        font-family: Pretendard;
        font-size: 10px;
        font-style: normal;
        font-weight: 400;
        line-height: 14px; /* 140% */
        span {
            color: #fff;
            font-family: Pretendard;
            font-size: 10px;
            font-style: normal;
            font-weight: 700;
            line-height: 14px;
        }
    }
    div {
        box-sizing: border-box;
        left: 50%;
        top: 180px;
        transform: translateX(-50%);
        position: absolute;
        display: flex;
        width: 260px;
        height: 40px;
        padding: 10px;
        justify-content: center;
        align-items: center;
        gap: 4px;
        flex-shrink: 0;
        border: 0.5px solid #919191;
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(1px);
        color: var(--Main-white, #fff);
        text-align: center;
        font-family: Pretendard;
        font-size: 12px;
        font-style: normal;
        font-weight: 500;
        line-height: normal;
        /* &:hover {
            color: #b6d72a;
        } */
    }
`;
