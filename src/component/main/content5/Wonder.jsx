import React from 'react';
import { WonderStyle } from './style';

const Wonder = () => {
    return (
        <WonderStyle>
            <h2>
                <span>최고의 신선함</span>과 <span>윤리적 아름다움</span>으로 세상을 변화시킨다
            </h2>
            <h2>
                Hello gorgeous… welcome to the <span>wonderful world of Lush</span>
            </h2>
            <div className="txtBox">
                <p>
                    러쉬는 자연에서 얻은
                    <span>신선한 재료</span>와
                </p>
                <p>
                    동물실험을 하지 않는
                    <span>정직한 재료</span>를 사용하여
                </p>
                <p>
                    모든 제품을
                    <span>손으로 만듭니다.</span>
                </p>
            </div>
            <strong>{`더불어 공정 거래, 인권 보호, 포장 최소화 등 다양한
캠페인 활동을 통해 기업 윤리와 신념을 알리고 있습니다.`}</strong>
        </WonderStyle>
    );
};

export default Wonder;
