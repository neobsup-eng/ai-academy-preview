/* 5안이 같이 쓰는 내용 부품. 내용은 원문(4-1~4-4) 그대로, 틀은 원문이 참고한 두 사이트 방식을 넣어 한 단계 올렸다.
   - 고상철 ai.ko372.com: 메인 = 기수 일정표(개강일·전체 회차 / 기간·시간·장소 줄 / 「1회 날짜 주제」 나열),
     기수별 구분, 수강생용 「제일 먼저 할 일 → 두 번째로 할 일」, 바로 쓰는 도구, 바닥글(수강 문의·무단 배포 금지·강사 로그인)
   - 오빠두 멤버십: 검색 + 많이 찾는 검색어, 화면마다 하위 탭, 숫자 3개, 「새·회원」 표시 카드 목록,
     「가입은 무료, 로그인하면 바로 열려요」 회원 혜택 + 카카오로 계속하기
   원칙: 메인 = 4-2 ①~⑤ 순서 + 작은 목록 / 메뉴 정확히 5개 / 공지·상담 = 모든 화면 아래 / 관리자 = admin.html.
   숫자·이름·문구는 확정 전이라 ○ 와 [ ] 로 둔다. */
const M = (tag, txt) => `<aside class="memo"><b>[${tag}]</b> ${txt}</aside>`;
const COURSE = '네오비 중개업 AI·AX 클래스';
const SHOWN = [3, 4, 5];   // 시안 비교 막대에 보일 안 번호(공개용은 publish_preview.py가 바꿈)
const GEN = '1기';

/* 메뉴 5개(4-1). sub = [하위 이름, 그 화면 안 구역 id] → 화면 위 하위 탭(오빠두 방식)과 펼침 메뉴에 쓴다 */
const NAV = [
  {k:'course', t:'과정 안내', sub:[['기수별 일정·수강료','courses'],['나에게 맞는 반(3문항)','quiz'],['과정 상세','detail']]},
  {k:'room', t:'내 강의실', lock:true, sub:[['제일 먼저 할 일','rm-step'],['두 번째로 할 일','rm-step'],['회차별 교안·과제','rm-lessons'],['진도·수료 배지','rm-prog'],['신청 내역','rm-orders']]},
  {k:'tools', t:'도구함', sub:[['부동산이지·이지허브','toolbox'],['무료 도구','freetools'],['프롬프트 모음·템플릿','tb-prompt']]},
  {k:'cases', t:'수강생 사례', sub:[['결과물(광고문·블로그·릴스)','cases'],['후기','cs-review'],['네이버 카페 「네오비」','cs-cafe']]},
  {k:'free', t:'무료강의', sub:[['처음이면 이 3개부터','fr-first'],['수준·주제별','fr-list'],['무료특강','fr-lecture'],['영상 자료 받기','fr-dl']]},
];
const HOT = ['매물 광고문','블로그','등기부','릴스','상담 문자'];   // 많이 찾는 검색어(예시 자리)

/* 화면별 부품 순서 */
const PAGES = {
  main:    ['hero','time','change','schedule','starter','others'],   // 4-2 ①~⑤ + 작은 목록
  course:  ['courses','quiz','detail'],
  room:    ['classroom'],
  tools:   ['toolbox','freetools'],
  cases:   ['cases'],
  free:    ['free'],
  landing: ['landing'],   // 메뉴 밖: 유튜브 설명란 링크로 들어오는 화면
  making:  ['making'],    // 메뉴 밖: 아래쪽 띠·바닥글에서 들어감
};
const PAGE_NAMES = {main:'메인', course:'과정 안내', room:'내 강의실', tools:'도구함', cases:'수강생 사례', free:'무료강의', landing:'영상 페이지', making:'제작 과정'};

const BLOCKS = {

/* ① 대표 과정 + 신청 — 고상철식 「일정표 머리」(개강일·전체 회차 / 기간·시간·장소)에 수강료·남은 자리·신청을 더함 */
hero: () => `
<section class="blk blk-hero" id="hero">
  <span class="badge">${GEN} 모집 중</span>
  <h1 class="hero-title">${COURSE} ${GEN}</h1>
  <p class="hero-promise">[한 문장 약속]</p>
  <p class="hero-sub">○월 ○일(○) 개강 · 전체 ○회차</p>
  <dl class="info">
    <div><dt>기간</dt><dd>○/○(○) ~ ○/○(○)</dd></div>
    <div><dt>시간</dt><dd>매주 ○요일 ○○:○○ ~ ○○:○○</dd></div>
    <div><dt>장소</dt><dd>○○○</dd></div>
    <div><dt>수강료</dt><dd>○○○,○○○원</dd></div>
    <div><dt>남은 자리</dt><dd><b>○</b> / ○석</dd></div>
  </dl>
  <a class="btn btn-pri btn-big" href="#apply">수강 신청하기</a>
  ${M('4-2 ① · 고상철 방식', '접속하면 메인이 곧 기수 일정표(개강일·회차·시간·장소). 여기에 과정명·한 문장 약속·수강료·남은 자리·신청 버튼 하나. 모집이 바뀌면 이 과정만 교체.')}
</section>`,

time: () => `
<section class="blk blk-time" id="time">
  <h2>AI로 줄어드는 시간</h2>
  <p class="blk-sub">측정: ○명 · ○○ 업무 · ○월 직접 잰 시간</p>
  ${['매물 광고문','블로그 한 편','상담 문자','등기부 설명'].map(t=>`
  <div class="tbar">
    <div class="lab"><span>${t}</span><span>예전 ○분 → 지금 ○분</span></div>
    <div class="bar before"></div><div class="bar after"></div>
  </div>`).join('')}
  ${M('4-2 ②', '중개 업무별 전후 막대(지피터스 「180분 → 10분」 방식). 실제로 잰 값만. 1기 전엔 대표님·직원 측정 → 기수가 쌓이면 수강생 값.')}
</section>`,

change: () => `
<section class="blk blk-change" id="change">
  <h2>수강 후 변화</h2>
  <div class="grid g3">
  ${[1,2,3].map(n=>`
    <div class="card">
      <h4>사례 ${n}</h4>
      <p class="small"><b>누가</b> ○○ 지역 · 경력 ○년</p>
      <p class="small"><b>무엇을 적용</b> ○○○</p>
      <p class="small"><b>무엇이 달라졌나</b> 블로그 발행 ○편 → ○편 · 문의 ○건 → ○건 · 들인 시간 ○분 → ○분</p>
      <p class="muted small">본인 동의 ✓ · 측정 방법: ○○○</p>
    </div>`).join('')}
  </div>
  ${M('4-2 ③', '누가(지역·경력), 무엇을 적용, 무엇이 달라졌나(블로그 발행 수, 문의 건수, 들인 시간). 본인 동의 + 측정 방법(몇 명, 어떤 업무).')}
</section>`,

/* ④ 회차별 일정표 — 고상철식 「1회 날짜 주제」 나열 + 회차마다 끝나면 남는 것 */
schedule: () => `
<section class="blk blk-schedule" id="schedule">
  <h2>${GEN} 회차별 일정표</h2>
  <ol class="slist">
    ${[1,2,3,4,5].map(n=>`<li><span class="no">${n}회</span><span class="dt">○/○(○)</span><span class="tp">[주제]</span><span class="lv">남는 것 · [ ]</span></li>`).join('')}
  </ol>
  ${M('4-2 ④ · 고상철 방식', '회차 · 날짜 · 주제를 한 줄씩. 네오비는 회차마다 「끝나면 남는 것」을 붙인다.')}
</section>`,

starter: () => `
<section class="blk blk-starter" id="starter">
  <h2>처음이라면 이 영상부터</h2>
  <div class="grid g3">
    ${[1,2,3].map(n=>`<a class="vcard" href="#p-landing"><div class="ph">무료 영상 ${n}</div><p class="small"><b>${n}.</b> [영상 제목] · ○분</p></a>`).join('')}
  </div>
  <div class="row-btns"><a class="btn btn-kakao" href="#alarm">다음 기수 알림 받기</a></div>
  ${M('4-2 ⑤', '무료 영상 3개, 다음 기수 알림 받기.')}
</section>`,

others: () => `
<section class="blk blk-others" id="others">
  <h3 style="font-size:15px">다른 과정 · 무료특강</h3>
  <ul class="small">
    <li>○○반 ○기 · ○월 예정</li>
    <li>○○반 ○기 · ○월 예정</li>
    <li>무료특강 · ○월 ○일 「○○○」</li>
  </ul>
  ${M('4-2', '다른 과정과 무료특강은 메뉴와 화면 아래 작은 목록으로만.')}
</section>`,

/* 과정 안내 — 고상철식 기수별 구분(1기·2기·지난 기수) */
courses: () => `
<section class="blk blk-courses" id="courses">
  <h2>정규과정 · 기수별 일정·수강료</h2>
  <div class="ft-tabs gen-tabs">
    <span class="chip on" data-gen="0">${GEN} · 모집 중</span><span class="chip" data-gen="1">○기 · 예정</span><span class="chip" data-gen="2">지난 기수</span>
  </div>
  <div class="gen-panel" data-gen="0">
    <dl class="info">
      <div><dt>개강</dt><dd>○월 ○일(○) · 전체 ○회차</dd></div>
      <div><dt>기간·시간</dt><dd>○/○ ~ ○/○ · 매주 ○요일 ○○:○○</dd></div>
      <div><dt>장소</dt><dd>○○○</dd></div>
      <div><dt>수강료</dt><dd>○○○,○○○원 · 남은 자리 ○석</dd></div>
    </dl>
    <div class="row-btns"><a class="btn btn-pri" href="#apply">신청</a><a class="btn" href="#p-main:schedule">회차별 일정표</a></div>
  </div>
  <div class="gen-panel" data-gen="1" hidden><p>○기 · ○월 예정 · 수강료 ○원</p><div class="row-btns"><a class="btn btn-kakao" href="#alarm">다음 기수 알림 받기</a></div></div>
  <div class="gen-panel" data-gen="2" hidden><p class="muted">지난 기수 일정 · 수강생 사례로 연결</p><a class="btn" href="#p-cases">수강생 사례</a></div>
  <h3 style="font-size:16px;margin-top:16px">다른 정규과정</h3>
  <ul class="small"><li>○○반 · ○기 ○월 · ○원</li><li>○○반 · ○기 ○월 · ○원</li></ul>
  ${M('4-1 과정 안내 · 고상철 방식', '정규과정 기수별 일정·수강료. 고상철 사이트의 「자동화 1기~4기」처럼 기수마다 일정표를 따로 둔다.')}
</section>`,

quiz: () => `
<section class="blk blk-quiz quiz" id="quiz">
  <h2>나에게 맞는 반</h2>
  <p class="blk-sub">3문항 진단</p>
  ${[1,2,3].map(q=>`<div class="q"><p>${q}. [문항 ${q}]</p>${[0,1,2].map(v=>`<span class="chip" data-q="${q}" data-v="${v}">[보기 ${v+1}]</span>`).join('')}</div>`).join('')}
  <div class="res"></div>
  ${M('4-1 과정 안내', '「나에게 맞는 반」 3문항 진단. 문항·추천 규칙은 확정 후.')}
</section>`,

detail: () => `
<section class="blk blk-detail" id="detail">
  <h2>과정 상세</h2>
  <p class="blk-sub">${COURSE} ${GEN}</p>
  <div class="grid g2">
    <div class="card"><h4>한 문장 약속</h4><p class="muted">[○○○]</p></div>
    <div class="card"><h4>개강일 · 회차 · 시간 · 장소 · 수강료</h4><p class="muted">○○○</p></div>
    <div class="card"><h4>회차별 일정 · 끝나면 남는 것</h4><p class="muted"><a href="#p-main:schedule">일정표 보기</a></p></div>
    <div class="card"><h4>줄어드는 시간 · 수강 후 변화</h4><p class="muted"><a href="#p-main:time">메인에서 보기</a></p></div>
  </div>
  <div class="row-btns"><a class="btn btn-pri" href="#apply">수강 신청하기</a></div>
  ${M('4-4', '이 과정 상세 페이지 틀(색·글꼴·카드)을 비즈아카데미 개편에 다시 쓴다.')}
</section>`,

/* 내 강의실 — 고상철식 수강생 순서(제일 먼저 할 일 → 두 번째로 할 일 → 강의실) */
classroom: () => `
<section class="blk blk-classroom" id="classroom">
  <div class="room-gate">
    <h2>내 강의실</h2>
    <p>수강생 전용입니다.</p>
    <div class="row-btns"><a class="btn btn-kakao" href="#login">로그인</a><button class="btn room-open">(시안용) 로그인 후 화면 보기</button></div>
  </div>
  <div class="room-in" hidden>
    <div class="locked-note"><span>[이름]님 · ${GEN} 수강 중</span><button class="btn room-close" style="padding:4px 10px">(시안용) 로그인 전으로</button></div>
    <h3 class="rm-h" id="rm-step">수업 전 준비 가이드</h3>
    <div class="prog"><i class="prep-bar"></i></div><p class="small muted prep-txt">0 / 2 완료</p>
    <div class="grid g2 prep">
      ${['제일 먼저 할 일','두 번째로 할 일'].map((s,i)=>`<div class="card step"><label><input type="checkbox"> <b>${i+1}. ${s}</b></label><ul class="small"><li>[항목] <a href="#">바로가기 →</a></li><li>[항목] <a href="#">바로가기 →</a></li></ul></div>`).join('')}
    </div>
    <h3 class="rm-h" id="rm-lessons">회차별 교안 · 과제</h3>
    <ol class="slist">${[1,2,3].map(n=>`<li><span class="no">${n}회</span><span class="dt">○/○</span><span class="tp">교안 <a href="#">받기</a> · 과제 <a href="#">제출</a></span><span class="lv">공개 동의 □</span></li>`).join('')}</ol>
    <div class="grid g3" style="margin-top:12px">
      <div class="card" id="rm-prog"><h4>진도</h4><div class="prog"><i style="width:35%"></i></div><p class="small muted">○ / ○회</p></div>
      <div class="card"><h4>수료 배지</h4><div class="ph" style="min-height:50px">배지</div></div>
      <div class="card" id="rm-orders"><h4>신청 내역</h4><p class="small">${COURSE} ${GEN} · ○/○</p></div>
    </div>
  </div>
  ${M('4-1 내 강의실 · 고상철 방식', '수업 전 준비 가이드(단계별 바로가기·체크) = 고상철 「제일 먼저 할 일 → 두 번째로 할 일」. 회차별 교안·과제, 진도, 수료 배지, 신청 내역. 과제 「공개 동의」한 것만 사례에 자동 게시(4-3).')}
</section>`,

/* 도구함 — 고상철식 바로 쓰는 도구 + 오빠두식 표시(무료·회원·외부) */
toolbox: () => `
<section class="blk blk-toolbox" id="toolbox">
  <h2>업무 프로그램 · 도구</h2>
  <p class="blk-sub">실제 중개사무소가 매일 쓰는 업무 프로그램(부동산이지)과 이어집니다</p>
  <div class="grid g4 tools">
    <a class="card tcard" href="https://bdseasy.com" target="_blank"><span class="tag">업무 프로그램 ↗</span><h4>부동산이지</h4></a>
    <a class="card tcard" href="#"><span class="tag">↗</span><h4>이지허브</h4></a>
    <a class="card tcard" href="#freetools"><span class="tag t-free">무료 3회</span><h4>매물 광고문 초안</h4></a>
    <a class="card tcard" href="#freetools"><span class="tag t-free">무료 3회</span><h4>등기부 쉬운 말 풀이</h4></a>
    <a class="card tcard" href="#freetools"><span class="tag t-free">무료 3회</span><h4>광고 표시항목 점검</h4></a>
    <a class="card tcard" href="#login" id="tb-prompt"><span class="tag t-mem">일부 무료 · 회원</span><h4>중개 프롬프트 모음</h4></a>
    <a class="card tcard" href="#login"><span class="tag t-mem">일부 무료 · 회원</span><h4>템플릿</h4></a>
  </div>
  ${M('4-1 도구함 / 4-3 차별점', '부동산이지·이지허브 바로가기, 중개 프롬프트 모음, 템플릿, 일부는 비회원도. 고상철=본인이 만든 소형 도구, 중개사 AI 클럽=회원이 만든 도구, 네오비=실제 업무 프로그램(부동산이지)과 연결.')}
</section>`,

freetools: () => `
<section class="blk blk-freetools ft" id="freetools">
  <h2>무료 도구</h2>
  <p class="blk-sub">가입 없이 무료 <b class="ft-n">3</b>회</p>
  <div class="ft-tabs">
    <span class="chip on" data-ft="0">매물 광고문 초안</span>
    <span class="chip" data-ft="1">등기부 쉬운 말 풀이</span>
    <span class="chip" data-ft="2">광고 표시항목 점검</span>
  </div>
  <textarea placeholder="[입력 칸]"></textarea>
  <div class="row-btns"><button class="btn btn-pri ft-run">AI로 만들기</button></div>
  <div class="out"><p class="small"><b>결과</b> [AI 결과]</p>
    <p class="small" style="margin:8px 0 0">관련 과정: <a href="#detail">${COURSE} ${GEN}</a></p></div>
  <div class="gate"><b>무료 3회를 모두 썼습니다.</b><div class="row-btns"><a class="btn btn-kakao" href="#login">카카오로 계속하기</a></div></div>
  ${M('4-3 무료 도구로 유입', '비회원 작은 도구 3개, 3회 정도 무료 후 카카오 가입, 결과 화면에서 해당 과정 안내. 횟수·월 예산 상한은 관리자 화면.')}
</section>`,

/* 수강생 사례 — 오빠두식 종류 탭 + 카드 목록 */
cases: () => `
<section class="blk blk-cases" id="cases">
  <h2>수강생 결과물</h2>
  <div class="ft-tabs gal-f"><span class="chip on" data-g="all">전체</span><span class="chip" data-g="ad">광고문</span><span class="chip" data-g="blog">블로그</span><span class="chip" data-g="reel">릴스</span></div>
  <div class="grid g3 gal">
    ${[['ad','광고문'],['blog','블로그'],['reel','릴스']].map(([k,t])=>`
    <div class="card" data-g="${k}"><span class="tag">${t}</span><div class="ph" style="min-height:70px;margin-top:6px">${t} 결과물</div>
      <p class="small" style="margin:6px 0 0">○기 · ○○구 ○○동 ***</p></div>`).join('')}
  </div>
  <h3 style="font-size:17px;margin-top:18px" id="cs-review">후기</h3>
  <div class="grid g2">
    <div class="card small">"[후기]" · ○기</div>
    <div class="card small">"[후기]" · ○기</div>
  </div>
  <div class="row-btns" id="cs-cafe"><a class="btn" href="#" target="_blank">질문·잡담은 네이버 카페 「네오비」 →</a></div>
  ${M('4-1 수강생 사례 / 4-3 결과물 전시', '실제 결과물(광고문·블로그·릴스)과 후기. 공개 동의 과제만 자동 게시, 매물 주소·개인정보 가림. 질문·잡담은 네이버 카페로.')}
</section>`,

/* 무료강의 — 오빠두식 숫자 3개 · 검색 · 처음 시작하기 · 탭 · 「회원」 표시 카드 */
free: () => `
<section class="blk blk-free" id="free">
  <div class="stats"><div><b>○</b>무료 영상</div><div><b>○</b>프롬프트</div><div><b>○</b>템플릿</div></div>
  <div class="search"><input placeholder="무료강의 검색"><span class="hot">${HOT.map(h=>`<span class="chip">${h}</span>`).join('')}</span></div>
  <h2 id="fr-first" style="margin-top:16px">처음이면 이 3개부터</h2>
  <div class="grid g3">${[1,2,3].map(n=>`<a class="vcard first" href="#p-landing"><span class="num">${n}</span><div class="ph" style="min-height:60px">영상</div><p class="small">[제목] · ○분</p></a>`).join('')}</div>
  <h2 id="fr-list" style="margin-top:18px">수준 · 주제별</h2>
  <div class="ft-tabs"><span class="chip on">전체 수준</span><span class="chip">○○</span><span class="chip">○○</span><span class="chip">○○</span></div>
  <div class="ft-tabs"><span class="chip on">전체 주제</span><span class="chip">○○</span><span class="chip">○○</span><span class="chip">○○</span></div>
  <div class="grid g3">
    ${['새 영상','','자료 🔒 회원'].map((t,i)=>`<a class="vcard" href="#p-landing">${t?`<span class="tag ${t.includes('회원')?'t-mem':''}">${t}</span>`:''}<div class="ph" style="min-height:60px">영상 ${i+1}</div><p class="small">[제목] · ○분 · ○○</p></a>`).join('')}
  </div>
  <div class="grid g2" style="margin-top:12px">
    <div class="card" id="fr-lecture"><span class="tag t-free">무료특강</span><h4 style="margin-top:6px">「○○○」</h4><p class="small">○월 ○일 ○○:○○</p></div>
    <div class="card" id="fr-dl"><span class="tag t-mem">회원</span><h4 style="margin-top:6px">영상 자료 받기</h4><p class="small muted">영상 속 프롬프트 · 템플릿</p><a class="btn" href="#login">로그인 후 다운로드</a></div>
  </div>
  ${M('4-1 무료강의 / 4-3 정리관 · 오빠두 방식', '유튜브 영상을 수준·주제별로, 「처음이면 이 3개부터」. 영상은 유튜브에 두고 사이트는 정리·안내만. 무료특강, 영상 자료 다운로드(로그인 → 시청자를 회원으로). 숫자 3개·검색·「회원」 표시는 오빠두 방식.')}
</section>`,

landing: () => `
<section class="blk blk-landing" id="landing">
  <span class="url">neobacademy.com/v/[영상 주제]</span>
  <h2 style="margin-top:12px">[영상 제목]</h2>
  <div class="ph" style="min-height:160px">유튜브 영상</div>
  <div class="card" style="margin-top:12px"><h4>영상에서 쓴 프롬프트</h4><p class="small muted">[프롬프트]</p><a class="btn" href="#login">로그인 후 복사·다운로드</a></div>
  <h3 style="font-size:17px;margin-top:16px">관련 무료 영상</h3>
  <div class="grid g2">
    <div class="ph" style="min-height:70px">관련 무료 영상 1</div>
    <div class="ph" style="min-height:70px">관련 무료 영상 2</div>
  </div>
  <div class="card" style="margin-top:12px"><h4>관련 과정</h4><p class="small">${COURSE} ${GEN}</p><a class="btn btn-pri" href="#p-main">과정 보기</a></div>
  ${M('4-3 영상별 도착 페이지', '유튜브 설명란 링크는 메인이 아니라 이 페이지로. 영상에서 쓴 프롬프트, 관련 무료 영상 2개, 관련 과정. 영상마다 1장(메뉴에는 없음).')}
</section>`,

making: () => `
<section class="blk blk-making" id="making">
  <h2>네오비가 AI로 직접 만든 사이트</h2>
  <p class="blk-sub">제작 과정 공개</p>
  <div class="grid g4">
    ${[1,2,3,4].map(i=>`<div class="card"><h4>${i}단계</h4><p class="small muted">[제작 기록]</p></div>`).join('')}
  </div>
  <div class="card" style="margin-top:12px"><h4>바이브코딩반 교재</h4><p class="small">이 제작 과정을 바이브코딩반 교재로 씁니다</p></div>
  ${M('4-3 네오비 AI 역량 증명', '「네오비가 AI로 직접 만든 사이트」임을 제작 과정과 함께 공개, 바이브코딩반 교재로 사용.')}
</section>`,

/* 회원 혜택 + 로그인 — 오빠두식 「가입은 무료, 로그인하면 바로 열려요」 */
login: () => `
<section class="blk blk-login" id="login-box">
  <h2>회원 혜택</h2>
  <p class="blk-sub">가입은 무료, 로그인하면 바로 열립니다</p>
  <ul class="benefits">
    <li>영상 속 프롬프트 · 템플릿 다운로드</li>
    <li>무료 도구 계속 쓰기</li>
    <li>다음 기수 알림</li>
    <li>수강생은 내 강의실</li>
  </ul>
  <a class="btn btn-kakao btn-full btn-big" href="#">카카오로 계속하기</a>
  <p class="small muted" style="margin-top:8px;text-align:center"><a href="#">처음이세요? 들어오는 법 보기</a></p>
  ${M('4-3 · 오빠두·고상철 방식', '자료는 로그인 후 다운로드, 무료 도구 3회 후 카카오 가입 → 이 상자 하나로. 오빠두 「회원 혜택」 + 고상철 「처음이세요? 들어오는 법 보기」.')}
</section>`,

apply: () => `
<section class="blk blk-apply" id="apply-box">
  <h2>수강 신청</h2>
  <p>${COURSE} ${GEN}<br>○월 ○일 개강 · 전체 ○회차 · ○○○,○○○원 · 남은 자리 ○석</p>
  <a class="btn btn-kakao btn-full" href="#">카카오로 로그인하고 신청</a>
</section>`,

alarm: () => `
<section class="blk blk-alarm" id="alarm-box">
  <h2>다음 기수 알림 받기</h2>
  <p>다음 기수가 열리면 카카오로 알려 드립니다.</p>
  <a class="btn btn-kakao btn-full" href="#">카카오 알림 신청</a>
  ${M('4-3', '모집 기간이 아닐 때 들어온 사람을 카카오 알림 신청으로 붙잡는다.')}
</section>`,

/* 모든 화면 아래: 제작 과정 띠 + 공지·상담 + 바닥글(고상철식 수강 문의·무단 배포 금지·강사 로그인) */
bottom: () => `
<div class="site-bottom">
  <a class="made-strip" href="#p-making">이 사이트는 네오비가 AI로 직접 만들었습니다 · 제작 과정 보기 →</a>
  <section class="blk blk-notice" id="notice">
    <div class="grid g2">
      <div><h3 style="font-size:16px">공지</h3><ul class="small"><li>[공지]</li><li>[공지]</li></ul></div>
      <div><h3 style="font-size:16px">상담</h3><p class="small">수강 문의 ○○○</p>
        <div class="row-btns"><a class="btn btn-kakao" href="#">카카오 상담</a><a class="btn" href="#">상담 신청</a></div></div>
    </div>
    ${M('4-1', '공지·상담은 메뉴가 아니라 모든 화면 아래쪽.')}
  </section>
  <footer class="foot">
    <p>(주)네오비 비즈아카데미 · <a href="#">개인정보처리방침</a> · <a href="#p-making">제작 과정</a> · 자료 무단 배포 금지</p>
    <p>© 2026 NEO-B BIZ ACADEMY · <a href="admin.html">강사 로그인</a></p>
  </footer>
</div>`,

admin: () => `
<section class="blk admin" id="admin">
  <h2>관리자 화면</h2>
  <p class="blk-sub">바닥글 「강사 로그인」으로 들어오는 화면 · 방문자에겐 안 보임</p>
  <h4>유입 경로 기록</h4>
  <table class="atable"><tr><th>영상</th><th>방문</th><th>가입</th><th>신청</th></tr>
    <tr><td>[영상]</td><td>○</td><td>○</td><td>○</td></tr>
    <tr><td>[영상]</td><td>○</td><td>○</td><td>○</td></tr></table>
  <div class="grid g3" style="margin-top:12px">
    <div class="card small"><b>무료 도구</b><br>횟수 ○회 · 월 예산 상한 ○원</div>
    <div class="card small"><b>대표 과정</b><br>지금 모집 중: [과정·기수 선택 ▾]</div>
    <div class="card small"><b>사례 게시</b><br>공개 동의 과제만 · 주소·개인정보 가림</div>
  </div>
  ${M('4-3 유입 경로 기록', '어떤 영상이 가입·신청을 만들었는지 기록해 다음 영상 주제를 정한다. 무료 도구 상한, 대표 과정 교체(4-2), 사례 자동 게시도 여기서.')}
</section>`,
};

/* ---- 공통 동작 ---- */
function subnav(k){
  const n=NAV.find(x=>x.k===k); if(!n) return '';
  const seen=new Set();
  return `<nav class="subnav">${n.sub.filter(s=>{ if(seen.has(s[1])) return false; seen.add(s[1]); return true; }).map(s=>`<a href="#p-${k}:${s[1]}">${s[0]}</a>`).join('')}</nav>`;
}
/* 화면 8개(메인·메뉴 5·메뉴 밖 2) + 모든 화면 아래쪽. 메뉴 화면은 제목 아래 하위 탭(오빠두 방식). */
function buildPages(el){
  el.innerHTML = Object.keys(PAGES).map(p=>
    `<section data-page="${p}" class="page page-${p}"${p==='main'?'':' hidden'}>` +
    (p==='main' ? '' : `<h1 class="ptitle">${PAGE_NAMES[p]}</h1>` + subnav(p)) +
    PAGES[p].map(b=>BLOCKS[b]()).join('') + `</section>`
  ).join('') + BLOCKS.bottom();
}
function fillBlocks(root){
  (root||document).querySelectorAll('[data-block]').forEach(el=>{
    const f = BLOCKS[el.dataset.block];
    if(f){ el.outerHTML = f(); }
  });
}
function store(k,v){ try{ if(v===undefined) return localStorage.getItem(k); localStorage.setItem(k,v);}catch(e){ return null; } }

function wire(){
  // 시안 비교 막대(디자인 아님)
  const cur = document.body.dataset.v;
  const names = ['고상철형+','오빠두형+','합체형','앱 탭형','한눈 그리드형'];
  const bar = document.createElement('div'); bar.className='vbar';
  bar.innerHTML = `<a href="index.html">← 목록</a>` + names.map((n,i)=>SHOWN.includes(i+1)?`<a href="v${i+1}.html" class="${cur==String(i+1)?'on':''}">${i+1}<span class="vn"> ${n}</span></a>`:'').join('') + `<button class="memo-tg">기획 메모 켜기</button>`;
  document.body.prepend(bar);
  const tg = bar.querySelector('.memo-tg');
  const setMemo = on => { document.body.classList.toggle('nomemo', !on); tg.textContent = on ? '기획 메모 끄기' : '기획 메모 켜기'; };
  setMemo(store('memoOn')==='1');
  tg.onclick=()=>{ const on=document.body.classList.contains('nomemo'); setMemo(on); store('memoOn', on?'1':'0'); };

  // 신청·알림·로그인(회원 혜택)은 어느 화면에서든 같은 창
  ['apply','alarm','login'].forEach(k=>{
    const d=document.createElement('dialog'); d.className='dlg'; d.id='dlg-'+k;
    d.innerHTML = BLOCKS[k]() + `<button class="btn btn-full dlg-x">닫기</button>`;
    document.body.append(d);
    d.querySelector('.dlg-x').onclick=()=>d.close();
    d.addEventListener('click',e=>{ if(e.target===d) d.close(); });
  });
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href="#apply"],a[href="#alarm"],a[href="#login"]'); if(!a) return;
    e.preventDefault(); document.querySelectorAll('dialog[open]').forEach(d=>d.close());
    document.getElementById('dlg-'+a.getAttribute('href').slice(1)).showModal();
  });

  // 기수 탭
  document.querySelectorAll('.blk-courses').forEach(s=>s.querySelectorAll('.gen-tabs .chip').forEach(c=>c.onclick=()=>{
    s.querySelectorAll('.gen-tabs .chip').forEach(x=>x.classList.toggle('on',x===c));
    s.querySelectorAll('.gen-panel').forEach(p=>p.hidden = p.dataset.gen!==c.dataset.gen);
  }));

  // 3문항 진단
  document.querySelectorAll('.quiz').forEach(qz=>{
    const ans={};
    qz.querySelectorAll('[data-q]').forEach(c=>c.onclick=()=>{
      qz.querySelectorAll(`[data-q="${c.dataset.q}"]`).forEach(x=>x.classList.remove('on'));
      c.classList.add('on'); ans[c.dataset.q]=+c.dataset.v;
      if(Object.keys(ans).length===3){
        const box=qz.querySelector('.res'); box.style.display='block';
        box.innerHTML=`<b>추천: [○○반]</b><div class="row-btns"><a class="btn btn-pri" href="#detail">과정 상세</a><a class="btn btn-kakao" href="#alarm">다음 기수 알림</a></div>`;
      }
    });
  });

  // 무료 도구(3회 → 카카오)
  document.querySelectorAll('.ft').forEach(ft=>{
    const n=()=>{ const v=store('ftLeft'); return v===null||v===undefined?3:+v; };
    const show=()=>ft.querySelectorAll('.ft-n').forEach(x=>x.textContent=n());
    show();
    ft.querySelectorAll('[data-ft]').forEach(c=>c.onclick=()=>{ ft.querySelectorAll('[data-ft]').forEach(x=>x.classList.remove('on')); c.classList.add('on'); ft.querySelector('.out').style.display='none'; });
    ft.querySelector('.ft-run').onclick=()=>{
      if(n()<=0){ ft.querySelector('.gate').style.display='block'; ft.querySelector('.out').style.display='none'; return; }
      store('ftLeft', n()-1); show();
      ft.querySelector('.out').style.display='block';
      if(n()<=0) ft.querySelector('.gate').style.display='block';
    };
  });

  // 사례 종류·칩
  document.querySelectorAll('.blk-cases').forEach(s=>s.querySelectorAll('.gal-f .chip').forEach(c=>c.onclick=()=>{
    s.querySelectorAll('.gal-f .chip').forEach(x=>x.classList.remove('on')); c.classList.add('on');
    s.querySelectorAll('.gal .card').forEach(k=>k.style.display=(c.dataset.g==='all'||k.dataset.g===c.dataset.g)?'':'none');
  }));
  document.querySelectorAll('.blk-free .ft-tabs').forEach(g=>g.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{ g.querySelectorAll('.chip').forEach(x=>x.classList.remove('on')); c.classList.add('on'); }));

  // 내 강의실 로그인 전/후
  document.querySelectorAll('.blk-classroom').forEach(s=>{
    const gate=s.querySelector('.room-gate'), inn=s.querySelector('.room-in');
    s.querySelector('.room-open').onclick=()=>{ gate.hidden=true; inn.hidden=false; document.dispatchEvent(new Event('roomin')); };
    s.querySelector('.room-close').onclick=()=>{ gate.hidden=false; inn.hidden=true; document.dispatchEvent(new Event('roomout')); };
    const boxes=[...s.querySelectorAll('.prep input')];
    boxes.forEach(b=>b.onchange=()=>{ const d=boxes.filter(x=>x.checked).length;
      s.querySelector('.prep-bar').style.width=(d/boxes.length*100)+'%'; s.querySelector('.prep-txt').textContent=`${d} / ${boxes.length} 완료`; });
  });
}

/* 화면 전환: #p-화면 또는 #p-화면:구역id. 일반 구역 링크(#quiz 등)는 그 구역이 든 화면을 연다. */
function router(defaultPage){
  const show=p=>{
    if(!document.querySelector(`[data-page="${p}"]`)) p=defaultPage;
    document.querySelectorAll('[data-page]').forEach(s=>s.hidden = s.dataset.page!==p);
    document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('on', a.dataset.nav===p));
    document.body.dataset.cur=p;
    document.dispatchEvent(new CustomEvent('pagechange',{detail:p}));
  };
  const go=()=>{
    const h=location.hash.slice(1);
    if(h && !h.startsWith('p-')){
      const t=document.getElementById(h); const pg=t&&t.closest('[data-page]');
      if(pg){ show(pg.dataset.page); setTimeout(()=>t.scrollIntoView(),0); }
      return;
    }
    const [p,sub]=(h||'p-'+defaultPage).slice(2).split(':');
    show(p);
    const t=sub&&document.getElementById(sub);
    // 강의실 안쪽 구역은 로그인 후 화면에서만 보이므로, 하위 탭을 누르면 시안에선 로그인 후 화면을 연다
    if(t && t.closest('.room-in') && t.closest('.room-in').hidden){ const b=document.querySelector('.room-open'); if(b) b.click(); }
    setTimeout(()=>t?t.scrollIntoView():window.scrollTo(0,0),0);
  };
  window.addEventListener('hashchange',go); go();
}
