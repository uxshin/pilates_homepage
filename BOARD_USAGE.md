# Pilates Illy 게시판 사용 가이드

## 🎯 주요 기능

### ✅ 완료된 기능
1. **게시판 섹션** - 메인 페이지에 최신 4개 게시글 표시 (PC/모바일 동일)
2. **게시글 상세 페이지** - SEO 최적화 (react-helmet-async)
3. **관리자 인증** - Supabase Auth를 통한 로그인
4. **리치 텍스트 에디터** - React Quill (이미지 업로드 지원)
5. **이미지 저장소** - Supabase Storage (Private Bucket)

## 🚀 빠른 시작

### 테스트용 샘플 게시물 생성 (추천)
가장 빠르게 게시판을 확인하려면, 브라우저 콘솔(F12)에서 다음 코드를 실행하세요:

```javascript
fetch('https://ulawcrawsmcwjsducthe.supabase.co/functions/v1/make-server-c526aa4e/create-sample-posts', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' }
})
.then(res => res.json())
.then(data => {
  console.log('✅ Sample posts created:', data);
  window.location.reload(); // 페이지 새로고침
})
.catch(error => console.error('❌ Error:', error));
```

실행 후 페이지가 자동으로 새로고침되며 게시판에 4개의 샘플 게시물이 표시됩니다!

## 📋 사용 방법

### 1️⃣ 관리자 계정 생성
게시글을 직접 작성하려면 관리자 계정이 필요합니다.
브라우저 콘솔에서 다음 코드를 실행하세요:

```javascript
fetch('https://ulawcrawsmcwjsducthe.supabase.co/functions/v1/make-server-c526aa4e/signup', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'admin@pilatesilly.com',
    password: 'your-secure-password',
    name: 'Admin'
  })
})
.then(res => res.json())
.then(data => console.log('✅ Success:', data))
.catch(error => console.error('❌ Error:', error));
```

### 2️⃣ 관리자 로그인
1. 메인 페이지 우측 상단의 **"Admin"** 링크 클릭
2. 또는 직접 `/admin/login` 주소로 이동
3. 생성한 이메일과 비밀번호로 로그인

### 3️⃣ 게시글 작성
1. 로그인 후 자동으로 글쓰기 페이지로 이동
2. **분류 선택**: 공지, 이벤트, 소식, 안내
3. **제목 입력**
4. **내용 작성**: 
   - 텍스트 포맷팅 (굵게, 기울임, 밑줄 등)
   - 이미지 업로드: 툴바의 이미지 아이콘 클릭
   - 링크 추가 가능
5. **게시글 작성** 버튼 클릭

### 4️⃣ 게시글 확인
- 메인 페이지 "게시판" 섹션에서 최신 4개 게시글 확인
- 게시글 클릭 시 상세 페이지로 이동
- 상세 페이지는 검색엔진 최적화(SEO) 적용됨

## 🎨 디자인 특징
- 프리미엄 블랙 & 화이트 모노톤 디자인 유지
- Playfair Display (타이틀), Pretendard (본문) 폰트
- 미니멀하고 여백 중심의 레이아웃
- 반응형 디자인 (모바일/PC 동일하게 4개 게시물 표시)

## 🔒 보안 참고사항
- 게시글 작성/수정/삭제는 인증된 관리자만 가능
- 이미지는 Private Bucket에 저장되며 Signed URL로 제공
- 게시글 조회는 누구나 가능 (공개)

## 📱 주요 페이지
- `/` - 메인 페이지 (게시판 섹션 포함)
- `/post/:id` - 게시글 상세 페이지
- `/admin/login` - 관리자 로그인
- `/admin/write` - 게시글 작성 (로그인 필요)