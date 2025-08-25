import React from 'react';
import { MainReviewsStyle } from './style';

const MainReview = () => {
    return (
        <MainReviewsStyle>
            <h2>
                <img src="/images/main/txt.png" alt="" />
            </h2>
            <p>여름의 초록 내음이 가득한 8월,</p>
            <p>러쉬와 함께 어떤날들을 보내고 계신가요?</p>
            <p>
                구매하신 제품과
                <span> 이야기를 남겨주신 모든 분께 파워를,</span>
            </p>
            <p>
                <span>추첨을 통해 선정한 세 분께는 깜짝선물</span>을 드립니다.
            </p>
            <div>파워는 무엇이고, 어떻게 쓰이나요?</div>
        </MainReviewsStyle>
    );
};

export default MainReview;
