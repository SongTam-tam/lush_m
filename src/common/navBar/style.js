import styled from 'styled-components';

export const NavStyle = styled.nav`
    position: fixed;
    left: 0;
    bottom: 0;
    width: 100%;
    background-color: #f9f9f9;
    height: 84px;
    z-index: 100;
    ul {
        display: flex;
        gap: 4px;
        li {
            &:hover {
                a {
                    color: #b6d72a;
                    i {
                        color: #b6d72a;
                    }
                }
            }
            a {
                width: 75px;
                height: 50px;
                display: flex;
                align-items: center;
                flex-direction: column;
                color: var(--GrayScale-3, #aaa);
                text-align: center;
                font-size: 10px;
                font-weight: 600;
                line-height: normal;
                letter-spacing: -0.24px;
                box-sizing: border-box;
                padding-top: 10px;
                i {
                    display: block;
                    font-size: 18px;
                    color: #aaa;
                }
            }
        }
    }
    .bar {
        cursor: pointer;
        position: absolute;
        left: 50%;
        bottom: 8px;
        transform: translateX(-50%);
        width: 134px;
        height: 5px;
        border-radius: 100px;
        background: var(--Label-Color-Light-Primary, #000);
    }
`;
