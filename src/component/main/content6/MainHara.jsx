import React from 'react';
import { MainHaraStyle } from './style';

const MainHara = () => {
    return (
        <MainHaraStyle>
            <p className="fi">몸을 위한 케어는 많은데</p>
            <p className="se">마음은 누가 돌봐줄까?</p>
            <h2 className="logo">
                <img src="/images/hara_color.png" alt="" />
                <span>
                    자연이 만든 레시피로 힐링<em>하다</em>
                </span>
            </h2>
            <h3>a moment for me</h3>
            <div>
                <p>
                    <img src="/images/hara_color.png" alt="" />
                    알아보기
                </p>
            </div>
            <ul>
                <li>
                    <img src="./images/main/HARA_img0.png" alt="" />
                </li>
                <li>
                    <img src="./images/main/HARA_img1.png" alt="" />
                </li>
                <li>
                    <img src="./images/main/HARA_img2.png" alt="" />
                </li>
                <li>
                    <img src="./images/main/HARA_img3.png" alt="" />
                </li>
                <li>
                    <img src="./images/main/HARA_img4.png" alt="" />
                </li>
            </ul>
        </MainHaraStyle>
    );
};

export default MainHara;
