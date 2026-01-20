export interface Product {
    id: string;
    name: string;
    type: '예금' | '적금';
    rate: number;
    description: string;
    minAmount: number;
    period: string;
}

export const products: Product[] = [
    {
        id: 'prod_001',
        name: '보라매 든든 예금',
        type: '예금',
        rate: 3.5,
        description: '목돈을 안전하게 굴리고 싶다면? 기본에 충실한 정기예금.',
        minAmount: 1000000,
        period: '12개월'
    },
    {
        id: 'prod_002',
        name: '데일리 플러스 적금',
        type: '적금',
        rate: 2.8,
        description: '매일매일 쌓이는 잔돈의 기적. 소액으로 시작하는 자유적금.',
        minAmount: 1000,
        period: '6개월'
    },
    {
        id: 'prod_003',
        name: '직장인 퍼스트 예금',
        type: '예금',
        rate: 4.2,
        description: '급여이체 실적만 있으면 우대금리 팍팍! 직장인 필수 예금.',
        minAmount: 100000,
        period: '12개월'
    },
    {
        id: 'prod_004',
        name: '내 집 마련 주택청약',
        type: '적금',
        rate: 2.1,
        description: '청약 기능은 기본, 금리 혜택까지 챙기는 만능 통장.',
        minAmount: 20000,
        period: '24개월'
    },
    {
        id: 'prod_005',
        name: '보라매 퍼플 VIP 적금',
        type: '적금',
        rate: 5.0,
        description: 'VIP 고객님만을 위한 특별한 혜택. 높은 금리로 보답합니다.',
        minAmount: 100000,
        period: '12개월'
    },
    {
        id: 'prod_006',
        name: '여행가자 적금',
        type: '적금',
        rate: 3.0,
        description: '여행 자금 모으기 딱 좋은 적금. 목표 달성 시 여행 상품권 추첨!',
        minAmount: 10000,
        period: '6개월~12개월'
    }
];
