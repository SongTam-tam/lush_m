import styled from 'styled-components';

export const MainVisualStyle = styled.section`
    width: 100%;
    height: 889px;
    background-image: url(/images/main/BG.png);
    background-repeat: no-repeat;
    background-position: 0 0;
    background-size: cover;
    position: relative;
    h2 {
        position: absolute;
        top: 629px;
        left: 209px;
        color: var(--Main-white, #fff);
        text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.4);
        font-family: 'Lush Handwritten WLat Bold', sans-serif;
        font-size: 30px;
        font-style: normal;
        font-weight: 700;
        line-height: normal;
        white-space: pre-line;
    }
`;
