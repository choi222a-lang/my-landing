const content = {
  metadata: {
    title: '한끼반찬 | 오늘 저녁을 조금 더 다정하게',
    description:
      '혼자 먹기 좋은 1인분 반찬으로 퇴근 후 저녁을 간편하게 챙겨보세요.',
  },
  brand: {
    name: '한끼반찬',
    mark: '한',
    homeLabel: '한끼반찬 홈으로 이동',
  },
  navigation: {
    label: '주요 메뉴',
    links: [
      { label: '공감', href: '#empathy' },
      { label: '해결 방법', href: '#solution' },
      { label: '이용 방식', href: '#how-it-works' },
      { label: '자주 묻는 질문', href: '#faq' },
    ],
    cta: { label: '오픈 소식 보기', href: '#updates' },
  },
  hero: {
    eyebrow: '혼자 사는 직장인을 위한 집밥',
    title: ['퇴근 후 저녁,', '집밥이면 충분해'],
    description: '퇴근길에 받는 1인분 반찬으로, 저녁 준비를 가볍게.',
    cta: { label: '대기자 등록하기', href: '#waitlist' },
    footnote: '복잡한 준비 없이, 저녁 한 끼부터',
    proof: '혼자 먹기 좋은 한 끼를 준비하고 있어요',
    proofMarks: ['집', '밥', '한'],
    index: '01 / 06',
    visualAlt: '밥과 반찬이 한 상에 차려진 따뜻한 저녁 식사 그림',
    visualNote: '오늘의 저녁',
    visualFooter: '1인분, 딱 알맞게',
  },
  empathy: {
    eyebrow: 'A FAMILIAR EVENING',
    title: '이런 저녁, 익숙하신가요?',
    description: '혼자 먹을 만큼만 준비하기도, 매일 요리하기도 쉽지 않으니까요.',
    cards: [
      {
        title: '장을 보면 재료가 남아 버리게 돼요.',
        description: '혼자 먹기엔 장 본 재료가 늘 많아요.',
      },
      {
        title: '퇴근하고 요리할 시간이 부족해요.',
        description: '집에 오면 이미 하루의 에너지를 다 썼어요.',
      },
      {
        title: '간편하게 먹다 보면 자꾸 라면을 찾게 돼요.',
        description: '간단한 한 끼도 제대로 챙기고 싶어요.',
      },
    ],
    note: '나만 그런 게 아니에요. 혼자 사는 저녁을 함께 고민했어요.',
  },
  solution: {
    eyebrow: 'A BETTER WAY TO EAT',
    title: '한끼반찬이 돕는 방법',
    description: '혼자 사는 일상에 맞춰 반찬을 준비했어요.',
    stampTop: '매일의 저녁을',
    stampMain: '가볍게',
    stampBottom: '한끼반찬',
    cards: [
      {
        title: '1인분 소포장',
        description: '혼자 먹기 좋은 분량으로 준비해요.',
      },
      {
        title: '퇴근 시간 맞춤 배송',
        description: '퇴근길에 맞춰 받아볼 수 있도록 준비해요.',
      },
      {
        title: '주간 메뉴 선택',
        description: '한 주 메뉴를 직접 고를 수 있어요.',
      },
    ],
  },
  steps: {
    eyebrow: 'HOW IT WORKS',
    title: '저녁 준비, 세 단계면 충분해요',
    description: '내가 고른 반찬으로 저녁 준비를 조금 더 간편하게.',
    stepLabel: 'STEP',
    items: [
      {
        title: '주간 메뉴 고르기',
        description: '한 주 메뉴를 확인하고 선택해요.',
      },
      {
        title: '퇴근 시간에 맞춰 받기',
        description: '퇴근길에 맞춰 반찬을 받아요.',
      },
      {
        title: '한 끼 챙기기',
        description: '1인분 반찬으로 저녁을 즐겨요.',
      },
    ],
  },
  faq: {
    eyebrow: 'GOOD TO KNOW',
    title: '자주 묻는 질문',
    description: '한끼반찬에 대해 궁금한 점을 확인해 보세요.',
    items: [
      {
        question: '반찬은 어떤 단위로 포장되나요?',
        answer: '1인분 소포장으로 준비하는 서비스예요.',
      },
      {
        question: '배송은 언제 받을 수 있나요?',
        answer: '퇴근 시간에 맞춘 배송을 준비하고 있어요.',
      },
      {
        question: '메뉴를 직접 고를 수 있나요?',
        answer: '주간 메뉴를 선택할 수 있어요.',
      },
    ],
  },
  waitlist: {
    eyebrow: 'BE FIRST TO KNOW',
    title: '한끼반찬 소식을 먼저 받아보세요',
    description: '이메일을 등록하면 서비스 오픈 소식을 전해드릴게요.',
    emailLabel: '이메일 주소',
    emailPlaceholder: '이메일 주소를 입력하세요',
    submitLabel: '등록하기',
    error: '이메일 주소를 올바르게 입력해 주세요.',
    done: '등록이 완료됐어요. 한끼반찬 오픈 소식을 전해드릴게요.',
    storageError: '등록 정보를 저장할 수 없어요. 브라우저 저장 공간을 확인해 주세요.',
    countLabel: '이 브라우저에서 등록된 대기자: ',
    countUnit: '명',
  },
  final: {
    eyebrow: 'A LITTLE NOTE FOR YOUR EVENING',
    title: '한끼반찬의 오픈 소식을 먼저 받아보세요',
    description: '이메일을 남겨주시면 한끼반찬 오픈 소식을 전해드릴게요.',
    cta: { label: '서비스 이용 방식 보기', href: '#how-it-works' },
  },
  footer: {
    note: '오늘 저녁을 조금 더 다정하게.',
    backToTop: '맨 위로',
  },
}

export default content
