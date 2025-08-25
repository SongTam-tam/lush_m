import styled from 'styled-components';

export const FooterStyle = styled.footer`
    width: 100%;
    height: 240px;
    background-color: #000;
    position: relative;
    color: var(--GrayScale-4, #cacaca);
    box-sizing: border-box;
    padding-top: 37px;
    /* padding-left: 68px; */
    &::after {
        width: 352px;
        height: 0.6px;
        background: #353535;
        content: '';
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        top: 87px;
    }
    .content1 {
        display: flex;
        gap: 18px;
        align-items: center;
        margin-left: 68px;
        .textcon1 {
            display: flex;
            flex-direction: column;
            gap: 8px;
            .con1 {
                display: flex;
                gap: 8px;
                span {
                    color: var(--GrayScale-4, #cacaca);
                    font-size: 8px;
                    font-style: normal;
                    font-weight: 500;
                    line-height: normal;
                }
            }
        }
        .lush-tok {
            width: 115px;
            height: 35px;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 0.5px solid var(--GrayScale-3, #aaa);
            background: rgba(255, 255, 255, 0.1);
            p {
                display: flex;
                justify-content: center;
                align-items: center;
                gap: 5px;
                color: var(--GrayScale-3, #aaa);
                font-size: 8px;
                font-style: normal;
                font-weight: 400;
                line-height: normal;
            }
        }
    }
    .content2 {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        top: 102px;
        color: var(--GrayScale-3, #aaa);
        font-size: 8px;
        font-style: normal;
        font-weight: 500;
        line-height: normal;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        white-space: nowrap;
        ul {
            &:nth-child(3) {
                margin-bottom: 0;
            }
            &:nth-child(4) {
                margin-bottom: 0;
                li {
                    &::after {
                        right: -10px;
                    }
                }
            }
            display: flex;
            gap: 20px;
            margin-bottom: 4px;
            li {
                position: relative;
                &:last-child {
                    &::after {
                        content: none;
                    }
                }
                &::after {
                    width: 0.5px;
                    height: 7px;
                    background: #353535;
                    content: '';
                    position: absolute;
                    top: 50%;
                    right: -9px;
                    transform: translateY(-50%);
                }
            }
        }
    }
    h2 {
        position: absolute;
        transform: translateX(-50%);
        left: 50%;
        bottom: 35px;
        img {
            width: 60px;
        }
    }
`;
