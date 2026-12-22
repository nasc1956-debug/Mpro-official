/* =========================================================
   M PRO 공식 홈페이지 설정 파일 (config.js)
   ---------------------------------------------------------
   ※ 화면에 보이는 문구·링크를 바꿀 때 이 파일만 수정하면 됩니다.

   [googleFormUrl 사용 방법]
   3단계에서 Google Forms 신청서를 만들면, 그 '보내기 링크'를
   아래 googleFormUrl 값에 그대로 붙여넣으세요.

       googleFormUrl: "https://forms.gle/xxxxxxxx",

   - 값이 비어 있으면 : '신청서 폼으로 접수' 버튼이 자동으로
                        이메일 문의(mailto)로 연결되고,
                        "온라인 신청서 준비 중" 안내가 표시됩니다.
   - 값이 들어가면     : 모든 '신청서 폼으로 접수' 버튼이
                        새 창에서 해당 Google Form으로 연결됩니다.
   ========================================================= */

window.MPRO_CONFIG = {
  /* 브랜드·공개 연락처 (전화번호는 사용하지 않습니다) */
  brandName: "M PRO",
  email: "nasc1956@naver.com",
  blogUrl: "https://blog.naver.com/mprokr",
  address: "부산시 연제구 고분로20번길 60",

  /* Google Forms 신청서 링크 (3단계에서 생성 후 입력) */
  googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSehlgDoenZRu8S5RiZ1VwG6GcmlK5D7wbtOD1E41wPeP3nlLg/viewform",

  /* 이메일 문의 기본 제목 (분야 선택 시 뒤에 분야명이 붙습니다) */
  mailSubjectDefault: "M PRO 제작 의뢰 문의"
};
