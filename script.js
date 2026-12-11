// ===== 번역 데이터 (메뉴, 첫 화면 글자) =====
const i18n = {
  ko: {
    sub: '눌러서 보세요!',
    cardProduction: '프로덕션',
    cardPortfolio: '포트폴리오',
    cardContact: '연락처',
    footer: '© 2026 Cho, Euna. All rights reserved.',
    navStory: '스토리텔링과 정서',
    navChar: '캐릭터 분석',
    navTime: '시공간 분석',
    analysis: '분석',
    titlePortfolio: '포트폴리오',
    titleContact: '연락처',
    pf1: '포트폴리오 1',
    pf2: '포트폴리오 2',
    pf3: '포트폴리오 3',
    navLit: '분석 언어',
    navInterpLang: '해석 언어',
    navKeyword: '키워드',
    navImage: '이미지 스케일',
    interpKicker: '해석',
    navD1: '핵심 메시지', navD2: '사고체계', navD3: '시공간 스타일', navD4: '시각적 규칙',
    navD5: '룩/무드', navD6: '디자인 유니버스', navD7: 'AI 디자인 아트',
    navC1: '디자인 콘셉트', navC2: '타이포 그래피', navC3: '캐릭터 디자인', conceptKicker: '디자인 콘셉트',
    navX1: '무드 보드', navX2: '공간 스토리보드', navX3: '스토리보드', contextKicker: '디자인 콘텍스트',
    navG1: '워크플로우', navG2: '사용 AI', navG3: '사운드 디자인', digitalKicker: '디지털 스페이스'
  },
  en: {
    sub: 'Click to explore!',
    cardProduction: 'Production',
    cardPortfolio: 'Portfolio',
    cardContact: 'Contact',
    footer: '© 2026 Cho, Euna. All rights reserved.',
    navStory: 'Storytelling & Emotion',
    navChar: 'Character Analysis',
    navTime: 'Time & Space Analysis',
    analysis: 'Analysis',
    titlePortfolio: 'Portfolio',
    titleContact: 'Contact',
    pf1: 'Portfolio 1',
    pf2: 'Portfolio 2',
    pf3: 'Portfolio 3',
    navLit: 'Analysis Language',
    navInterpLang: 'Interpretive Language',
    navKeyword: 'Keywords',
    navImage: 'Image Scale',
    interpKicker: 'Interpretation',
    navD1: 'Core Message', navD2: 'Thinking System', navD3: 'Spatial Style', navD4: 'Visual Rules',
    navD5: 'Look / Mood', navD6: 'Design Universe', navD7: 'AI Design Art',
    navC1: 'Design Concept', navC2: 'Typography', navC3: 'Character Design', conceptKicker: 'Design Concept',
    navX1: 'Mood Board', navX2: 'Space Storyboard', navX3: 'Storyboard', contextKicker: 'Design ConText',
    navG1: 'Workflow', navG2: 'Using AI', navG3: 'Sound Design', digitalKicker: 'Digital Space'
  }
};

// 'Shutter Island'처럼 원래 영어인 제목은 번역하지 않음
let currentLang = 'ko';

function applyLanguage() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (i18n[currentLang][key]) el.textContent = i18n[currentLang][key];
  });
  document.getElementById('langBtn').textContent = currentLang === 'ko' ? 'EN' : '한국어';
}

document.getElementById('langBtn').addEventListener('click', () => {
  currentLang = currentLang === 'ko' ? 'en' : 'ko';
  applyLanguage();
});

// ===== 분석 콘텐츠 (캡처 기준, 한글 원문) =====
// nav: 상단 메뉴와 연결되는 구분 (story / character / space)
const analysisPages = [
  // ---- 스토리텔링과 정서 ----
  {
    nav: 'story', kind: 'story',
    paras: [
      '영화 셔터 아일랜드는 지독한 트라우마와 상실감에 짓눌린 인간이 스스로를 보호하기 위한 망상이 어떻게 현실과 충돌하고 붕괴하는지를 보여준다. 자녀들을 지키지 못했다는 죄책감과 아내를 살해했다는 살인범으로서의 오열 섞인 자책을 감당하지 못해 ‘정의로운 수사관’이라는 허상의 인격을 바탕으로 음모론을 만들어 내지만, 안개 낀 섬과 폐쇄된 병원이라는 그림된 공간을 통해 스스로 지어낸 환상 뒤편에 자책감, 수치심, 그리고 익사한 아이들의 환각이 주는 원초적 공포를 가리고 있다.',
      '이 서사는 외적인 음모를 파헤치는 여정이 아닌, 애니그램으로 테디가 쫓던 앤드루는 본인인 현실을 마주하는 가혹한 정서적 과정을 그린다.'
    ],
    head: '폐쇄적인, 음산한, 피해망상적인, 체념 어린'
  },
  // ---- 캐릭터 분석 ----
  {
    nav: 'character', kind: 'cards', cols: 2,
    items: [
      {
        title: '테디 대니얼스', tag: '# 표면적 자아',
        body: '지독한 트라우마와 죄의식으로부터 자아를 보호하기 위해 구축된 이상적인 방어용 인격으로, 맡은 임무와 사건에 강한 책임감을 가지고 수사관의 모습으로 실종된 환자(레이첼)를 추적하고 고립된 섬의 부패한 음모를 파헤치려는 뚜렷한 목표 의식 아래 냉철하고 단서를 수집한다. 그의 외견상 냉철하고 집요한 모습과 달리 전쟁 시설과 가족으로 인한 극심한 트라우마를 가지고 있다.',
        keys: '목표지향적인, 집요한, 고통받는'
      },
      {
        title: '앤드루 레디스', tag: '# 본질적 자아',
        body: '자녀들의 죽음을 막지 못했다는 자책과, 아내를 직접 총으로 쏘아 살해했다는 죄책감을 안고 있다. PTSD와 알코올 의존이 있었고, 아내의 병적인 망상과 이상 행동을 받아들이지 못한 채 현실과 단절된 혼란 속에 빠져 있다.',
        keys: '붕괴적인, 회피적인, 외면적인'
      }
    ]
  },
  {
    nav: 'character', kind: 'cards', cols: 1,
    items: [
      {
        title: '돌레레스 샤날', tag: '# ‘앤드루’의 아내',
        body: '앤드루의 아내로서, 심각한 조울증을 앓던 중 호수에서 자신의 세 아이를 모두 익사시켜 살해하고, 이후 앤드루에 의해 살해당한다. 이후 앤드루가 지닌 그리움과 죄책감은 테디의 환상 속에서 ‘비극적으로 희생된 여인’으로 등장한다.',
        keys: '비극적인, 환각적인, 불안정한'
      }
    ]
  },
  {
    nav: 'character', kind: 'cards', cols: 2,
    items: [
      {
        title: '척 아울', tag: '# 정신과 전문의',
        body: '테디의 수사관 파트너 역할을 수행하는 동반자이다. 총기 조작이 서툰 수사관의 면모를 보여주지만, 담배를 건네거나 수사에 대해 묻고는 테디의 수사를 도와준다. 실상은 환자의 병리적 폭력을 방어하고 현실의 긴장감을 극단적 상황에서도 중심을 잃지 않는 노련한 정신과 전문의의 모습을 체화한 인물이다.',
        keys: '침착한, 도와주는, 차분한'
      },
      {
        title: '시한', tag: '# 정신병원 의사 #앤드루당당',
        body: '폭풍우와 폐쇄된 병동 속에서도 테디의 불안을 조심스럽게 되돌려주며, 자기 없이 안전을 확보하려 하는 인물이다. 테디의 급변하는 망상 흐름을 거스르지 않고 대화를 유연하게 이어가며 위기를 넘기는 대처 능력을 보여준다. 마지막 순간 환자(앤드루)의 의도를 감지하고도 섣불리 개입하지 않으며 자신의 역할에서 선을 넘지 않는다.',
        keys: '기민한, 유연한, 관조적인'
      }
    ],
    foot: '#실상은 ‘테디’가 아닌 정신환자 ‘앤드루’를 위해 움직이는 인물들'
  },
  {
    nav: 'character', kind: 'cards', cols: 1,
    items: [
      {
        title: '콜리', tag: '# 정신병원 소장 #뇌엽 절제술',
        body: '테디의 망상극에 인도주의적 치료를 끝까지 지켜보는 인내심을 가진 인물이다. 병원 이사진과 보수적인 동료 의사들의 거센 압박 속에서도 흔들리지 않고, 뇌엽 절제술과 무차별적인 약물 처방이 아닌 자신의 신념을 지키는 냉철한 결단력과 추진력을 보여준다. 테디의 공격적이고 예측 불가능한 망상 앞에서도 이성적인 대화로 대면하는 평정심을 유지한다.',
        keys: '결단력있는, 침착한, 이성적인'
      }
    ],
    foot: '#실상은 ‘테디’가 아닌 정신환자 ‘앤드루’를 위해 움직이는 인물들'
  },
  {
    nav: 'character', kind: 'cards', cols: 2,
    header: '같은 이름 아래 각자 다른 역할을 지닌',
    items: [
      {
        title: '레이첼 솔란도', tag: '# 실종된 간호사',
        body: '‘새 아이를 죽인 정신이상자’를 완벽히 흉내 내야 하는 테디의 망상 속에서 연기를 하는 간호사이다. 테디의 공격적인 추궁에 당황하고 불안을 연기하는 가운데에도, 주어진 역할을 감당하며 테디와 앤드루 모두에게 감정의 균형을 보여준다.',
        keys: '연극적인, 희생적인, 불안한'
      },
      {
        title: '레이첼 솔란도', tag: '# ‘진짜’ 레이첼 솔란도, 의사',
        body: '동료를 찾던 테디와 동굴에서 우연히 만난 애시클리프 병원의 세 실험과 뇌 수술 음모를 논리적으로 폭로하지만, 동굴에서 벗어나지 못한다. 실상은 약물 금단과 탈진 상태에 빠진 테디가 자신의 피해망상을 정당화하기 위해 만든 ‘냉철한 내부 고발자’의 환영이다.',
        keys: '냉철한, 회의적인, 선동적인'
      }
    ],
    foot: '#‘테디’의 망상을 이어가기 위해 철저히 설계된 인물들'
  },

  // ---- 시공간 분석 ----
  {
    nav: 'space', kind: 'cards', cols: 1,
    items: [
      {
        title: '셔터 아일랜드',
        body: '- 사방이 거친 바다와 암벽으로 둘러싸여 배가 끊기면 물리적으로 고립되는 탈출 불가능한 감옥형 공간\n- 휘몰아치는 폭풍우와 짙은 안개 속에서 이성과 진실의 경계가 허물어지는 혼돈의 공간\n- 모든 사람이 감시 당하고 감시하는, 빗장이 걸린 철창문과 비밀을 품은 채 우뚝 솟은 등대 아래 거주\n외부 세계와 철저히 단절된 뒤틀린 망상이 증폭되는 공간으로, 진실을 쫓을수록 빠져나올 수 없는 망상의 감옥이 심리적 덫으로 기능한다.'
      },
      {
        title: '기억의 호숫가 집',
        body: '- 외부의 햇살과 푸른 자연과 달리 끔찍한 비극이 박제된 채 시간이 멈춰 선 고요한 공간\n- 흐린 빛이 드리운 실내, 닿지 않는 어둠 속에 방치된 얼룩과 차갑고 낡은 공기\n- 바닥에 고인 차가운 물, 널브러진 아이들의 장난감과 젖은 옷가지\n평온해야 할 가정이 가장 파괴적인 트라우마의 현장으로 전락한 곳으로, 외면하고 싶은 참혹한 죄책감과 대면하게 만드는 비극적 근원지로 기능한다.'
      }
    ]
  },
  {
    nav: 'space', kind: 'cards', cols: 2,
    header: '#실내 공간', title: '애시클리프 정신병원',
    items: [
      {
        title: '남자 병동 (Ward A)',
        body: '구율과 처벌이 공존하는 일반 수용 구역. 같은 옷을 입은 환자들, 반복되는 점호와 감시. 같은 간수에 의해 정형화된 생활을 하며, 통제를 우선시한다.',
        keys: '경직된 / 삭막한'
      },
      {
        title: '여자 병동 (Ward B)',
        body: '병동 B는 병동 A보다 비교적 무질서하고 통제가 느슨한 구역. 이곳을 지나며 테디는 자신의 판단력과 현실 감각이 흔들리는 것을 체감하고, 억압된 기억이 조금씩 새어 나오기 시작한다.',
        keys: '느슨한 / 침투적인 / 불안정한'
      },
      {
        title: '휴회실',
        body: '의료진과 수사 사이의 권력 다툼과 심리전이 벌어지는 공간. 폭력과 통제가 불규칙하게 드러나는 병동들과 달리, 책상, 의자, 서류, 정돈된 좌석 배치 등은 전문성을 바탕으로 환자와 병원에 대한 논의를 진행하는 공간이다.',
        keys: '논의적인 / 규칙적인 / 정적인'
      }
    ]
  },
  {
    nav: 'space', kind: 'cards', cols: 1,
    header: '#실내 공간', title: '등대',
    items: [
      {
        body: '거친 바다 위 암초에 위태롭게 솟아오른 폐쇄적 석조 탑. 내부 절제술 실험실일 것이라는 테디의 긴장감과 달리 좁은 계단을 오르면 빈 벽과 목재 책상만 덩그러니 놓인 건조한 공간으로, 테디가 진실을 마주하는 순간으로 작용한다.',
        keys: '수직적인 / 폐쇄적인 / 건조한'
      }
    ]
  },
  {
    nav: 'space', kind: 'cards', cols: 2,
    header: '#전이 공간',
    items: [
      {
        title: '부두/선착장',
        body: '테디의 망상의 시작점이자, 현실 세계와 고립된 섬을 잇는 유일한 물리적 관문이다. 부두와 선착장에 발을 내리는 순간 테디의 수사관 망상이 전개된다.',
        keys: '관문적인 / 경계적인 / 전조적인'
      },
      {
        title: '동굴',
        body: '비바람을 피해 숨어든 절벽의 틈새이자 진짜 레이첼 솔란도의 은신처. 병원 시스템의 감시망을 일시적으로 벗어난 피난처이자, 테디의 의심이 온전히 빚어져 확신으로 굳어지는 곳이다.',
        keys: '은신적인 / 우연한 / 긴장되는'
      },
      {
        title: '가족의 호숫가집',
        body: '겉으로는 평화로운 풍경으로 호수를 낀 가정집이지만, 안전과 행복을 상징해야 할 가정이 아내의 살해라는 참혹한 비극과 2차 PTSD가 되어 회상과 환각 속에서 반복적으로 소환되는 공간이다.',
        keys: '회상적인 / 침투적인 / 비극적인'
      }
    ]
  },
  {
    nav: 'space', kind: 'cards', cols: 2,
    header: '#외부 공간',
    items: [
      {
        title: '셔터 아일랜드',
        body: '사방이 바다와 암벽으로 둘러싸여 오직 배로만 접근 가능한 지리적 특성은 물리적 고립을 강제하는 형태다. 날씨 환경으로 인해 섬에서 이성과 진실의 경계가 허물어지는 공간이다.',
        keys: '폐쇄적인 / 고립적인 / 흐릿한'
      },
      {
        title: '야외 들판',
        body: '병동 사람들이 감히 나가지 못하는, 발길을 멈춰야 하는 거친 자연의 경계. 사방이 탁 트인 야외 공간이지만, 아이러니하게도 어디로든 도망칠 수 없는 공간이다.',
        keys: '고립적인 / 황량한 / 나가지 못하는'
      },
      {
        title: '묘지',
        body: '폭풍우 속에서 파트너 척과의 갈등과, 테디가 찾고 있는 인물에 대한 비밀을 이야기하게 되는 야외 거점.',
        keys: '팽팽한 / 대립적인 / 마찰의'
      },
      {
        title: '오래된 오두막집',
        body: '테디와 척이 조사 도중 마주치는 고립된 건물. 인근 병원 시설에서 벗어나, 잠시 병원 시스템에 대한 의심과 저항을 표출하는 공간이다.',
        keys: '표출적인 / 위태로운 / 불안정한'
      }
    ]
  },
  {
    nav: 'space', kind: 'cards', cols: 1,
    header: '#고통의 시작', title: '다하우 강제 수용소',
    items: [
      {
        body: '- 설립 원인: 1933년 3월 22일 공산주의자와 사회민주주의자 등 나치에 저항하는 정치적 반대파들을 대거 체포하면서 급증한 긴급 구금 인원을 감당하기 위해 설립\n- 사용 목적: 당시 바이에른 경찰청장이었던 하인리히 힘러의 주도로 뮌헨 근교의 버려진 탄약 공장 부지에 세워졌으며, 기존 감옥의 수용 공간 부족을 해결하고 반대 세력을 법적 절차 없이 격리·탄압하기 위함\n- 구조 및 관리 방식: 고압 전류 철조망과 감시탑으로 외부를 차단하고, 대형 점호 광장과 은밀한 처형 시설을 배치해 수용자를 효율적으로 감시하며 공포로 통제\n이 수용소는 단순한 구금 시설을 넘어, 이후 유럽 전역에 건설된 모든 나치 강제 수용소의 운영 체계와 구조적 표준이 되었다.'
      }
    ]
  },
  {
    nav: 'space', kind: 'cards', cols: 2,
    header: '#고통의 시작', title: '다하우 강제 수용소',
    items: [
      {
        title: '지휘관 사무실',
        body: '테디가 두통을 앓을 때마다 플래시백이나 환각으로 소환되는 곳. 배경에는 말러의 피아노 음악이 축음기에서 흘러나오며, 망상 속에서는 바닥에 눈처럼 흰 종이 서류들이 쌓여 있다.',
        keys: '홀리는 / 날카로운 / 유령적인'
      },
      {
        title: '시체의 철로',
        body: '지독한 두통과 환각 속에서 눈과 얼음, 재가 뒤섞인 서늘한 더미가 되살아나는 공간. 죽음의 잔상이 겹쳐지며, 이후 가족을 지키지 못했던 죄책감과 결합해 고통스러운 환각으로 증폭된다.',
        keys: '차가운 / 서늘한 / 흔들리는'
      }
    ]
  },

  // 시공간 분석의 마지막 페이지 (시간·공간 주제이므로 시공간 메뉴에 속함)
  {
    nav: 'space', kind: 'story',
    paras: [
      '이 영화의 세계는 전진하려 하지만, 전진하지 못한 채 과거에 끊임없이 영향을 되돌려받는 고통받는 시간 위에 놓여 있으며, 곧 섬이라는 폐쇄된 공간의 형태로 보여준다.',
      '테디의 수사는 표면적으로 사건 해결을 향해 나아가는 선형적 시간처럼 보이지만, 실제로는 전쟁의 기억과 아내의 죽음이라는 이미 벌어진 트라우마 주변을 맴도는 순환적 시간 속에 갇혀 있다.'
    ],
    head: '단절된 지리적 고립, 고통받는 시간, 폐쇄적인 동선'
  }
];

// ===== 해석 내용 페이지 (분석 언어 / 해석 언어 / 키워드 / 이미지 스케일) =====
// 배경 색: data-tint(rgb) 와 data-tint-a(투명도)로 캡처의 배경색을 맞춤
// 글자는 캡처가 작아서 읽은 대로 옮겼으므로, 정확한 문장은 확인이 필요함
const interpPages = [
  {
    nav: 'analysisLang', tint: '28,22,25', tintA: 0.5, full: false,
    html:
      '<div class="ip-text">' +
      '<p>셔터 아일랜드에서 관객이 막연하게 경험하는 기본 정서는 해체된 섬과 병원이라는 공간이 주는 서늘한 감금감이다.</p>' +
      '<p>테디가 보는 것이 현실인지 망상인지를 판별할 수 없는 인식론적 불안이 쌓인다.</p>' +
      '<p>이 감각은 플래시백, 음악, 현재 시점이 뒤섞이며 장면이 편린처럼 떠오를 때마다 오히려 강화되고, 명확한 해소 없이 영화 후반부까지 지속된다.</p>' +
      '</div>'
  },
  {
    nav: 'interpLang', tint: '94,170,125', tintA: 0.5, full: false,
    html:
      '<div class="ip-page2">' +
      '<h2 class="ip-title">일그러진 기괴한 잔상</h2>' +
      '<p class="ip-p">인위적으로 가공된 매끄러운 표면, 그 <span class="hl">제조된</span> 현실의 잔상 아래 살아간다.<br>' +
      '모두가 완벽하고 이상적인 삶을 연출하지만, 실상은 팽팽하게 <span class="hl">당겨진 막</span> 아래 겨우 숨을 붙이며 연명할 뿐이다.<br>' +
      '사회의 목적 아래 진정한 목적 의식을 잃은 채, 규약이 빚어낸 가짜 의식 속에서 인간들은 정처 없이 삶을 위해 헤맬 뿐이다.</p>' +
      '<p class="ip-p">우리 모두는 그 누군가 설계한 <span class="hl">포장지</span> 속 가짜 표면을 세상이라 믿으며 삶을 흉내 내고 있다.<br>' +
      '과연 나는 완벽히 기획된 제조된 현실의 비닐 밖에서 진짜 \'나\'로 숨 쉬고 있는가, 아니면 그 인공의 표면 안에서 조용히 마모되어 가는가?</p>' +
      '<h3 class="ip-sub">위기감, 그리고 일그러짐</h3>' +
      '<p class="ip-p">완벽을 향해 쫓기듯 달리거나, 그 억압에서 기어이 벗어나려 발버둥 치는 이유 모두 결국 생존을 향한 절박한 위기감에서 비롯된다.</p>' +
      '<p class="ip-p">그러나 그 위태로운 행보는 안식처를 찾지 못한 채 표류하고,<br>어느 곳에도 뿌리내리지 못한 채 서서히 일그러져 간다.</p>' +
      '<p class="ip-p">세상을 잇는 그대로 바라보지 못한 채 끝없이 분해하고 해체하는 위태로운 정신. 그 속에서 우리는 앞으로 나아가지 못한 채,<br>' +
      '<span class="hl">팽팽한 표면</span>에 갇혀 서서히 질식해 갈 뿐이다.</p>' +
      '<p class="ip-p">애써 감춰둔 감각의 하부 구조와 그 위에 살아가는 현실이라는 상부 구조가 맞닥뜨렸을 때의 혼돈, 위기감, 일그러짐을 느낀다.</p>' +
      '</div>'
  },
  {
    nav: 'keyword', tint: '54,80,63', tintA: 0.5, full: false,
    html:
      '<div class="ip-kw">' +
      '<div class="kw-row"><span class="kw-k">제조된</span><span class="kw-v">→ 박제된 / 치밀한 / 탁탁한</span></div>' +
      '<div class="kw-row"><span class="kw-k">당겨진 막</span><span class="kw-v">→ 짓누르는 / 차단된 / 진공의</span></div>' +
      '<div class="kw-row"><span class="kw-k">포장지</span><span class="kw-v">→ 딥딥한 / 고인 / 팽배되는</span></div>' +
      '<div class="kw-row"><span class="kw-k">뱅뱅한 표면</span><span class="kw-v">→ 일그러진 / 구겨진 / 짓눌린</span></div>' +
      '</div>' +
      '<hr class="kw-line">' +
      '<h2 class="ip-title big">일그러진 / 짓눌린 / 구겨진</h2>'
  },
  {
    nav: 'image', tint: '34,24,29', tintA: 0.5, full: true,
    html:
      '<div class="scale">' +
      '<div class="sc-axis-h"></div>' +
      '<div class="sc-axis-v"></div>' +
      '<span class="sc-lbl" style="left:4%;top:48%">동적인</span>' +
      '<span class="sc-lbl sc-bold" style="left:17%;top:48%">복잡한</span>' +
      '<span class="sc-lbl" style="left:23%;top:75%">딱딱한</span>' +
      '<span class="sc-lbl" style="left:46%;top:48%">색채</span>' +
      '<span class="sc-sw" style="left:45%;top:40%;background:#3d7a57"></span>' +
      '<span class="sc-lbl" style="left:43%;top:74%">배색</span>' +
      '<span class="sc-sw" style="left:42%;top:62%;background:#e07f38"></span>' +
      '<span class="sc-sw" style="left:48%;top:62%;background:#d8e0a0"></span>' +
      '<img class="sc-img" src="images/zigzag.png" alt="" style="left:55%;top:44%">' +
      '<span class="sc-lbl" style="left:61%;top:74%">패턴 선형</span>' +
      '<img class="sc-img" src="images/vinyl.png" alt="" style="left:73%;top:44%">' +
      '<span class="sc-lbl" style="left:81%;top:74%">비닐</span>' +
      '<h2 class="ip-title big sc-title">일그러진 / 짓눌린 / 구겨진</h2>' +
      '</div>'
  }
];

function renderInterp() {
  const prod = document.getElementById('production');
  interpPages.forEach(p => {
    const sec = document.createElement('section');
    sec.className = 'page' + (p.full ? ' ip-full' : '');
    sec.dataset.nav = p.nav;
    sec.dataset.block = 'page';
    sec.dataset.group = 'interp';
    sec.dataset.tint = p.tint;
    sec.dataset.tintA = p.tintA;
    sec.innerHTML = '<div class="page-inner">' + p.html + '</div>';
    prod.appendChild(sec);
  });
}

// ===== 디자인 유니버스 페이지 (핵심 메시지 ~ AI 디자인 아트) =====
const designPages = [
  {
    nav: 'core', tint: '94,170,125', tintA: 0.5,
    html: `<div class="ip-text">
      <h2 class="dsn-quote">“외면하려 감춰둔 세계와 일촉측발의 기괴한 공존의 세계”</h2>
      <p class="ip-p">아닌 척 하지만, 우리는 모두 사실 일그러진 세계를 거닐고 있다 .<br>제조된 현실이 표면이 된 세계, 사람들은 조여 오는 현실 외면한 채 비닐 뒤에 감각을 숨긴다.</p>
    </div>`
  },
  {
    nav: 'thinking', tint: '0,0,0', tintA: 0,
    html: `<div class="dsn-page">
      <h2 class="dsn-h">역사 - 막스 베버가 본 근대화</h2>
      <ul class="dsn-ul">
        <li>합리화와 철창: 근대의 역사란 인간의 자유로운 영혼을 거두고, 오직 효율성과 계산 가능성만을 극대화하여 세상을 거대한 관료제적 '철창(Iron Cage)'으로 가두어 놓은 과정이다.</li>
        <li>목적의 상실: 삶의 고유한 의미와 목적은 메말라 버린 채, 인간은 거대한 시스템의 톱니바퀴처럼 도구적 부속품으로 전락하여 스스로 방향을 잃고 하게 되었다.</li>
        <li>가치 해체 속 방어기제</li>
      </ul>
      <div class="dsn-flow">
        <div class="dsn-list">#철창<br>#합리화<br>#관료제적 통제</div>
        <div class="dsn-line"></div>
        <div class="dsn-list">#도구적 부속품<br>#목적 상실<br>#표류</div>
      </div>
      <p class="dsn-p">차가운 철창 같은 근대 시스템은 곧 우리가 살아가는 '제조된 현실'이자 팽팽하게 조여 오는 비닐 막의 실체와 정확히 포개진다.<br>인간은 그 거대한 압박 속에서 개인의 목적을 상실한 채, 스스로 감각을 마비시키며 사회에 맞춰 가짜 표면 뒤로 숨어 살아갈 수밖에 없게 되었다.</p>
    </div>`
  },
  {
    nav: 'thinking', tint: '0,0,0', tintA: 0,
    html: `<div class="dsn-page">
      <h2 class="dsn-h">철학 - 하이데거의 ‘집틀’과 ‘낯설음’</h2>
      <ul class="dsn-ul">
        <li>집틀 (Gestell): 현대의 거대한 기술과 시스템이 세상을 있는 그대로 두지 않고, 인간과 자연을 오로지 효율성과 통제를 위한 '규격화된 부속품'으로 쥐어짜며 가두는 강압적인 틀이다.</li>
        <li>섬뜩한 낯설음 (Unheimlichkeit): 우리가 편안하다고 믿는 일상의 이면에, 사실은 문을 열면 언제든 마주칠 수 있는 차갑고 낯선 진실(비극)이 도사리고 있다는 근원적 공포다.</li>
      </ul>
      <div class="dsn-flow">
        <div class="dsn-list">#집틀<br>#기술적 통제<br>#부속품화</div>
        <div class="dsn-line"></div>
        <div class="dsn-list">#섬뜩한 낯설음</div>
        <div class="dsn-line"></div>
        <div class="dsn-list">#실존적 공포</div>
      </div>
      <p class="dsn-p">거대한 '집틀'은 곧 인간을 옥죄는 '제조된 현실'이자 팽팽하게 당겨진 비닐 막의 실체와 정확히 포개진다. 현대인들은 그 차갑고 일그러진 진실(섬뜩한 낯설음)을 정면으로 마주하기 두려워, 스스로 감각의 문을 닫고 가짜 표면 뒤로 도망쳐 살아갈 뿐이다.</p>
      <p class="dsn-yellow">애써 감춰둔 감각들이 겹겹이 쌓인 표면은 결국 현실과 마주한다.</p>
    </div>`
  },
  {
    nav: 'thinking', tint: '0,0,0', tintA: 0,
    html: `<div class="dsn-page">
      <h2 class="dsn-h">이데올로기</h2>
      <p class="dsn-p dsn-wide">막스 베버가 진단한 근대적 '철창'과 하이데거의 '집틀' 속에서 인간은 목적 없는 시스템의 부속품으로 전락한 채 욕망이 짓누르는 압박을 마주한다. 편안한 일상 뒤에 도사린 차갑고 낯선 실재가 주는 '섬뜩한 낯설음'을 직시하기 두려워, 현대인들은 스스로 감각을 마비시킨 채 가공된 비닐 막 뒤로 도피한다. 결국 우리는 언제 터질지 모를 긴장을 삼킨 채, 외면하려 감춰둔 세계와 '일촉측발의 기괴한 공존'을 아슬아슬하게 버텨낼 뿐이다.</p>
      <div class="dsn-flow dsn-boxes">
        <div class="dsn-box hi">철창</div><div class="dsn-line"></div>
        <div class="dsn-box">집틀</div><div class="dsn-line"></div>
        <div class="dsn-box">섬뜩한 낯설음</div><div class="dsn-line"></div>
        <div class="dsn-box">일촉측발의 공존</div>
      </div>
      <p class="dsn-p dsn-wide">결국 이 세계는 언제 터질지 모를 긴장을 삼킨 채 가공된 비닐 막 뒤로 감각을 숨긴 채, 외면하려 감춰진 세계와 일촉측발의 기괴한 공존을 맞이하는 위태로운 태도를 지닌다.</p>
    </div>`
  },
  {
    nav: 'spacetime', tint: '0,0,0', tintA: 0,
    html: `<div class="dsn-page">
      <h2 class="dsn-h">시공간 스타일</h2>
      <div class="st-row"><div class="st-k">Base</div><div class="st-v"><b>표현주의</b>
        <p class="st-sub">작가의 강하거나 부정적인 감정을 사물이나 사람이 파괴된 형태로 표현</p>
        <p class="dsn-p">객관적 현실의 묘사보다 인간 내면에 도사린 불안과 왜곡된 공포를 주관적으로 격렬한 형태로 폭발시키는 미술 사조이다. 이는 목적을 잃고 굶아가는 시스템 속에서 감각을 마비시킨 채 위태로운 생존을 이어가는 거주자들의 실존적 비극을 온전히 지탱하도록 작용한다.</p></div></div>
      <div class="st-row"><div class="st-k">Top</div><div class="st-v"><b>크리스토와 잔클로드 ‘포장 미술’</b>
        <p class="dsn-p">거대한 건축물이나 사물을 천과 비닐로 팽팽하게 밀봉하여 본래의 형태를 감추고 새로운 긴장감을 만들어내는 설치미술 사조이다. 이는 마주하기 두려운 진실을 투명한 비닐 아래 억지로 누르고 숨긴 채 가공된 허상과 일촉측발의 공존을 시각적으로 완성한다.</p></div></div>
      <div class="st-row"><div class="st-k">STYLE</div><div class="st-v">
        <p class="dsn-p">표현주의가 포착한 내면의 일그러진 공포와 낯설음의 실체를 크리스토의 포장 미술처럼 팽팽한 비닐 막으로 억누르고 밀봉함으로써, 시스템의 압박과 현실을 은폐하려는 방어기제를 공간의 물성으로 구현한다. 이는 언제 터질지 모를 긴장을 삼킨 채 가공된 표면 뒤로 감각을 숨기며 살아가는 거주자들의 태도를 가시화하도록 한다.</p></div></div>
    </div>`
  },
  {
    nav: 'visual', tint: '0,0,0', tintA: 0,
    html: `<div class="dsn-page">
      <h2 class="dsn-h">시각적 규칙</h2>
      <h3 class="dsn-h3">색</h3>
      <h4 class="dsn-sub green">딥 포레스트 그린</h4>
      <ul class="dsn-ul">
        <li>화면 전반을 지배하는 초록색은 자연의 생명력이 아니라, 순환이 멈춘 채 굴이 썩어가는 질식감과 차가운 인공성을 보여준다.</li>
        <li>거주자들이 가공된 표면 뒤에서 마비된 감각으로 버텨내는 일상의 끔찍하고 음산한 기운을 시각적으로 고정한다.</li>
      </ul>
      <h4 class="dsn-sub orange">오렌지</h4>
      <ul class="dsn-ul">
        <li>팽팽한 긴장감 속에서 언제 터질지 모르는 '일촉측발의 위험'과 날것의 진실을 암시하는 경고의 색으로 작용한다. 비닐 막 너머에서 스며 나오는</li>
        <li>오렌지빛 잔상은 가짜 허상 사이로 비집고 들어오는 실재의 온기이자, 동시에 언제 폭발할지 모르는 아슬아슬한 시한폭탄 같은 긴장을 극대화한다.</li>
      </ul>
      <h3 class="dsn-h3">형태</h3>
      <h4 class="dsn-sub orange">불안을 증폭시키는 꺾인 선형</h4>
      <ul class="dsn-ul">
        <li>완만한 곡선이나 안정적인 수직·수평 구조는 최소화하고, 공간 전체가 감싸져 생긴 꺾인 선형으로 이루어지도록 한다.</li>
        <li>내면의 불안과 왜곡된 공포를 물리적 공간에 투사한 것으로, 날것의 실체와 불규칙하게 감싸진 형태는 거주자의 시야를 압박한다.</li>
        <li>불안정한 선들은 사회적 현실이 인간을 어떻게 옥죄고 있는지 시각적으로 보여주도록 한다.</li>
      </ul>
    </div>`
  },
  {
    nav: 'visual', tint: '0,0,0', tintA: 0,
    html: `<div class="dsn-page">
      <h2 class="dsn-h">시각적 규칙</h2>
      <h3 class="dsn-h3">질감</h3>
      <h4 class="dsn-sub green">차갑고 팽팽한 비닐의 촉감성</h4>
      <ul class="dsn-ul">
        <li>크리스토의 포장 미술처럼, 모든 사물과 공간의 표면은 두텁고 탁한 비닐과 비닐 필름으로 팽팽하게 둘러져 있다.</li>
        <li>단단하게 당겨진 비닐의 질감은 날것의 진실과 공포가 밖으로 튀어나오지 못하도록 짓누르는 방어기제의 물성을 뜻한다.</li>
        <li>거주자들은 이 차갑고 인공적인 장막을 손으로 더듬으며, 닿을 수 없는 실재와 마주하는 촉각적 질식감을 매 순간 느끼도록 한다.</li>
      </ul>
      <h3 class="dsn-h3">공간/빛</h3>
      <h4 class="dsn-sub orange">은폐와 왜곡의 투과광</h4>
      <ul class="dsn-ul">
        <li>외부와 철저히 차단된 이 공간은 철제 구조와 비닐 격벽이 겹겹이 겹쳐진 밀폐된 통로이자 방이다.</li>
        <li>비닐 막에 가로막힌 빛은 내부로 스며들지 못한 채 표면에 걸돌며, 날것의 실체와 흔적들을 일그러진 잔상으로만 왜곡해 보여준다.</li>
        <li>이 왜곡된 환경은 거주자들이 스스로 감각을 마비시키고 가짜 표면 뒤에 도피해 살아가게 만드는 근본적인 원인이 된다.</li>
      </ul>
    </div>`
  },
  {
    nav: 'look', tint: '0,0,0', tintA: 0,
    html: `<div class="dsn-page look">
      <h2 class="dsn-h">룩/무드</h2>
      <div class="look-row"><div class="look-k"><h3 class="dsn-h3">룩</h3></div>
        <p class="dsn-p">불투명한 비닐 격벽이 겹겹이 엮혀 빛을 완전히 투과하지 못하는 탁하고 차가운 질감을 만들어낸다. 또한 비닐 표면에 부딪혀 산산이 부서진 희미한 빛은 안으로 스며들지 못한 채, 비닐 격벽 안쪽에 갇힌 본래의 실체를 더욱 기괴하게 일그러진 형상으로 보여 시각적 차단을 극대화한다.</p></div>
      <div class="look-row"><div class="look-k"><h3 class="dsn-h3">무드</h3></div>
        <p class="dsn-p">공간을 무겁게 짓누르는 어둡고 깊은 톤이 거주자를 세상으로부터 철저히 격리시키며 숨이 막힐 듯한 질식감과 밀폐성을 자아낸다. 이는 갇힌 본래의 실체가 뿜어내는 억압된 현실을 외면한 채, 가짜 표면 뒤에 웅크려 스스로 감각을 마비시켜 살아가는 거주자들의 무기력과 공허를 고스란히 담아낸다.</p></div>
    </div>`
  },
  {
    nav: 'universe', tint: '0,0,0', tintA: 0, full: true,
    html: `<div class="dg">
      <svg class="dg-svg" viewBox="0 0 1030 598" preserveAspectRatio="none">
        <path d="M280 193 L120 388 L120 497 L857 497 L857 388 L710 193 Z"/>
        <path d="M120 283 L857 283 M120 388 L857 388"/>
      </svg>
      <h2 class="dg-quote">“외면하려 감춰둔 세계와 일촉측발의 기괴한 공존의 세계"</h2>
      <span class="dg-lbl" style="left:39%;top:44%">막스 베버가 본 근대화</span>
      <span class="dg-sm" style="left:39%;top:48%">#목적 상실</span>
      <span class="dg-lbl" style="left:63%;top:44%">하이데거의 집틀과 낯설음</span>
      <span class="dg-sm" style="left:63%;top:48%">#실존적 공포</span>
      <div class="dg-box hi" style="left:13.6%;top:55%">철창</div>
      <div class="dg-box" style="left:32.8%;top:55%">집틀</div>
      <div class="dg-box" style="left:51.9%;top:55%">섬뜩한 낯설음</div>
      <div class="dg-box" style="left:71.2%;top:55%">일그러진 공존</div>
      <span class="dg-lbl" style="left:38%;top:67%">표현주의</span>
      <span class="dg-sm" style="left:38%;top:71%">#도사린 불안</span>
      <span class="dg-lbl" style="left:58%;top:67%">포장 미술</span>
      <span class="dg-sm" style="left:58%;top:71%">#긴장감</span>
      <p class="dg-bottom">언제 터질지 모를 긴장을 삼킨 채 가공된 표면 뒤로 숨긴 감각</p>
    </div>`
  },
  {
    nav: 'universe', tint: '94,170,125', tintA: 0.5,
    html: `<div class="dsn-page">
      <h2 class="dsn-h big">언제 터질지 모를 긴장을 삼킨 채 가공된 비닐 막 뒤로 감각을 숨긴 채, 외면하려 감춰둔 세계와 일촉측발의 기괴한 공존을 맞이하는 위태로운 태도</h2>
      <p class="dsn-p dsn-dense">이 세계는 막스 베버가 말한 거대한 '철창'과 하이데거의 '집틀'을 바탕으로, 효율과 통제의 논리 속에서 삶의 목적을 잃고 현대사회의 체계 속 익숙해져 부품의 일부로서 전락한 존재다. 인간은 시스템이 준 역할과 기능에 순응하며 살아가지만, 그 과정에서 자신의 감각과 존재의 의미를 점차 잃어간다. 편안하고 익숙한 일상은 이러한 상실을 가려 주는 표면이며, 그 뒤에는 통제와 소외, 불안으로 이루어진 차가운 실재가 도사리고 있다. 거주자들은 익숙한 세계가 낯설게 변하는 순간의 '섬뜩한 낯설음'을 직시하기 두려워, 스스로 감각을 마비시킨 채 가공된 비닐 막 뒤로 도피한다.</p>
      <p class="dsn-p dsn-dense">이들에게 비닐은 현실과의 직접적인 접촉을 차단하고 일상의 안정을 유지하게 하는 보호막이자, 동시에 스스로를 고립시키는 감옥이기도 하다. 감춰진 현실은 사라지지 않은 채 막 너머에 축적되고, 억눌린 공포는 표면을 밀어내며 언제든 드러날 가능성을 품는다. 결국 이 세계는 외면하려는 일상과 감춰진 실재가 얇은 피막 사이에 두고 맞닿아, 일촉측발의 긴장 속에서 기괴한 공존을 이어가는 위태로운 장소다.</p>
      <p class="dsn-p dsn-dense">이러한 세계의 불안은 표현주의가 포착한 내면의 일그러진 공포를 공간의 구조와 물성으로 굳히는 방식으로 구현된다. 비대칭적으로 기울고 날카롭게 꺾인 선들은 위치에 따른 원근감과 질서를 무너뜨리고, 겹쳐진 구조들은 답답하고 억압적인 머리 위의 덩어리가 거주자의 움직임과 시선을 제한한다. 바닥과 벽, 천장의 경계는 중첩된 비닐 막 사이에서 모호해지고, 공간 어디로 이동해도 시스템의 압박에서 벗어날 수 없는 듯한 감각을 형성한다. 덮는 팽팽한 비닐 막은 크리스토와 잔클로드의 포장 미술을 연상시키면서도, 내부의 공포와 날것의 실체를 억누르고 감춰 두는 장치로 작동한다.</p>
      <p class="dsn-p dsn-dense">반투명한 표면은 내부를 완전히 숨기지 못한 채 형체와 움직임을 희미하게 비추며, 주름과 당겨진 흔적은 그 아래에 축적된 압력을 드러낸다. 짙은 초록빛은 공간 전반에 빨려든 생명력과 음습한 불안을 부여하고, 가공된 표면의 틈새로 스며드는 오렌지빛은 은폐된 현실이 새어 나오는 징후이자 언제 폭발할지 모르는 긴장을 극대화하고 있다. 거주자는 자신을 보호한다고 믿는 막이 언제든 찢어질 수 있다는 예감 속에서, 진실이 폭로될 듯한 긴장감을 삼키며 위태로운 생존을 이어간다.</p>
    </div>`
  },
  {
    nav: 'universe', tint: '54,80,63', tintA: 0.5,
    html: `<div class="dsn-page">
      <p class="dsn-p dsn-en">Drawing on Max Weber’s “iron cage” and Heidegger’s concept of “enframing,” this world embodies the existential tragedy of human beings who lose their sense of purpose and become mere components of modern society under the logic of efficiency and control. People live according to the roles and structures imposed by the system, gradually losing touch with their own senses and the meaning of their existence. Comfortable, familiar routines form a surface that conceals this loss, while beneath them lies a cold reality shaped by control, alienation, and anxiety. Afraid to confront the uncanny moment when the familiar becomes strange, the inhabitants numb their senses and retreat behind fabricated plastic membranes. For them, plastic serves as a protective barrier that prevents direct contact with reality and preserves the stability of everyday life, yet it also becomes another prison of their own making. The concealed reality does not disappear; it accumulates behind the membrane, while suppressed fear presses against the surface, threatening to emerge at any moment. Ultimately, this world is a precarious place where everyday life, sustained by avoidance, meets the reality it seeks to conceal across a thin membrane, maintaining a grotesque coexistence under the constant threat of rupture.</p>
      <p class="dsn-p dsn-en">The anxiety of this world takes spatial form by translating the distorted inner fears associated with Expressionism into structure and material. Asymmetrically tilted forms and sharply bent lines destabilize perspective and order, while overlapping structures at varying heights and oppressive overhead masses restrict the inhabitants’ movement and vision. The boundaries between floor, wall, and ceiling dissolve within layers of plastic, creating the sense that no movement can offer an escape from the system’s pressure. The taut plastic membranes enveloping the space evoke the wrapping art of Christo and Jeanne-Claude, while functioning as devices that suppress and seal away the fear and raw reality within. Their translucent surfaces never fully conceal what lies beneath, allowing shapes and movements to remain faintly visible, while wrinkles and stretched seams reveal the pressure accumulating underneath. Deep green tones imbue the space with an unsettling, almost diseased vitality and a damp atmosphere of unease. Orange light seeping through gaps in the fabricated surfaces signals the leakage of concealed reality and the possibility of rupture. Sensing that the membrane they trust to protect them could tear at any moment, the inhabitants continue their precarious survival, swallowing the tension of a truth on the verge of exposure.</p>
    </div>`
  },
  {
    nav: 'ai', tint: '0,0,0', tintA: 0, full: true, art: true,
    html: ``
  }
];

function renderDesign() {
  const prod = document.getElementById('production');

  // 디자인 유니버스 첫 화면 (III / 디자인 유니버스 / Design Universe)
  const intro = document.createElement('section');
  intro.className = 'prod-analyze';
  intro.dataset.block = 'intro';
  intro.dataset.group = 'design';
  intro.dataset.tint = DARK_TINT;
  intro.dataset.tintA = 0.5;
  intro.innerHTML =
    '<div class="analyze-main">' +
    '<p class="analyze-num">III</p>' +
    '<h2 class="analyze-title">Design Universe</h2>' +
    '<p class="analyze-kicker" data-i18n="designKicker">디자인 유니버스</p>' +
    '</div>';
  prod.appendChild(intro);

  designPages.forEach(p => {
    const sec = document.createElement('section');
    sec.className = 'page' + (p.full ? ' ip-full' : '') + (p.art ? ' ai-art-page' : '');
    sec.dataset.nav = p.nav;
    sec.dataset.block = 'page';
    sec.dataset.group = 'design';
    // 영문: 어두운 초록 / 디자인 유니버스 한글: 밝은 초록 / 나머지: 어두운 초록 (Figma 참고)
    // 색은 뒤의 비닐 배경 위에 얹히고, 페이지 사이는 스크롤에 따라 부드럽게 바뀐다
    const col = p.html.includes('dsn-en') ? '60,96,73'
      : p.nav === 'universe' ? '120,210,153'
      : DARK_TINT;
    sec.dataset.tint = p.art ? '0,0,0' : col;
    sec.dataset.tintA = p.art ? 0 : 0.5;
    sec.innerHTML = p.art ? '' : '<div class="page-inner">' + p.html + '</div>';
    prod.appendChild(sec);
  });

  // 디자인 콘셉트 첫 화면 (IV / Design Concept / 디자인 콘셉트)
  const concept = document.createElement('section');
  concept.className = 'prod-analyze';
  concept.dataset.block = 'intro';
  concept.dataset.group = 'concept';
  concept.dataset.tint = DARK_TINT;
  concept.dataset.tintA = 0.5;
  concept.innerHTML =
    '<div class="analyze-main">' +
    '<p class="analyze-num">IV</p>' +
    '<h2 class="analyze-title">Design Concept</h2>' +
    '<p class="analyze-kicker" data-i18n="conceptKicker">디자인 콘셉트</p>' +
    '</div>';
  prod.appendChild(concept);

  // 디자인 콘셉트 내용 화면 (참고 캡처 이미지를 전체 화면으로 사용)
  conceptPages.forEach(p => {
    const sec = document.createElement('section');
    sec.className = 'page concept-img';
    sec.dataset.nav = p.nav;
    sec.dataset.block = 'page';
    sec.dataset.group = 'concept';
    sec.dataset.tint = '0,0,0';
    sec.dataset.tintA = 0;
    sec.style.background = "url('images/" + p.img + "') center/cover no-repeat";
    sec.innerHTML = p.html;
    prod.appendChild(sec);
  });

  // 디자인 콘텍스트 첫 화면 (V / Design ConText / 디자인 콘텍스트)
  const context = document.createElement('section');
  context.className = 'prod-analyze';
  context.dataset.block = 'intro';
  context.dataset.group = 'context';
  context.dataset.tint = DARK_TINT;
  context.dataset.tintA = 0.5;
  context.innerHTML =
    '<div class="analyze-main">' +
    '<p class="analyze-num">V</p>' +
    '<h2 class="analyze-title">Design ConText</h2>' +
    '<p class="analyze-kicker" data-i18n="contextKicker">디자인 콘텍스트</p>' +
    '</div>';
  prod.appendChild(context);

  // 디자인 콘텍스트 내용 화면 (무드 보드 / 스토리보드)
  contextPages.forEach(p => {
    const sec = document.createElement('section');
    sec.className = 'page concept-img';
    sec.dataset.nav = p.nav;
    sec.dataset.block = 'page';
    sec.dataset.group = 'context';
    sec.dataset.tint = '0,0,0';
    sec.dataset.tintA = 0;
    sec.style.background = "url('images/" + p.img + "') center/cover no-repeat";
    sec.innerHTML = p.html;
    prod.appendChild(sec);
  });

  // 디지털 스페이스 첫 화면 (V / Digital space / 디지털 스페이스)
  const digital = document.createElement('section');
  digital.className = 'prod-analyze';
  digital.dataset.block = 'intro';
  digital.dataset.group = 'digital';
  digital.dataset.tint = DARK_TINT;
  digital.dataset.tintA = 0.5;
  digital.innerHTML =
    '<div class="analyze-main">' +
    '<p class="analyze-num">V</p>' +
    '<h2 class="analyze-title">Digital space</h2>' +
    '<p class="analyze-kicker" data-i18n="digitalKicker" style="color:#f3d34a">디지털 스페이스</p>' +
    '</div>';
  prod.appendChild(digital);

  // 디지털 스페이스 내용 화면 (워크플로우 / 사용 AI / 사운드 디자인)
  digitalPages.forEach(p => {
    const sec = document.createElement('section');
    sec.className = 'page concept-img';
    sec.dataset.nav = p.nav;
    sec.dataset.block = 'page';
    sec.dataset.group = 'digital';
    sec.dataset.tint = '0,0,0';
    sec.dataset.tintA = 0;
    sec.style.background = "url('images/" + p.img + "') center/cover no-repeat";
    sec.innerHTML = p.html;
    prod.appendChild(sec);
  });
}

// 사운드 디자인: TrackList (정사각형 3개를 누르면 해당 트랙 재생, 다시 누르면 정지)
const TRK_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="trk-play" d="M8 5v14l11-7z"/>' +
  '<path class="trk-pause" d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
const TRACK_HTML =
  '<div class="trk-shade"></div>' +
  '<div class="trk">' +
    '<h2 class="trk-title">TrackList</h2>' +
    '<button class="trk-sq trk-s1" data-track="track1" aria-pressed="false" aria-label="Track 1">' + TRK_ICON + '</button>' +
    '<button class="trk-sq trk-s2" data-track="track3" aria-pressed="false" aria-label="Track 3">' + TRK_ICON + '</button>' +
    '<button class="trk-sq trk-s3" data-track="track4" aria-pressed="false" aria-label="Track 4">' + TRK_ICON + '</button>' +
    '<div class="trk-cap">' +
      '<p class="trk-ko">눌러서 사운드를 들어보세요!</p>' +
      '<p class="trk-en">Sound Design with AI</p>' +
    '</div>' +
  '</div>';

const digitalPages = [
  { nav: 'dg1', img: 'dg1.jpg', html: '' },
  { nav: 'dg2', img: 'dg2.jpg', html: '' },
  { nav: 'dg3', img: 'plastic.png', html: TRACK_HTML }
];

const contextPages = [
  { nav: 'ctx1', img: 'mood1.jpg', html: '' },
  { nav: 'ctx1', img: 'mood2.jpg', html: '' },
  {
    nav: 'ctx2', img: 'plastic.png',
    html: '<div class="ct ct-center"><h2 class="ct-title">STORY BOARD</h2></div>'
  },
  { nav: 'ctx3', img: 'sb1.jpg', html: '<div class="sb-cap"><h2 class="sb-title">#1. 망상의 시작</h2><p class="sb-p"><span class="sb-tag">[시각적 상태]</span>색채 : 침침하고 기괴한 느낌을 주는 그린과 오염된 듯한 짙은 녹색조가 지배적이다. 어두운 수면과 암석의 어두운 톤과 상단의 톤이 대비되어 불안전한 분위기를 자아낸다.</p><p class="sb-p">빛 : 하늘 전체를 덮은 녹색 비닐망 형태의 구조물 사이로 탁하게 나오려지만, 가록막혀 희미하고 스산한 역광이 중심을 이루도록 한다. 선착장 기둥과 뒷 공간에서 어렴풋이 흘러나오는 밝은 노란 빛이 어두운 수면 위로 산란되며 으스스한 일렁임을 만들도록 한다.</p><p class="sb-p">공간 : 해안가를 따라 복잡하게 얽혀 있는 목조 선착장 다리와 그 위를 거대하게 감싸고 있는 비닐 형태의 구조물로 압도적인 입체감과 폐쇄감을 경험하도록 한다. 비닐은 수면 아래부터 시작되어 지상과 연결되며 기묘한 분위기를 줄 수 있도록 한다.</p><p class="sb-p">질감 : 물에 젖어 미끄럽고 축축한 암석의 질감 위에 탁한 비닐 소재를 덮으며 축축하고 음산한 질감을 전달하도록 한다.</p><p class="sb-p"><span class="sb-tag">[콘텍스트 포인트]</span>거대하게 덮은 녹색 비닐 아래, 축축하게 일렁이는 수면을 따라 현실의 감각이 둔화되고 짙은 망상의 세계로 차츰 빠져드는 시각적 경계 지점이다.</p></div>' },
  { nav: 'ctx3', img: 'sb2.jpg', html: '<div class="sb-cap"><h2 class="sb-title">#2. 외면된 채 박제된 셔터 아일랜드, 길거리</h2><p class="sb-p"><span class="sb-tag">[시각적 상태]</span>색채 : 질식할 듯 밀폐된 느낌을 주는 차가운 그린과 짙은 셀러던 그린이 화면 전체를 지배한다. 박제된 인물들의 어두운 의상과 대비되어 기괴스럽고 차가운 기운을 줄 수 있도록 한다.</p><p class="sb-p">빛 : 뒤편에서 나오는 투과광은 아래 머무며 직선으로 뿜어져 나오지 못하고 비닐의 주름에 따라 흩어지도록 한다.</p><p class="sb-p">공간 : 무중력 상태처럼 위아래 사방이 구별되지 않도록 하고, 비닐 고치가 사방을 메우며 인물들을 겹겹이 가두고 있는 극도의 밀폐를 보여주도록 한다.</p><p class="sb-p">질감 : 팽팽하게 당겨지거나 구겨진 반투명 비닐 막의 매끄럽고 반투명한 질감이 돋보이도록 한다. 비닐 너머로 밀착된 길거리의 사람들의 형태를 괴기스럽게 램핑되어 순간이 정지된 팽팽함을 줄 수 있도록 한다.</p><p class="sb-p"><span class="sb-tag">[콘텍스트 포인트]</span>팽팽한 녹색 비닐막 속에 갇혀 허우적거리는 길거리의 사람들의 손짓과 비명이 박제된, 외면해 온 자아와 기억들이 갇혀져 사방을 압박하는 기괴한 감정을 주도록 한다.</p></div>' },
  { nav: 'ctx3', img: 'sb3.jpg', html: '<div class="sb-cap"><h2 class="sb-title">#3. 애시클리프 정신병원 입구</h2><p class="sb-p"><span class="sb-tag">[시각적 상태]</span>색채 : 스산한 느낌의 심해 녹색과 어둡고 탁한 그레이와 묵직한 블랙톤이 주를 이룬다. 먹구름이 낀 하늘과 거친 암벽, 짙은 바다가 녹색 구조물과 어우러져 어둡게 침묵이 눌린 분위기를 자아내도록 한다.</p><p class="sb-p">빛 : 찌푸린 구름 뒤편에서 자연광은 탁하게 머물며, 구조물 내부 깊은 곳에서 번져 나오는 노란 광원이 비닐의 표면에 부서지도록 한다.</p><p class="sb-p">공간 : 거친 파도가 치는 바다 한가운데에 날카롭게 절제된 기하하적 구조와 비닐막이 솟아 있으며, 수면 위로 뻗은 통로가 입구로 이어지도록 한다. 단단하고 위압적인 분위기이자 차단된 공간감을 형성하도록 한다.</p><p class="sb-p">질감 : 요통치는 바다와 차가운 물결, 날카롭게 솟은 암석의 거친 질감, 그리고 위에 팽팽하게 뒤덮은 반투명 비닐막의 구겨지고 차가운 광택 질감이 대비를 이루며 축축하고 답답한 감각을 강조한다.</p><p class="sb-p"><span class="sb-tag">[콘텍스트 포인트]</span>거친 파도 위 날카롭게 솟은 기하학적 녹색 비닐과 지그재그 통로를 통해, 도망칠 수 없는 완전한 격리와 왜곡된 무의식으로 들어서는 진입점이다.</p></div>' },
  { nav: 'ctx3', img: 'sb4.jpg', html: '<div class="sb-cap"><h2 class="sb-title">#4. 애시클리프 중앙 복도</h2><p class="sb-p"><span class="sb-tag">[시각적 상태]</span>색채 : 밀폐되어 왜곡된 정신 상태를 상징하는 짙은 그린과 올리브 그린 톤이 전며을 뒤덮고 있다, 어두움 무채색의 그늘과 비닐 너머 희미한 인물들의 어두운 실루엣이 조화를 이루며 기괴하고 불안정한 분위기를 만든다.</p><p class="sb-p">빛 : 사방으로 번지는 빛의 비닐막의 자글자글한 주믈과 바닥의 표면에 산라되어 날카롭고 번뜩이는 빛이 있도록 한다.</p><p class="sb-p">공간 : 중앙의 오각형 문을 중심으로 좌우 벽면 전체가 팽팽한 녹색 비닐막으로 가로막한 긴장감 넘치는 통로 겸 수감 공간이다. 양옆 비닐막 너머로 손을 뻗치는 인물들의 형상이 시야를 방해하며 외부와 완전히 차단되지 못한 채 현실이 파고는위태로움과 긴장감이 있도록 한다.</p><p class="sb-p">질감 : 구겨진 반투명 비닐막과 습기에 젖어 유강 같은 질감, 그 너머로 밀착된 사람들의 손과 신체 윤곽, 그리고 바닥에 흥건히 고여 빛을 반사하는 습한 바닥의 축축한 질감을 사용한다.</p><p class="sb-p"><span class="sb-tag">[콘텍스트 포인트]</span>양옆 비닐막을 찢고 나올 듯 손을 뻗는 광기 어린 갇힌 환영들과 빛을 발하는 중앙의 오각형 문을 통해, 감춰둔 위태로운 현실이 점점 마주하게 하며, 혼돈을 주며, 폐쇄 병동의 위압적인 공포를 시각화한 공간이다.</p></div>' },
  { nav: 'ctx3', img: 'sb5.jpg', html: '<div class="sb-cap"><h2 class="sb-title">#5. 혼동과 혼란, 위태로움의 C폐쇄 병동 수감공간</h2><p class="sb-p"><span class="sb-tag">[시각적 상태]</span>색채 : 밀폐되어 왜곡된 정신 상태를 상징하는 짙은 그린과 올리브 그린 톤이 전며을 뒤덮고 있다, 어두움 무채색의 그늘과 비닐 너머 희미한 인물들의 어두운 실루엣이 조화를 이루며 기괴하고 불안정한 분위기를 만든다.</p><p class="sb-p">빛 : 사방으로 번지는 빛의 비닐막의 자글자글한 주믈과 바닥의 표면에 산라되어 날카롭고 번뜩이는 빛이 있도록 한다.</p><p class="sb-p">공간 : 중앙의 오각형 문을 중심으로 좌우 벽면 전체가 팽팽한 녹색 비닐막으로 가로막한 긴장감 넘치는 통로 겸 수감 공간이다. 양옆 비닐막 너머로 손을 뻗치는 인물들의 형상이 시야를 방해하며 외부와 완전히 차단되지 못한 채 현실이 파고는위태로움과 긴장감이 있도록 한다.</p><p class="sb-p">질감 : 구겨진 반투명 비닐막과 습기에 젖어 유강 같은 질감, 그 너머로 밀착된 사람들의 손과 신체 윤곽, 그리고 바닥에 흥건히 고여 빛을 반사하는 습한 바닥의 축축한 질감을 사용한다.</p><p class="sb-p"><span class="sb-tag">[콘텍스트 포인트]</span>양옆 비닐막을 찢고 나올 듯 손을 뻗는 광기 어린 갇힌 환영들과 빛을 발하는 중앙의 오각형 문을 통해, 감춰둔 위태로운 현실이 점점 마주하게 하며, 혼돈을 주며, 폐쇄 병동의 위압적인 공포를 시각화한 공간이다.</p></div>' },
  { nav: 'ctx3', img: 'sb6.jpg', html: '<div class="sb-cap"><h2 class="sb-title">#6. 레이첼 솔란도, B병동 수감공간</h2><p class="sb-p"><span class="sb-tag">[시각적 상태]</span>색채 : 오염된 벽면에 세이지 그린과 올리브 그린 토이 녹슬고 때 탄 벽면을 덮고 있다. 벽면을 따라 길게 흘러내린 오염 자국와 비닐 아래의 차가운 스테인리스 메탈 톤이 대비되어 정체된 광기를 줄 수 있도록 한다.</p><p class="sb-p">빛 : 비닐막에 감싸인 형광등 조명에서 떨어져 나오는 차갑고 노란 빛의 형광 특유의 조도가 공간 전체에 스산하게 퍼진다.</p><p class="sb-p">공간 : 육중한 철제 문과 환기 파이프, 비닐로 봉인된 의료 집기들과 이끼 바닥 위에 바닐로 덮인 차가운 격리 병실 공간이다. 주요 오브제들이 비닐로 둘러쌓여 철저히 봉인해둔 감정을 시각적으로 보여준다.</p><p class="sb-p">질감 : 젖어 있는 축축한 이끼와 오염 물질의 질감, 그리고 벽면의 흘러내린 오염 흔ㅈ적이 축축하고 정체된 싦가을 부여한다</p><p class="sb-p"><span class="sb-tag">[콘텍스트 포인트]</span>비닐로 철저히 봉인된 차가운 사물들과 벽면을 따라 흘러내린 오염의 흔적, 그리고 바닥의 채운 축축한 이끼를 통해 인물의 방치된 광기와 비극이 정체된 격리 수감 공간이다.</p></div>' },
  { nav: 'ctx3', img: 'sb7.jpg', html: '<div class="sb-cap"><h2 class="sb-title">#7. 현실과 망상의 저울질, 기괴한 연결</h2><p class="sb-p"><span class="sb-tag">[시각적 상태]</span>색채 : 연두와 녹색이 오묘하게 섞인 골드 그린과 어두운 톤의 바닥, 바닥을 덮은 짙은 초록의 이끼 그린 톤이 어우러져 생명감이 있으면서도 덮인 비닐로 부패한 느낌을 준다,</p><p class="sb-p">빛 : 천장의 구조물 틈새에서 비쳐 내려오는 일광 및 역광이 반투명 비닐막 표현에 부딪혀 입자처럼 번쩍이는 금빛 입자 광체를 형성한다, 빛을 받는 곳과 어두운 바닥 사이의 명암 대비가 환각적이면서도 스산한 아우라를 연출한다.</p><p class="sb-p">공간 : 꺽인 거대한 구조물과 상단에서 늘어뜨러진 비닐막이 사방을 뒤덮고 있으며, 뾰족한 구조물 모서리에 걸려 팽팽하게 찔러 올려진 비닐막 아래로 방호복 인물들이 배치된 미궁형 공간이다.</p><p class="sb-p">질감 : 입자가 번쩍이는 반투명 비닐막의 입체적 질감과 바닥 덤불 망 위에 얇게 얽힌 비닐, 그리고 방호목의 어둠과 둔탁한 질감이 대비를 이루도록 한다.</p><p class="sb-p"><span class="sb-tag">[콘텍스트 포인트]</span>번쩍이는 기괴한 비닐 그물망과 방호복 인물들을 통해 객곽적인 연구, 관찰의 영역인 현실과 주관적 환각인 망상이 공존하며 정교하게 저울질되며 지배당하는 기괴하게 연결된 경계 공간이다.</p></div>' },
  { nav: 'ctx3', img: 'sb8.jpg', html: '<div class="sb-cap"><h2 class="sb-title">#8. 현실과의 마주침</h2><p class="sb-p"><span class="sb-tag">[시각적 상태]</span>색채 : 침침하고 무거운 딥 포리스트 그린과 다크 그레이, 오프블랙 톤이 공간 전체를 짓누르고 있다. 어두운 녹색 비닐과 어둥ㅁ으로 서늘한 차가움을 자아내도록 한다.</p><p class="sb-p">빛 : 정면 및 상단 비닐막 너머에서 떨어지는 희미한 백색 투과강이 수술대와 인물의 비닐 기눙, 그리고 바닥 전체에 깔린 비닐 표면에 은은하게 산란된다. 빛이 닿지 않는 어두운 구석의 짙은 음영이 스산하고 정숙한 긴장감을 만든다.</p><p class="sb-p">공간 : 사방이 녹색 비닐막으로 철저히 봉인된 밀실 중앙에 비닐로 덮인 수술대가 놓여 있고, 그 곁에 어둥으로 덮인 인물이 고여히 서 있는 극도의 정적인 관찰이자 음영 속에서 현실을 토해내는 공간이다.</p><p class="sb-p">질감 : 사방에 늘어진 반투면 비닐막의 주름진 유광 질감, 그리고 미끈한 의상의 비닐 질감으로 이룬다.</p><p class="sb-p"><span class="sb-tag">[콘텍스트 포인트]</span>모든 망상과 환각의 커튼이 걷히고, 비닐로 봉인된 수술대 위에서 차가운 현실의 진실 및 자아의 실체와 정면으로 직면하게 되는 정적이고 서늘한 도달점이다.</p></div>' },
  { nav: 'ctx3', img: 'sb9.jpg', html: '<div class="sb-cap"><h2 class="sb-title">#9. 외면하려 감춰둔 세계로</h2><p class="sb-p"><span class="sb-tag">[시각적 상태]</span>색채 : 거친 파도와 짙은 먹빛 바다와 먹구름 낀 하늘, 그리고 우측 등대 꼭대기에서 흘러나오는 희미한 노란 광원이 대비되어 스산한 비장감을 자아낸다.</p><p class="sb-p">빛 : 먹구름 낀 하늘 틈새로 부셔져 내리는 차가운 백색 역광과 등대 끝자락의 잔잔한 광원이 지체된 바닥 비닐막과 수면에 반사되도록 한다. 팽팽한 비닐 면을 따라 일러이는 반사광이 끝자락의 등대의 위엄으로 인호하는 느낌을 주도록 한다.</p><p class="sb-p">공간 : 거친 암초 바다를 지나 우측 멀리 솟은 등대로 향하는 꺽인 선형 형태의 기하학적 비닐 다리가 길게 연결된 압도적 개방감과 고립감이 공존하는 공간이다.</p><p class="sb-p">질감 : 프레임에 팽팽하게 당겨진 채 일부 찢어진 반투명 비닐막의 질감과 거친 암석, 요동치는 바다의 차가운 물결, 그리고 다리 위에 젖어 있는 비닐의 축축한 질감이 이루도록 한다.</p><p class="sb-p"><span class="sb-tag">[콘텍스트 포인트]</span>거친 암초 바다 위를 비닐 터널로 질러가 멀리 빛나는 등대로 향하는 끝자락, 오랫동안 외면하고 은폐해 온 무의식 속 최종 진실과 마지막으로 대면하러 가는 고독한 도달점이다.</p></div>' },
  { nav: 'ctx3', img: 'sb10.jpg', html: '<div class="sb-cap"><h2 class="sb-title">#10. 현실, 그리고 등대 안 기억들</h2><p class="sb-p"><span class="sb-tag">[시각적 상태]</span>색채 : 오염되고 정체된 느끼을 주는 짙은 올리브 그린과 카키 그린, 묵직한 다크 그레이 톤이 전며을 메우도록 한다. 비닐막 아래 인물들은 차가운 암전의 그늘이 어우러져 어두운 침점의 비극의 분위기를 형성한다.</p><p class="sb-p">빛 : 뾰족한 비닐 산맥을 표면에 따라 반사되는 강력한 백색의 하이라이트 투과광이 주를 이루도록 한다. 주름지고 구겨진 비닐 각면에 잘게 산란되는 빛과 그늘진 인물 위 음영의 명암 대비를 이루도록 한다.</p><p class="sb-p">공간 : 뾰족하게 솟아 오른 비닐 산맥막 아래 인물들이 고요하게 갇힌 현실을 바닥 아래 마주하도록 한다.</p><p class="sb-p">질감 : 뾰족한 형태에 걸려 팽팽하게 구겨진 반투명 비닐의 매끈한 유광 질감과 비닐에 덮인 인물의 실루엣으로 두터운 질감의 대비를 이루도록 한다.</p><p class="sb-p"><span class="sb-tag">[콘텍스트 포인트]</span>등대 중심부에서 마주한 자아의 깊은 무의식속, 뾰족한 비닐막 아래 박제된 인물을 통해 억눌린 기억 속 참혹한 현실과 기억의 체를 집합적으로 마주하는 도달점이다.</p></div>' },
  { nav: 'ctx3', img: 'sbg1.jpg', html: '' },
  { nav: 'ctx3', img: 'sbg2.jpg', html: '' },
  { nav: 'ctx3', img: 'sbg3.jpg', html: '' },
  { nav: 'ctx3', img: 'sbg4.jpg', html: '' },
  { nav: 'ctx3', img: 'sbg5.jpg', html: '' },
  { nav: 'ctx3', img: 'sbg6.jpg', html: '' },
  { nav: 'ctx3', img: 'sbg7.jpg', html: '' },
  { nav: 'ctx3', img: 'sbg8.jpg', html: '' }
];

// 글자는 HTML로 직접 써서 선명하게 (cqw 단위: 화면 너비에 따라 같이 커짐)
const conceptPages = [
  {
    nav: 'concept1', img: 'cbg_web.jpg',
    html: '<div class="ct ct-center ct-low"><p class="ct-body big">비닐 뒤 감춰진 기괴한 초록의 감각,<br>노랑과 주황을 거쳐 붉게 타오르는 일그러진 현실의 위계를 뒤엎으려는 위태로운 공존의 순간</p></div>'
  },
  {
    nav: 'concept2', img: 'plastic.png',
    html: '<div class="ct ct-center"><h2 class="ct-title">Shutter Island</h2></div>'
  },
  {
    nav: 'concept3', img: 'plastic.png',
    html: '<div class="ct ct-center"><h2 class="ct-title">Character</h2></div>'
  },
  {
    nav: 'concept3', img: 'cbg_teddy.jpg',
    html: '<div class="ct ct-tr"><h2 class="ct-title">Teddy Daniels</h2>' +
      '<p class="ct-body ct-r">남성 모델이 투명한 비닐 재질의 베이지색 정장 차림으로, 몸에 검은색 전선이 연결되어 있고,<br>왼쪽 볼에 밴드 에이드가 붙어 있으며, 입에 담배를 물고 있다.<br>혼란에 점차 익숙해진 얼굴과 그렇지 못한 행동</p></div>'
  },
  {
    nav: 'concept3', img: 'cbg_chuck.jpg',
    html: '<div class="ct ct-tl"><h2 class="ct-title yellow">Chuck Owl</h2>' +
      '<p class="ct-body yellow">머리카락이 곱슬곱슬한 검은 남성으로, 갈색 셔츠에 투명한 비옷을 입고 있으며,<br>어깨와 등에 검은색 케이블이 연결되어 있는 모습이다. 세상에 절인 표정</p></div>'
  },
  {
    nav: 'concept3', img: 'cbg_dolores.jpg',
    html: '<div class="ct ct-br"><h2 class="ct-title">Dolores Chanal</h2>' +
      '<p class="ct-body ct-r">헝클어진 어두운 머리카락과 낡고 지친 인상.<br>감각을 감춰둔 비닐막에 신체가 갇힌 채 거꾸로 매달려 있다. 힘들지만 익숙해진 모습</p></div>'
  },
  {
    nav: 'concept3', img: 'cbg_rachel.jpg',
    html: '<div class="ct ct-br2"><h2 class="ct-title orange">Rachel Solando</h2>' +
      '<p class="ct-body ct-r orange">날카로운 턱선과 도드라진 광대뼈, 그리고 신중한 표정을 가진 성인 여성.<br>양쪽 눈을 가로지르는 굵은 검은 줄무늬가 볼의 뾰족한 끝으로 점점 가늘어진다.<br>그녀는 검은색 하이넥 상의 위에 각진 주름이 있는 길고 반투명한 짙은 에메랄드색 비닐 코트를 입고 있다</p></div>'
  },
  {
    nav: 'concept3', img: 'cbg_others.jpg',
    html: '<div class="ct ct-bl"><h2 class="ct-title yellow">The Others</h2>' +
      '<p class="ct-body yellow"><b>다섯 명의 병동 관찰자.</b> 검은 하이넥 위로 짙은 에메랄드빛 반투명 비닐을 겹쳐 입는다.<br>어깨에서 바깥으로 뻗은 각진 비닐 패널은 겹복처럼 펼쳐진 실루엣을 만든다.<br>한자의 시점에서 올려다보면 이들의 침착함은 통보다 감시에 가깝게 느껴진다.</p></div>'
  }
];

const DARK_TINT = '24,74,55';

// 디자인·콘셉트 구역: 현재 블록과 다음 블록 사이를 스크롤에 따라 부드럽게 섞는다
// (각 페이지 중앙에서는 그 페이지 색, 다음 페이지로 넘어가는 구간에서 그라데이션)
function dsnColorAt(block, mid) {
  const els = [...prodView.querySelectorAll('[data-block][data-tint]')]
    .filter(e => ['design', 'concept', 'context', 'digital'].includes(e.dataset.group));
  const k = els.indexOf(block);
  const nx = els[k + 1];
  const parse = el => ({ rgb: el.dataset.tint.split(',').map(Number), a: +el.dataset.tintA || 0 });
  const A = parse(block);
  if (!nx) return { rgb: A.rgb, a: A.a };
  const span = nx.offsetTop - block.offsetTop;
  const start = block.offsetTop + span * 0.5; // 앞 절반은 그 페이지 색 유지
  let f = span > 0 ? (mid - start) / (span * 0.5) : 1;
  f = Math.min(Math.max(f, 0), 1);
  f = f * f * (3 - 2 * f); // 부드러운 곡선
  const B = parse(nx);
  return {
    rgb: A.rgb.map((v, i) => Math.round(v + (B.rgb[i] - v) * f)),
    a: A.a + (B.a - A.a) * f
  };
}

// 분석 페이지 HTML 만들기
function renderAnalysis() {
  const prod = document.getElementById('production');

  analysisPages.forEach(p => {
    const sec = document.createElement('section');
    sec.className = 'page' + (p.nav === 'story' ? '' : ' dark');
    sec.dataset.nav = p.nav;
    sec.dataset.block = 'page';
    sec.dataset.group = p.group || 'analyze';

    let html = '';
    if (p.kind === 'story') {
      html += '<div class="story-text">' + p.paras.map(t => `<p>${t}</p>`).join('') + '</div>';
      html += `<h2 class="story-head">${p.head}</h2>`;
    } else {
      if (p.header) html += `<p class="page-head">${p.header}</p>`;
      if (p.title) html += `<h2 class="page-title">${p.title}</h2>`;

      const cls = ['entries', p.cols === 1 ? 'one' : '', p.bar ? 'bar' : ''].join(' ').trim();
      html += `<div class="${cls}">` + p.items.map(it =>
        '<article class="entry">' +
        (it.title ? `<h3>${it.title}</h3>` : '') +
        (it.tag ? `<p class="tag">${it.tag}</p>` : '') +
        `<p class="body">${it.body}</p>` +
        (it.keys ? `<p class="keys">${it.keys}</p>` : '') +
        '</article>'
      ).join('') + '</div>';

      if (p.foot) html += `<p class="page-foot">${p.foot}</p>`;
    }

    sec.innerHTML = '<div class="page-inner">' + html + '</div>';
    prod.appendChild(sec);
  });

  // 해석 섹션 첫 화면 (II / 해석 / INTERPRETATION)
  const interp = document.createElement('section');
  interp.className = 'prod-analyze';
  interp.dataset.block = 'intro';
  interp.dataset.group = 'interp';
  interp.innerHTML =
    '<div class="analyze-main">' +
    '<p class="analyze-num">II</p>' +
    '<h2 class="analyze-title">INTERPRETATION</h2>' +
    '<p class="analyze-kicker" data-i18n="interpKicker">해석</p>' +
    '</div>';
  prod.appendChild(interp);

  renderInterp();
  renderDesign();
}

// 글자가 화면 밖으로 잘리지 않도록, 페이지마다 내용 크기를 자동으로 줄여 한 화면에 맞춤
function fitPages() {
  document.querySelectorAll('#production .page').forEach(sec => {
    if (!sec.clientHeight) return;
    const inner = sec.querySelector('.page-inner');
    if (!inner) return; // AI 아트 페이지는 내용 없이 이미지만
    // 위쪽 여백(메뉴 줄 아래)은 축소되지 않도록 줌 값으로 보정
    const pad = Math.max(90, sec.clientHeight * 0.2);
    // 기준: 원래 16:9 화면(1000 x 562)에서의 글자 크기. 화면이 커지면 글자도 같이 커짐
    let z = Math.min(2, Math.min(sec.clientWidth / 1000, sec.clientHeight / 562));
    inner.style.zoom = z;
    inner.style.paddingTop = (pad / z) + 'px';
    while (sec.scrollHeight > sec.clientHeight + 2 && z > 0.5) {
      z = +(z - 0.03).toFixed(2);
      inner.style.zoom = z;
      inner.style.paddingTop = (pad / z) + 'px';
    }
  });
}

// ===== 화면 전환 =====
function showView() {
  const id = window.location.hash.replace('#', '') || 'home';
  const views = document.querySelectorAll('.view');
  const target = document.getElementById(id);

  const viewToShow = target && target.classList.contains('view') ? target : document.getElementById('home');

  views.forEach(view => view.classList.remove('active'));
  viewToShow.classList.add('active');

  // 다시 열 때 스크롤과 어둡기 초기화
  prodView.scrollTop = 0;
  if (id === 'production') fitPages();
  analyzeBg.classList.toggle('on', id === 'production');
  updateDim();

  window.scrollTo(0, 0);
}

// ===== Production 스크롤 연출 + 상단 메뉴 =====
const prodView = document.getElementById('production');
const analyzeHeader = document.getElementById('analyzeHeader');
const navSpans = document.querySelectorAll('.analyze-nav span');
const analyzeBg = document.getElementById('analyzeBg');
const analyzeShade = document.getElementById('analyzeShade');
const analyzeTint = document.getElementById('analyzeTint');
const navAnalyze = document.getElementById('navAnalyze');
const navInterp = document.getElementById('navInterp');
const navDesign = document.getElementById('navDesign');
const navConcept = document.getElementById('navConcept');
const navContext = document.getElementById('navContext');
const navDigital = document.getElementById('navDigital');

// 스크롤 위치(화면 단위, u = 0 히어로, 1 분석 첫 화면, 2 스토리텔링, 3 이후 캐릭터·시공간)
// 캡처 이미지의 색을 측정해서 맞춘 값
//  - 검정 막: 히어로 → 분석 첫 화면으로 넘어갈 때 어둠을 걷음
//  - 초록 막: 스토리텔링 구간에서만 밝은 회녹색이 올라옴 (캡처 색 ≈ rgb(49,73,58))
const BLACK_KEYS = [[0, 1], [1, 0]];
const TINT_KEYS = [[1, 0], [2, 0.5], [2.8, 0], [99, 0]];

function interp(u, k) {
  if (u <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) {
    if (u <= k[i][0]) {
      const [u0, v0] = k[i - 1];
      const [u1, v1] = k[i];
      return v0 + (v1 - v0) * (u - u0) / (u1 - u0);
    }
  }
  return k[k.length - 1][1];
}

function updateDim() {
  const h = prodView.clientHeight || 1;
  const t = prodView.scrollTop;

  // 첫 화면 → 분석 화면: 어두워졌다가 밝아지는 전환
  const p = Math.min(Math.max(t / h, 0), 1);
  prodView.style.setProperty('--dim', p);
  prodView.style.setProperty('--dim2', 1 - p);

  // 뒤의 비닐 배경 어둡기 (스크롤 위치에 따라 자연스럽게 변함)
  analyzeShade.style.opacity = interp(t / h, BLACK_KEYS);
  analyzeTint.style.opacity = interp(t / h, TINT_KEYS);

  // 첫 화면을 벗어나면 상단 메뉴 표시
  analyzeHeader.classList.toggle('show', t > h * 0.5);

  // 지금 보이는 블록 찾기 (분석/해석 첫 화면 또는 내용 페이지)
  const mid = t + h * 0.5;
  let block = null;
  prodView.querySelectorAll('[data-block]').forEach(el => {
    if (el.offsetTop <= mid) block = el;
  });
  if (!block) return;

  // 블록이 속한 메뉴 묶음만 보이기 (분석 3개 / 해석 4개)
  const group = block.dataset.group;
  navAnalyze.style.display = group === 'analyze' ? 'flex' : 'none';
  navInterp.style.display = group === 'interp' ? 'flex' : 'none';
  navDesign.style.display = group === 'design' ? 'flex' : 'none';
  navConcept.style.display = group === 'concept' ? 'flex' : 'none';
  navContext.style.display = group === 'context' ? 'flex' : 'none';
  navDigital.style.display = group === 'digital' ? 'flex' : 'none';

  // 해석 구역: 각 페이지의 배경 색을 그대로 적용
  // 디자인·콘셉트 구역: 페이지 사이를 부드럽게 섞어 어둡다 → 초록 → 어둡다
  if (group === 'interp') {
    analyzeShade.style.opacity = 0;
    analyzeTint.style.background = 'rgb(' + (block.dataset.tint || '0,0,0') + ')';
    analyzeTint.style.opacity = block.dataset.tintA || 0;
  } else if (group === 'design' || group === 'concept' || group === 'context' || group === 'digital') {
    const c = dsnColorAt(block, mid);
    analyzeShade.style.opacity = 0;
    analyzeTint.style.background = 'rgb(' + c.rgb.join(',') + ')';
    analyzeTint.style.opacity = c.a;
  }

  // 첫 화면은 메뉴 전부 100%, 내용 페이지는 해당 메뉴만 100% (나머지 50%)
  const isIntro = block.dataset.block === 'intro';
  const navNow = group === 'analyze' ? navAnalyze : group === 'interp' ? navInterp
    : group === 'design' ? navDesign : group === 'context' ? navContext
    : group === 'digital' ? navDigital : navConcept;
  const spans = navNow.querySelectorAll('span');
  spans.forEach(s => s.classList.toggle('on', isIntro || s.dataset.nav === block.dataset.nav));
}

prodView.addEventListener('scroll', updateDim);

// 상단 메뉴 누르면 해당 구역으로 이동
navSpans.forEach(s => {
  s.addEventListener('click', () => {
    const sec = prodView.querySelector(`.page[data-nav="${s.dataset.nav}"]`);
    if (sec) prodView.scrollTo({ top: sec.offsetTop, behavior: 'smooth' });
  });
});

// 화살표 누르면 분석 화면으로 내려가기
document.getElementById('chevron').addEventListener('click', () => {
  prodView.scrollTo({ top: prodView.clientHeight, behavior: 'smooth' });
});

window.addEventListener('hashchange', showView);
window.addEventListener('resize', () => {
  if (prodView.classList.contains('active')) fitPages();
});
window.addEventListener('DOMContentLoaded', () => {
  renderAnalysis();
  applyLanguage();
  showView();
});


// ===== 연락처 화면: 흰 "contact" 글자가 점으로 흩어지며 뒷면(연락처)이 나타남 =====
(function () {
  const canvas = document.getElementById('ctCanvas');
  const back = document.getElementById('ctBack');
  if (!canvas || !back) return;
  const ctx = canvas.getContext('2d');
  const HOLD = 1000;      // 글자가 잠시 머무는 시간 (ms)
  const SCATTER = 1700;   // 흩어지는 시간 (ms)
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let parts = [], raf = 0, t0 = 0, w = 0, h = 0;

  function build() {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const off = document.createElement('canvas');
    off.width = w;
    off.height = h;
    const o = off.getContext('2d');
    const fs = Math.min(w * 0.2, h * 0.36);
    o.fillStyle = '#000';
    o.font = '600 ' + fs + "px Inter, 'Noto Sans KR', system-ui, sans-serif";
    o.textAlign = 'center';
    o.textBaseline = 'middle';
    o.fillText('contact', w / 2, h / 2);
    const data = o.getImageData(0, 0, w, h).data;
    const step = Math.max(3, Math.round(fs / 42));

    parts = [];
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        if (data[(y * w + x) * 4 + 3] > 128) {
          const a = Math.random() * Math.PI * 2;
          const sp = (w * 0.0012) * (0.6 + Math.random() * 1.6);
          parts.push({
            x0: x, y0: y,
            vx: Math.cos(a) * sp * 90,
            vy: Math.sin(a) * sp * 90 - 40,   // 살짝 위로 튀게
            d: Math.random() * 0.45,          // 흩어지는 시작 시간 차이
            r: step * 0.42
          });
        }
      }
    }
  }

  function ease(x) { return x * x * (3 - 2 * x); }

  function frame(now) {
    const t = now - t0;
    ctx.clearRect(0, 0, w, h);

    if (t < HOLD) {
      // 흰 배경 + 검은 글자 (점)
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#000';
      for (const p of parts) {
        ctx.beginPath();
        ctx.arc(p.x0, p.y0, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
      return;
    }

    const k = Math.min(1, (t - HOLD) / SCATTER);
    // 흰 배경은 뒤쪽 어두운 배경으로 서서히 바뀜
    const bgA = 1 - Math.min(1, Math.max(0, (k - 0.25) / 0.75));
    if (bgA > 0) {
      ctx.fillStyle = 'rgba(255,255,255,' + bgA.toFixed(3) + ')';
      ctx.fillRect(0, 0, w, h);
    }
    // 점들이 흩어지며 사라짐
    for (const p of parts) {
      const q = Math.min(1, Math.max(0, (k - p.d) / 0.55));
      if (q >= 1) continue;
      const e = ease(q);
      const alpha = 1 - q;
      ctx.fillStyle = 'rgba(0,0,0,' + alpha.toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(p.x0 + p.vx * e, p.y0 + p.vy * e + 60 * e * e, p.r * (1 + 0.6 * e), 0, Math.PI * 2);
      ctx.fill();
    }

    if (k < 0.55) back.classList.remove('show');
    if (k >= 0.55) back.classList.add('show');

    if (k < 1) {
      raf = requestAnimationFrame(frame);
    } else {
      ctx.clearRect(0, 0, w, h);
      back.classList.add('show');
      raf = 0;
    }
  }

  function start() {
    cancelAnimationFrame(raf);
    build();
    back.classList.remove('show');
    if (reduce) {
      ctx.clearRect(0, 0, w, h);
      back.classList.add('show');
      return;
    }
    t0 = performance.now();
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
  }

  function sync() {
    if (window.location.hash === '#contact') start();
    else stop();
  }

  window.addEventListener('hashchange', sync);
  if (window.location.hash === '#contact') sync();
})();

/* ===== 사운드 디자인 TrackList 플레이어 ===== */
(function () {
  let audio = null;
  let current = null; // 마지막으로 누른 정사각형 (재생 중이거나 일시정지)
  let io = null;

  function setOn(btn, on) {
    if (!btn) return;
    btn.classList.toggle('is-on', on);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  }
  function getAudio() {
    if (!audio) {
      audio = new Audio();
      audio.preload = 'auto';
      audio.addEventListener('ended', () => setOn(current, false));
    }
    return audio;
  }
  function startPlay(btn) {
    const a = getAudio();
    document.querySelectorAll('.trk-sq').forEach(b => { if (b !== btn) setOn(b, false); });
    setOn(btn, true);
    try {
      const p = a.play();
      if (p && p.catch) p.catch(() => setOn(btn, false));
    } catch (e) { setOn(btn, false); }
    watchPage(btn);
  }
  function stopAudio() {
    try { if (audio) audio.pause(); } catch (e) {}
    setOn(current, false);
  }
  // 사운드 페이지에서 벗어나면(스크롤로 대부분 사라지면) 자동 정지
  function watchPage(btn) {
    if (!('IntersectionObserver' in window)) return;
    const page = btn.closest('.page');
    if (!page) return;
    if (!io) {
      io = new IntersectionObserver(entries => {
        entries.forEach(e => { if (!e.isIntersecting || e.intersectionRatio < 0.3) stopAudio(); });
      }, { root: btn.closest('#production'), threshold: [0, 0.3] });
    }
    io.observe(page);
  }

  document.addEventListener('click', e => {
    const btn = e.target && e.target.closest ? e.target.closest('.trk-sq') : null;
    if (!btn) return;
    const a = getAudio();
    if (btn === current) {
      if (a.paused) startPlay(btn);
      else { a.pause(); setOn(btn, false); }
      return;
    }
    current = btn;
    try {
      a.pause();
      a.src = 'audio/' + btn.dataset.track + '.mp3';
      a.currentTime = 0;
    } catch (err) { setOn(btn, false); return; }
    startPlay(btn);
  });

  window.addEventListener('hashchange', stopAudio);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopAudio(); });
})();
