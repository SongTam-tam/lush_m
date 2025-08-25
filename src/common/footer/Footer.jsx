import React from 'react';
import { FooterStyle } from './style';

const Footer = () => {
    return (
        <FooterStyle>
            <div className="content1">
                <div className="textcon1">
                    <p className="con1">
                        <span>고객센터</span>
                        <span>webmaster@lush.co.kr</span>
                    </p>
                    <p className="con1">
                        <span>고객센터</span>
                        <span>webmaster@lush.co.kr</span>
                    </p>
                </div>
                <div className="lush-tok">
                    <p>
                        <img src="/images/talk.png"></img>러쉬톡 시작하기
                    </p>
                </div>
            </div>
            <div className="content2">
                <ul>
                    <li>개인정보처리방침</li>
                    <li>영상정보관리지침</li>
                    <li>이용약관</li>
                </ul>
                <p>서울 강남구 학동로 336 (메이트리 빌딩(matree B/D)) 1층 주식회사 러쉬코리아</p>
                <ul>
                    <li>사업자 등록번호 201-81-77964</li>
                    <li>대표이사 우미령</li>
                </ul>
                <ul>
                    <li>통신판매업 신고번호 2012-서울서초-0647</li>
                    <li>개인정보보호책임자 장승웅</li>
                </ul>
                <p>COPYRIGHT © LUSHKOREA.CO.LTD.ALL RIGHTS RESERVED.</p>
            </div>
            <h2>
                <img src="/images/LOGO.png" alt="" />
            </h2>
        </FooterStyle>
    );
};

export default Footer;
