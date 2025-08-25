import styled from 'styled-components';

export const ProductStyle = styled.section`
    width: 100%;
    padding-top: 60px;
    text-align: center;
    h2 {
        color: var(--Main-Black, #000);
        text-align: center;

        /* Lush/36 */
        font-family: 'Lush Handwritten WLat Bold', sans-serif;
        font-size: 36px;
        font-style: normal;
        font-weight: 700;
        line-height: normal;
    }
    .pic1 {
        margin-bottom: 36px;
        img {
            width: 304px;
        }
    }
    .pic2 {
        text-align: right;
        margin-bottom: 40px;
        img {
            width: 304px;
        }
    }
    button {
        display: flex;
        width: 260px;
        height: 40px;
        padding: 10px;
        justify-content: center;
        align-items: center;
        gap: 4px;
        flex-shrink: 0;
        border: 0.5px solid var(--Sub-Lime, #b6d72a);
        background: #000;
        backdrop-filter: blur(1px);
        color: #fff;
        text-align: center;
        font-family: Pretendard;
        font-size: 12px;
        font-style: normal;
        font-weight: 500;
        line-height: normal;
        margin-left: 65px;
        margin-bottom: 85px;
    }
`;
