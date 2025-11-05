export type Locale = 'ko' | 'en';
export const dictionaries: Record<Locale, Record<string,string>> = {
  ko: { title: '유기동물 입양 신청', pets: '동물목록', apply: '신청하기', lookup: '신청 조회', admin: '관리자', login:'로그인' },
  en: { title: 'Adoption Application', pets: 'Pets', apply: 'Apply', lookup: 'Lookup', admin: 'Admin', login:'Login' }
};
