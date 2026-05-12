window.demoData = {
  students: [
    { id: "s1", name: "김요양", birthDate: "1970-01-01", phone: "010-1111-2222", address: "경기도 용인시", desiredCourse: "요양보호사 자격 취득 과정", cohortName: "2026년 5월 요양보호사 주간반 1기", status: "교육중", memo: "서류 제출 완료", examScore: 92 },
    { id: "s2", name: "이순영", birthDate: "1968-03-15", phone: "010-2222-3333", address: "경기도 수원시", desiredCourse: "요양보호사 자격 취득 과정", cohortName: "2026년 5월 요양보호사 주간반 1기", status: "교육중", memo: "실습 일정 확인 필요", examScore: 87 },
    { id: "s3", name: "박보호", birthDate: "1975-07-20", phone: "010-3333-4444", address: "경기도 성남시", desiredCourse: "요양보호사 자격 취득 과정", cohortName: "2026년 6월 요양보호사 주간반 2기", status: "상담중", memo: "전화 상담 완료", examScore: null },
    { id: "s4", name: "최실습", birthDate: "1972-11-08", phone: "010-4444-5555", address: "경기도 용인시", desiredCourse: "요양보호사 자격 취득 과정", cohortName: "2026년 7월 요양보호사 주간반 3기", status: "등록완료", memo: "개강 전 안내 필요", examScore: null },

    { id: "s2025-1", name: "정수료", birthDate: "1965-04-12", phone: "010-7777-1111", address: "경기도 안산시", desiredCourse: "요양보호사 자격 취득 과정", cohortName: "2025년 5월 요양보호사 주간반 1기", status: "수료", memo: "전 과정 우수 수료", examScore: 96 },
    { id: "s2025-2", name: "문선영", birthDate: "1970-09-23", phone: "010-7777-2222", address: "경기도 화성시", desiredCourse: "요양보호사 자격 취득 과정", cohortName: "2025년 5월 요양보호사 주간반 1기", status: "수료", memo: "필기 95점·실기 우수", examScore: 95 },
    { id: "s2025-3", name: "오정희", birthDate: "1968-12-05", phone: "010-7777-3333", address: "경기도 평택시", desiredCourse: "요양보호사 자격 취득 과정", cohortName: "2025년 5월 요양보호사 주간반 1기", status: "수료", memo: "실습 만점", examScore: 90 },

    { id: "s2025-4", name: "강미숙", birthDate: "1972-02-18", phone: "010-7777-4444", address: "경기도 안성시", desiredCourse: "요양보호사 자격 취득 과정", cohortName: "2025년 8월 요양보호사 주간반 2기", status: "수료", memo: "수료 후 시설 취업", examScore: 88 },
    { id: "s2025-5", name: "홍은정", birthDate: "1969-06-30", phone: "010-7777-5555", address: "경기도 오산시", desiredCourse: "요양보호사 자격 취득 과정", cohortName: "2025년 8월 요양보호사 주간반 2기", status: "수료", memo: "재가 실습 완료", examScore: 92 },
    { id: "s2025-6", name: "서영자", birthDate: "1974-10-08", phone: "010-7777-6666", address: "경기도 의왕시", desiredCourse: "요양보호사 자격 취득 과정", cohortName: "2025년 8월 요양보호사 주간반 2기", status: "수료", memo: "성실 출석", examScore: 86 },

    { id: "s2025-7", name: "임혜순", birthDate: "1971-08-14", phone: "010-7777-7777", address: "경기도 군포시", desiredCourse: "요양보호사 자격 취득 과정", cohortName: "2025년 11월 요양보호사 주간반 3기", status: "수료", memo: "우수 수료", examScore: 94 },
    { id: "s2025-8", name: "노혜경", birthDate: "1966-03-22", phone: "010-7777-8888", address: "경기도 시흥시", desiredCourse: "요양보호사 자격 취득 과정", cohortName: "2025년 11월 요양보호사 주간반 3기", status: "수료", memo: "우수 수료", examScore: 91 }
  ],

  cohorts: [
    { id: "c2025-1", name: "2025년 5월 요양보호사 주간반 1기", courseName: "요양보호사 자격 취득 과정", startDate: "2025-05-01", endDate: "2025-07-31", instructorName: "한길동", status: "종료", studentCount: 3 },
    { id: "c2025-2", name: "2025년 8월 요양보호사 주간반 2기", courseName: "요양보호사 자격 취득 과정", startDate: "2025-08-01", endDate: "2025-10-31", instructorName: "김교육", status: "종료", studentCount: 3 },
    { id: "c2025-3", name: "2025년 11월 요양보호사 주간반 3기", courseName: "요양보호사 자격 취득 과정", startDate: "2025-11-01", endDate: "2026-01-31", instructorName: "이강사", status: "종료", studentCount: 2 },
    { id: "c1", name: "2026년 5월 요양보호사 주간반 1기", courseName: "요양보호사 자격 취득 과정", startDate: "2026-05-01", endDate: "2026-07-31", instructorName: "한길동", status: "진행중", studentCount: 2 },
    { id: "c2", name: "2026년 6월 요양보호사 주간반 2기", courseName: "요양보호사 자격 취득 과정", startDate: "2026-06-01", endDate: "2026-08-31", instructorName: "김교육", status: "모집중", studentCount: 1 },
    { id: "c3", name: "2026년 7월 요양보호사 주간반 3기", courseName: "요양보호사 자격 취득 과정", startDate: "2026-07-01", endDate: "2026-09-30", instructorName: "이강사", status: "예정", studentCount: 1 }
  ],

  practiceSchedules: [
    { id: "p1", studentName: "김요양", cohortName: "2026년 5월 요양보호사 주간반 1기", placeName: "새빛요양원", placeAddress: "경기도 용인시 처인구", startDate: "2026-06-01", endDate: "2026-06-05", time: "09:00~18:00", managerName: "이담당", managerPhone: "010-5555-1111", memo: "시설 실습" },
    { id: "p2", studentName: "이순영", cohortName: "2026년 5월 요양보호사 주간반 1기", placeName: "행복재가센터", placeAddress: "경기도 수원시 팔달구", startDate: "2026-06-08", endDate: "2026-06-12", time: "09:00~18:00", managerName: "박담당", managerPhone: "010-5555-2222", memo: "재가 실습" },
    { id: "p3", studentName: "최실습", cohortName: "2026년 7월 요양보호사 주간반 3기", placeName: "든든요양시설", placeAddress: "경기도 용인시 기흥구", startDate: "2026-08-03", endDate: "2026-08-07", time: "09:00~18:00", managerName: "정담당", managerPhone: "010-5555-3333", memo: "시설 실습 예정" },

    { id: "p2025-1", studentName: "정수료", cohortName: "2025년 5월 요양보호사 주간반 1기", placeName: "늘푸른요양원", placeAddress: "경기도 안산시 단원구", startDate: "2025-06-02", endDate: "2025-06-06", time: "09:00~18:00", managerName: "김담당", managerPhone: "010-8888-1111", memo: "수료" },
    { id: "p2025-2", studentName: "문선영", cohortName: "2025년 5월 요양보호사 주간반 1기", placeName: "행복재가센터", placeAddress: "경기도 화성시 동탄", startDate: "2025-06-09", endDate: "2025-06-13", time: "09:00~18:00", managerName: "박담당", managerPhone: "010-8888-2222", memo: "수료" },
    { id: "p2025-3", studentName: "오정희", cohortName: "2025년 5월 요양보호사 주간반 1기", placeName: "보람요양원", placeAddress: "경기도 평택시 송탄동", startDate: "2025-06-16", endDate: "2025-06-20", time: "09:00~18:00", managerName: "이담당", managerPhone: "010-8888-3333", memo: "수료" },

    { id: "p2025-4", studentName: "강미숙", cohortName: "2025년 8월 요양보호사 주간반 2기", placeName: "늘푸른요양원", placeAddress: "경기도 안산시 단원구", startDate: "2025-09-01", endDate: "2025-09-05", time: "09:00~18:00", managerName: "김담당", managerPhone: "010-8888-1111", memo: "수료" },
    { id: "p2025-5", studentName: "홍은정", cohortName: "2025년 8월 요양보호사 주간반 2기", placeName: "행복재가센터", placeAddress: "경기도 화성시 동탄", startDate: "2025-09-08", endDate: "2025-09-12", time: "09:00~18:00", managerName: "박담당", managerPhone: "010-8888-2222", memo: "수료" },
    { id: "p2025-6", studentName: "서영자", cohortName: "2025년 8월 요양보호사 주간반 2기", placeName: "든든요양시설", placeAddress: "경기도 의왕시 내손동", startDate: "2025-09-15", endDate: "2025-09-19", time: "09:00~18:00", managerName: "정담당", managerPhone: "010-8888-4444", memo: "수료" },

    { id: "p2025-7", studentName: "임혜순", cohortName: "2025년 11월 요양보호사 주간반 3기", placeName: "평안재가센터", placeAddress: "경기도 군포시 산본동", startDate: "2025-12-01", endDate: "2025-12-05", time: "09:00~18:00", managerName: "최담당", managerPhone: "010-8888-5555", memo: "수료" },
    { id: "p2025-8", studentName: "노혜경", cohortName: "2025년 11월 요양보호사 주간반 3기", placeName: "보람요양원", placeAddress: "경기도 평택시 송탄동", startDate: "2025-12-08", endDate: "2025-12-12", time: "09:00~18:00", managerName: "이담당", managerPhone: "010-8888-3333", memo: "수료" }
  ],

  subjects: [
    { id: "sub1", name: "요양보호개론" },
    { id: "sub2", name: "요양보호 관련 기초지식" },
    { id: "sub3", name: "기본요양보호각론" },
    { id: "sub4", name: "특수요양보호각론" },
    { id: "sub5", name: "현장실습" }
  ],

  exams: [
    {
      id: "e1",
      title: "요양보호개론 1단원 평가",
      subject: "요양보호개론",
      cohortName: "2026년 5월 요양보호사 주간반 1기",
      questionCount: 5,
      status: "활성화",
      score: 92
    },
    {
      id: "e2",
      title: "기본요양보호각론 중간평가",
      subject: "기본요양보호각론",
      cohortName: "2026년 5월 요양보호사 주간반 1기",
      questionCount: 10,
      status: "비활성화",
      score: 88
    },
    {
      id: "e3",
      title: "현장실습 사전평가",
      subject: "현장실습",
      cohortName: "2026년 7월 요양보호사 주간반 3기",
      questionCount: 5,
      status: "활성화",
      score: 95
    }
  ],

  sampleQuestions: [
    {
      id: "q1",
      question: "요양보호사의 기본 역할로 가장 적절한 것은?",
      options: [
        "의료 진단을 직접 수행한다",
        "대상자의 일상생활을 지원한다",
        "약물을 임의로 처방한다",
        "수술 보조를 담당한다",
        "의료기관을 직접 운영한다"
      ],
      answer: 2
    },
    {
      id: "q2",
      question: "대상자와 의사소통할 때 가장 중요한 태도는?",
      options: [
        "빠르게 지시한다",
        "상대의 말을 경청한다",
        "무조건 순응한다",
        "대답을 대신한다",
        "개인 의견을 강요한다"
      ],
      answer: 2
    },
    {
      id: "q3",
      question: "개인정보 보호를 위해 적절한 행동은?",
      options: [
        "교육생 정보를 단체 채팅방에 공유한다",
        "필요한 사람에게만 정보를 제공한다",
        "서류를 책상 위에 방치한다",
        "비밀번호를 함께 사용한다",
        "개인정보를 임의로 저장한다"
      ],
      answer: 2
    }
  ],

  documentTemplates: [
    {
      id: "d1",
      title: "교육생 등록 확인서",
      content:
`<h2>교육생 등록 확인서</h2>
<p>성명: {{student.name}}</p>
<p>생년월일: {{student.birthDate}}</p>
<p>연락처: {{student.phone}}</p>
<p>과정명: {{cohort.courseName}}</p>
<p>기수명: {{cohort.name}}</p>
<p>교육기간: {{cohort.startDate}} ~ {{cohort.endDate}}</p>`
    },
    {
      id: "d2",
      title: "실습 일정표",
      content:
`<h2>실습 일정표</h2>
<p>성명: {{student.name}}</p>
<p>기수명: {{cohort.name}}</p>
<p>실습처: {{practice.placeName}}</p>
<p>실습기간: {{practice.startDate}} ~ {{practice.endDate}}</p>
<p>실습시간: {{practice.time}}</p>`
    },
    {
      id: "d3",
      title: "평가 결과 확인서",
      content:
`<h2>평가 결과 확인서</h2>
<p>성명: {{student.name}}</p>
<p>시험명: {{exam.title}}</p>
<p>과목명: {{exam.subject}}</p>
<p>평가점수: {{exam.score}}점</p>`
    },
    {
      id: "d4",
      title: "교육 이수 확인서",
      content:
`<h2>교육 이수 확인서</h2>
<p>성명: {{student.name}}</p>
<p>과정명: {{cohort.courseName}}</p>
<p>교육기간: {{cohort.startDate}} ~ {{cohort.endDate}}</p>
<p>실습처: {{practice.placeName}}</p>
<p>평가점수: {{exam.score}}점</p>`
    }
  ],

  variables: [
    { key: "student.name", desc: "교육생 이름" },
    { key: "student.birthDate", desc: "생년월일" },
    { key: "student.phone", desc: "휴대폰 번호" },
    { key: "student.address", desc: "주소" },
    { key: "cohort.name", desc: "기수명" },
    { key: "cohort.courseName", desc: "과정명" },
    { key: "cohort.startDate", desc: "교육 시작일" },
    { key: "cohort.endDate", desc: "교육 종료일" },
    { key: "practice.placeName", desc: "실습처명" },
    { key: "practice.startDate", desc: "실습 시작일" },
    { key: "practice.endDate", desc: "실습 종료일" },
    { key: "practice.time", desc: "실습 시간" },
    { key: "exam.title", desc: "시험명" },
    { key: "exam.subject", desc: "과목명" },
    { key: "exam.score", desc: "점수" }
  ]
};

window.statusBadge = function(status) {
  const map = {
    "교육중": "badge-blue",
    "등록완료": "badge-green",
    "상담중": "badge-yellow",
    "보류": "badge-red",
    "수료": "badge-indigo",
    "진행중": "badge-blue",
    "모집중": "badge-green",
    "예정": "badge-purple",
    "종료": "badge-gray",
    "활성화": "badge-blue",
    "비활성화": "badge-gray"
  };
  return `<span class="badge ${map[status] || 'badge-gray'}">${status}</span>`;
};

window.cohortLabel = function(c) {
  const m = c.name.match(/(\d+)기/);
  return m ? `${m[1]}기` : c.name;
};
window.cohortYear = function(c) {
  return parseInt(c.startDate.split('-')[0]);
};
