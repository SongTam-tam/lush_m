import styled from 'styled-components';

export const HeaderStyle = styled.header`
    width: 100%;
    background-color: transparent;
    /* background-color: #000; */
    position: fixed;
    z-index: 100;
    left: 0;
    top: 0;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
    h1 {
        display: flex;
        align-items: center;
        justify-content: center;
        a {
            display: flex;
            align-items: center;
            justify-content: center;
            img {
                width: 58px;
            }
        }
    }
`;
