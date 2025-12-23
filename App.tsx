
import React, { useState, useEffect } from 'react';
import { SlideContent as SlideContentType } from './types';
import MobileMockup from './components/MobileMockup';
import WebDashboardMockup from './components/WebDashboardMockup';
import ProcessView from './components/ProcessView';
import { ChevronRight, ChevronLeft, Calendar, Layout, Users, TrendingUp, CheckCircle2, User, Palette, Monitor, Smartphone, MessageSquare, Layers, PenTool, Search, Zap, PieChart, Target, Swords, Scale, SmartphoneNfc, MousePointerClick } from 'lucide-react';

const SLIDES: SlideContentType[] = [
  {
    id: 0,
    type: 'intro',
    title: '오늘훈남 사장님용\n통합 예약 관리 솔루션',
    subtitle: 'B2B Product Design Case Study',
    content: '모바일 앱과 PC 웹을 아우르는 심리스(Seamless)한 예약 관리 경험으로, 1인 샵 점주들의 운영 효율을 40% 개선한 프로젝트입니다.',
  },
  {
    id: 1,
    type: 'problem',
    title: 'PC와 모바일,\n단절된 경험의 문제',
    subtitle: 'The Problem',
    content: [
      '이동 중에는 모바일로, 매장에서는 PC로 예약을 확인하지만 데이터 동기화가 느림',
      '모바일의 작은 화면으로는 주간 일정을 한눈에 파악하기 어려움',
      'PC 버전은 복잡한 엑셀 스타일 UI로 인해 학습 곡선이 높음'
    ],
    visualComponent: <div className="flex gap-4 items-end"><MobileMockup screenType="calendar" /><div className="w-40 h-60 bg-slate-200 rounded-xl border-4 border-slate-300 flex items-center justify-center text-slate-400 font-bold text-center p-2">Legacy<br/>PC Ver</div></div>
  },
  {
    id: 2,
    type: 'research',
    title: '이탈이 발생하는 구간:\n"일정 조율"의 병목 현상',
    subtitle: 'Pain Point Funnel',
    content: [
      '예약 문의는 많지만 확정까지 이어지는 전환율은 35%에 불과함',
      '수기 확인 및 카카오톡 대응 과정에서 고객 이탈률 60% 발생',
      '실시간 예약 가능 여부를 즉시 확인할 수 없는 것이 핵심 원인'
    ],
    visualComponent: <ProcessView type="funnel-churn" />
  },
  {
    id: 3,
    type: 'research',
    title: '왜 기존 툴로는\n해결할 수 없을까?',
    subtitle: 'Competitor Analysis',
    content: [
      '종이 장부/엑셀: 데이터 관리는 되지만 고객 소통 기능 부재',
      '일반 캘린더 앱: 일정 등록은 편하지만 노쇼 방지 및 매출 분석 불가',
      'Market Gap: 예약 관리와 고객 관리(CRM)가 통합된 전용 솔루션 필요'
    ],
    visualComponent: <ProcessView type="competitor-analysis" />
  },
  {
    id: 4,
    type: 'research',
    title: '기존 플랫폼 벤치마킹:\nN사와 K사의 장단점',
    subtitle: 'Market Benchmarking',
    content: [
      '네이버 예약: 접근성은 높으나 미용업 특화 옵션(기장, 시술 디테일) 설정이 제한적',
      '카카오 비즈: 알림톡 연동은 강력하지만 1인 샵에게는 진입장벽과 수수료 부담',
      'Insight: 익숙한 캘린더 UI는 차용하되, 업종 특화 기능을 강화해야 함'
    ],
    visualComponent: <ProcessView type="market-benchmarking" />
  },
  {
    id: 5,
    type: 'research',
    title: '익숙함 속에 숨긴 혁신:\nAdoption vs Innovation',
    subtitle: 'Design Strategy',
    content: [
      'Adoption (익숙함): 점주들이 이미 학습한 "주간 캘린더 뷰"와 "컬러 코드" 유지',
      'Innovation (혁신): "빈자리 채우기"와 "예약금 자동 연동" 등 비즈니스 기능 결합',
      '새로운 툴 학습에 대한 저항을 낮추면서도 실질적인 매출 증대 효과 제공'
    ],
    visualComponent: <ProcessView type="design-strategy" />
  },
  {
    id: 6,
    type: 'research',
    title: '페르소나 분석:\n시술하느라 바쁜 김원장님',
    subtitle: 'User Persona',
    content: [
      '30대 중반, 1인 바버샵 운영 3년차',
      '"시술 중에 전화가 오면 받을 수도 없고, 안 받자니 신규 손님을 놓칠까 봐 불안해요."',
      'Pain Point: 퇴근 후 밤늦게까지 카톡으로 예약 일정을 조율하느라 개인 시간이 부족함.',
    ],
    visualComponent: <MobileMockup screenType="calendar" showCancelled={false} />
  },
  {
    id: 7,
    type: 'solution',
    title: '비즈니스 핵심 전략:\n빈틈없는 매출 사이클',
    subtitle: 'Business Critical Funnel',
    content: [
      '단순히 예약을 받는 것을 넘어, 매출로 연결되는 핵심 고리(Loop) 설계',
      '1. 빈자리 채우기로 유휴 시간 최소화 (Acquisition)',
      '2. 노쇼 방지로 확정 매출 보장 (Revenue)',
      '3. CRM으로 재방문 유도 (Retention)'
    ],
    visualComponent: <ProcessView type="business-funnel" />
  },
  {
    id: 8,
    type: 'solution',
    title: '모바일 Solution:\n빈 슬롯 채우기 자동화',
    subtitle: 'Mobile Feature',
    content: [
      '취소 발생 시 즉시 "빈 슬롯 재오픈" 버튼 노출',
      '대기 리스트에 있는 고객에게 실시간 푸시 알림 발송',
      '원클릭 확정 프로세스로 운영 리소스 최소화'
    ],
    visualComponent: <MobileMockup screenType="detail" />
  },
  {
    id: 9,
    type: 'solution',
    title: 'PC Solution:\n한눈에 보는 주간 일정',
    subtitle: 'Web Dashboard',
    content: [
      '넓은 화면을 활용한 주간 캘린더 뷰(Weekly View) 제공',
      '직관적인 드래그 앤 드롭으로 예약 시간 변경',
      '예약 상태(노쇼, 확정, 취소)를 색상으로 구분하여 인지 부하 감소'
    ],
    visualComponent: <WebDashboardMockup screenType="calendar" />
  },
  {
    id: 10,
    type: 'solution',
    title: '예약 상세 처리:\n클릭 한 번으로 끝내는 관리',
    subtitle: 'Contextual Action',
    content: [
      '예약 카드를 클릭하면 팝업(Popover) 형태로 상세 정보 제공',
      '페이지 이동 없이 예약금 결제 확인, 시술 메모, 노쇼 처리를 즉시 수행',
      '화면 전환을 최소화하여 사용자의 업무 몰입도(Flow) 유지'
    ],
    visualComponent: <WebDashboardMockup screenType="calendar-detail" />
  },
  {
    id: 11,
    type: 'solution',
    title: '효율적인 고객 관리(CRM)\n시스템',
    subtitle: 'Web Feature',
    content: [
      '고객별 시술 이력, 노쇼 횟수, 선호 스타일 메모 기능',
      '강력한 검색 및 필터링으로 고객 정보 즉시 조회',
      '우측 드로어(Drawer) UI를 활용하여 리스트와 상세 정보를 동시에 확인'
    ],
    visualComponent: <WebDashboardMockup screenType="crm-detail" />
  },
  {
    id: 12,
    type: 'solution',
    title: '고객 경험(B2C):\n3번의 터치로 끝나는 예약',
    subtitle: 'Customer Flow',
    content: [
      '전화 공포증(Phone Phobia)이 있는 MZ세대를 위한 비대면 예약',
      '디자이너별 가능한 시간 슬롯을 직관적으로 노출',
      '복잡한 회원가입 없이 소셜 로그인으로 즉시 예약 진입'
    ],
    visualComponent: <MobileMockup screenType="customer-booking" />
  },
  {
    id: 13,
    type: 'solution',
    title: '놓칠 뻔한 예약을 잡는\n빈자리 알림',
    subtitle: 'Customer Feature',
    content: [
      '점주가 "재오픈" 버튼을 누르는 순간 고객에게 푸시 발송',
      '단순 정보 전달이 아닌 "지금 예약하기" CTA로 즉시 전환 유도',
      '긴박감을 주는 UI(Urgency Interface)로 예약 전환율 30% 향상'
    ],
    visualComponent: <MobileMockup screenType="customer-alert" />
  },
  {
    id: 14,
    type: 'solution',
    title: '노쇼를 원천 차단하는\n예약금 UX',
    subtitle: 'No-Show Prevention',
    content: [
      '예약 완료와 동시에 예약금 결제 및 확정 안내',
      '고객에게 확실한 약속(Commitment)을 유도',
      '방문 1시간 전, 위치 안내가 포함된 리마인더 자동 발송'
    ],
    visualComponent: <MobileMockup screenType="customer-confirm" />
  },
  {
    id: 15,
    type: 'solution',
    title: '리텐션을 만드는\n리뷰 작성 경험',
    subtitle: 'Review & Retention',
    content: [
      '시술 완료 30분 후 가장 만족도가 높을 때 리뷰 팝업 노출',
      '텍스트 입력 부담을 줄이는 키워드 선택형 리뷰',
      '포인트 적립 등 즉각적인 보상으로 재방문 동기 부여'
    ],
    visualComponent: <MobileMockup screenType="customer-review" />
  },
  {
    id: 16,
    type: 'solution',
    title: '데이터로 증명하는\n매장 성장 지표',
    subtitle: 'Data Visualization',
    content: [
      '매출 추이, 재방문율, 노쇼 방어율 등 핵심 지표 시각화',
      '복잡한 숫자를 직관적인 그래프로 표현하여 의사결정 지원',
      '목표 매출 달성 시 축하 알림으로 동기 부여'
    ],
    visualComponent: <WebDashboardMockup screenType="stats" />
  },
  {
    id: 17,
    type: 'research',
    title: '초기 기획 단계부터\n개발자/PO와 원팀 협업',
    subtitle: 'Collaboration',
    content: [
      '기획 초기부터 DB 구조(TimeSlot)를 함께 논의하여 불가능한 디자인 사전 방지',
      '매주 2회 스크럼 진행으로 "구현 가능한 최상의 UX" 타협점 도출',
      '모바일 제스처 충돌 이슈를 개발팀과 함께 프로토타이핑하며 해결'
    ],
    visualComponent: <ProcessView type="collaboration" />
  },
  {
    id: 18,
    type: 'research',
    title: '복잡한 캘린더,\nAtomic 컴포넌트로 분해',
    subtitle: 'Component Architecture',
    content: [
      '유지보수를 위해 예약 카드를 Header, Body, Footer 단위로 모듈화',
      '상태(확정, 미확정, 취소)에 따라 스타일이 자동 변경되는 Variant 설계',
      '재사용성을 높여 웹과 모바일에서 동일한 로직 공유'
    ],
    visualComponent: <ProcessView type="components" />
  },
  {
    id: 19,
    type: 'research',
    title: '최적의 뷰를 찾기 위한\n3가지 시안 도출',
    subtitle: 'Design Iterations',
    content: [
      'A안 (리스트): 정보 전달력은 좋으나 시간 흐름 파악 불가',
      'B안 (캘린더): 빈 시간(Empty Slot) 파악에 최적화된 UI로 선정',
      'C안 (타임라인): 모바일 화면 공간 부족으로 반려'
    ],
    visualComponent: <ProcessView type="iterations" />
  },
  {
    id: 20,
    type: 'research',
    title: 'UT로 발견한 의외의 장벽:\n"자꾸 드래그가 돼요"',
    subtitle: 'User Testing Findings',
    content: [
      '점주 5명 대상 UT 진행 결과, 단순 터치와 드래그 제스처 혼동 발생',
      '40대 이상 사용자층에서 작은 터치 영역에 대한 불편 호소',
      '오작동 빈도 40% 기록하며 Critical Issue로 분류'
    ],
    visualComponent: <ProcessView type="ut" />
  },
  {
    id: 21,
    type: 'research',
    title: 'UT 피드백 반영:\n제스처 분리 및 영역 확장',
    subtitle: 'Final Polish',
    content: [
      '짧은 터치는 상세 보기, 롱프레스(Long-press)는 드래그로 인터랙션 분리',
      '모바일 터치 영역을 44px에서 56px로 1.3배 확대',
      '개선 후 재테스트(2차 UT)에서 오작동 0건 달성'
    ],
    visualComponent: <ProcessView type="improvement" />
  },
  {
    id: 22,
    type: 'impact',
    title: '디자인이 비즈니스에\n미친 구체적 성과',
    subtitle: 'Impact & Results',
    content: [
      '월 평균 매출 15% 상승 (공실률 감소 효과)',
      '예약 확정 소요 시간 65% 감소 (자동화)',
      '노쇼 방어율 98.2% 달성 (패널티 시스템 도입)',
      'PC 대시보드 체류 시간 2배 증가'
    ],
    visualComponent: <MobileMockup screenType="stats" />
  },
  {
    id: 23,
    type: 'outro',
    title: '사용자와 비즈니스가\n함께 성장하는 디자인',
    subtitle: 'Next Steps',
    content: '단순한 대시보드를 넘어, AI 기반의 예약 자동 배정 시스템으로의 확장을 준비하고 있습니다. 점주님들이 본업인 "시술"에만 집중할 수 있는 환경을 만듭니다.',
  }
];

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slide = SLIDES[currentSlide];

  const nextSlide = () => {
    if (currentSlide < SLIDES.length - 1) setCurrentSlide(prev => prev + 1);
  };

  const prevSlide = () => {
    if (currentSlide > 0) setCurrentSlide(prev => prev - 1);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  // Determine scaling class based on content type
  const getVisualScaleClass = (id: number) => {
    // Process Views (Slides 2-5, 7, 16-20) - Standard scaling
    if ([2, 3, 4, 5, 7, 17, 18, 19, 20, 21].includes(id)) {
      return 'scale-[0.5] sm:scale-[0.7] md:scale-[0.9] origin-center shadow-2xl rounded-3xl';
    }
    // Web Dashboard (Slides 9, 10, 11, 16) - Needs significant downscaling on mobile
    if ([9, 10, 11, 16].includes(id)) {
      return 'scale-[0.38] sm:scale-[0.6] md:scale-[0.9] shadow-2xl rounded-xl';
    }
    // Mixed Layout (Slide 1) - Slightly smaller scaling
    if (id === 1) {
      return 'scale-[0.6] sm:scale-[0.8] md:scale-[0.9] origin-top md:origin-center translate-y-4 md:translate-y-0';
    }
    // Default Mobile Mockup - Standard scaling
    return 'scale-[0.9] md:scale-100 hover:scale-[1.02] origin-top md:origin-center translate-y-4 md:translate-y-0';
  };

  return (
    <div className="min-h-screen w-full bg-[#F2F4F6] flex flex-col items-center justify-center p-4 md:p-8 select-none overflow-y-auto overflow-x-hidden">
      <main className="max-w-[1400px] w-full bg-white rounded-[32px] md:rounded-[40px] shadow-2xl relative flex flex-col md:flex-row border border-slate-100 transition-all duration-500 overflow-hidden h-auto md:h-[800px]">
        
        {/* Left Content Area */}
        <div className={`flex-1 p-8 md:p-16 flex flex-col justify-center transition-all duration-700 z-10 ${slide.visualComponent ? 'md:w-[40%]' : 'w-full items-center text-center'} pb-32 md:pb-16`}>
          <div className="space-y-4 mb-8">
            <span className="px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-sm font-bold tracking-tight inline-block flex w-fit items-center gap-2 mx-auto md:mx-0">
              {slide.id === 9 || slide.id === 10 || slide.id === 11 || slide.id === 16 ? <Monitor size={14} /> : 
               slide.id >= 12 && slide.id <= 15 ? <Smartphone size={14} /> :
               slide.id === 17 ? <MessageSquare size={14} /> :
               slide.id === 18 ? <Layers size={14} /> :
               slide.id === 19 ? <PenTool size={14} /> :
               slide.id === 20 ? <Search size={14} /> :
               slide.id === 21 ? <Zap size={14} /> :
               slide.id === 2 ? <PieChart size={14} /> :
               slide.id === 3 ? <Swords size={14} /> :
               slide.id === 4 ? <SmartphoneNfc size={14} /> :
               slide.id === 5 ? <Scale size={14} /> :
               slide.id === 7 ? <Target size={14} /> :
               slide.id === 6 ? <User size={14} /> : 
               slide.id === 22 ? <TrendingUp size={14} /> : null}
              {slide.subtitle || 'Case Study'}
            </span>
            <h1 className="text-3xl md:text-5xl font-black text-[#191F28] leading-[1.3] whitespace-pre-wrap">
              {slide.title}
            </h1>
          </div>

          <div className="text-lg text-[#4E5968] leading-relaxed max-w-xl">
            {Array.isArray(slide.content) ? (
              <ul className="space-y-4">
                {slide.content.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p>{slide.content}</p>
            )}
          </div>

          {slide.id === 0 && (
            <div className="mt-12 flex flex-col sm:flex-row gap-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-3">
                <Calendar className="text-blue-500" />
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase">Period</p>
                  <p className="font-bold text-slate-700">2023.08 - 11</p>
                </div>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-3">
                <Users className="text-blue-500" />
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase">Role</p>
                  <p className="font-bold text-slate-700">Lead Designer</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Preview Area (Dynamic Visuals) */}
        {slide.visualComponent && (
          <div className="md:w-[60%] bg-[#F9FAFB] flex items-start pt-10 md:pt-0 md:items-center justify-center p-4 relative overflow-hidden min-h-[500px] md:min-h-0">
            <div className="absolute inset-0 bg-slate-50 opacity-50 pointer-events-none" />
            <div className={`transform transition-all duration-700 ease-in-out ${getVisualScaleClass(slide.id)}`}>
              {slide.visualComponent}
            </div>
          </div>
        )}

        {/* Navigation Controls - Absolute on Desktop, Fixed/Gradient on Mobile */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 flex justify-between items-center z-20 pointer-events-none bg-gradient-to-t from-white via-white/90 to-transparent md:bg-none">
          <div className="flex gap-2 pointer-events-auto">
            {SLIDES.map((_, idx) => (
              <div 
                key={idx} 
                onClick={() => setCurrentSlide(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${currentSlide === idx ? 'w-8 bg-blue-600' : 'w-2 bg-slate-200 hover:bg-slate-300'}`}
              />
            ))}
          </div>
          
          <div className="flex gap-4 pointer-events-auto">
            <button 
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className={`p-3 rounded-full transition-all ${currentSlide === 0 ? 'text-slate-300 cursor-not-allowed' : 'text-slate-900 bg-white hover:bg-slate-50 shadow-md border border-slate-200'}`}
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={nextSlide}
              disabled={currentSlide === SLIDES.length - 1}
              className={`p-3 rounded-full transition-all ${currentSlide === SLIDES.length - 1 ? 'text-slate-300 cursor-not-allowed' : 'text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200'}`}
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </main>

      {/* Footer Branding */}
      <footer className="mt-6 flex items-center gap-2 text-slate-400 font-medium text-sm mb-8 md:mb-0">
        <Layout className="w-4 h-4" />
        <span>Today-Hunnam B2B Solution | Design System SEED 2.0</span>
      </footer>
    </div>
  );
};

export default App;
