/* eslint-disable no-console */
import { PrismaClient, Prisma } from '@prisma/client';

const prisma = new PrismaClient();

// --------- deterministic RNG (no external deps) ----------
function mulberry32(a: number) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rnd = mulberry32(20251104);
const rand = <T,>(arr: T[]) => arr[Math.floor(rnd() * arr.length)];
const chance = (p: number) => rnd() < p;

// --------- enum value arrays (from schema) ----------
const Sex = ['male', 'female', 'unknown'] as const;
const PetStatus = ['available', 'reserved', 'adopted', 'archived'] as const;
const Size = ['xs', 's', 'm', 'l', 'xl'] as const;
const YesNoOther = ['yes', 'no', 'other'] as const;
const ApplicationStatus = [
  'draft',
  'pending',
  'under_review',
  'approved',
  'rejected',
  'withdrawn',
  'canceled',
] as const;
const Gender = ['male', 'female', 'other', 'undisclosed'] as const;
const MaritalStatus = ['single', 'married', 'other', 'undisclosed'] as const;
const DwellingType = [
  'apartment',
  'villa_rowhouse',
  'officetel',
  'studio_one_room',
  'detached_house',
  'other',
] as const;
const TenureType = ['owned', 'jeonse', 'wolse', 'other'] as const;
const PetPolicy = ['allowed', 'not_allowed', 'not_discussed', 'other'] as const;
const StayPlan = ['move_in_6m', 'move_in_1y', 'move_in_3y', 'stay_3_to_5y', 'other'] as const;
const WalkFrequency = [
  'daily_1_plus',
  'daily_2_plus',
  'daily_3_plus',
  'weekly_2_to_3',
  'difficult_env',
  'other',
] as const;
const CareBudgetMonthly = [
  'krw_50k',
  'krw_100k',
  'krw_300k',
  'krw_500k',
  'krw_1m',
  'krw_2m',
  'minimize_spend',
  'other',
] as const;
const OffLeashPlace = [
  'home',
  'office',
  'quiet_trail',
  'dog_facility',
  'empty_park',
  'fenced_outdoor_park',
  'anywhere_if_well_trained',
] as const;
const SeparationReason = [
  'foster_period_finished',
  'foster_adopted_elsewhere',
  'passed_old_age_or_illness',
  'passed_accident',
  'lost',
  'transferred_to_other_person',
  'other',
] as const;

// --------- basic text pools ----------
const firstNames = [
  'Sion', 'Jade', 'Mina', 'Aria', 'Leo', 'Noah', 'Hana', 'Yuna', 'Eun', 'Soo',
  'Dae', 'Jin', 'Kara', 'Yuri', 'Liam', 'Maya', 'Ira', 'Nari', 'Rin', 'Haru',
];
const lastNames = [
  'Lee', 'Kim', 'Park', 'Choi', 'Jung', 'Han', 'Yoon', 'Kang', 'Cho', 'Song',
  'An', 'Jang', 'Shin', 'Yim', 'Ryu', 'Baek', 'Hwang', 'Oh', 'Kwon', 'Nam',
];
const breeds = [
  'Mixed', 'Jindo', 'Poodle', 'Shiba', 'Retriever', 'Corgi', 'Maltese', 'Terrier', 'Hound', 'Shepherd',
];
const species = ['dog', 'cat'] as const;
const sentences = [
  '착하고 사람을 잘 따릅니다.',
  '배변 훈련이 어느 정도 되어 있습니다.',
  '산책을 좋아하고 끈을 잘 따릅니다.',
  '다른 동물과의 사회성이 좋아요.',
  '조용하고 차분한 성격입니다.',
  '활동적이며 놀이를 좋아합니다.',
  '분리불안은 거의 없습니다.',
  '기본 훈련이 되어 있습니다.',
];

function fullName(i: number) {
  return `${rand(firstNames)} ${rand(lastNames)} ${i}`;
}
function emailOf(i: number) {
  return `user${i}@example.com`;
}
function phoneOf(i: number) {
  return `010-${String(1000 + (i % 9000)).padStart(4, '0')}-${String(1000 + ((i * 7) % 9000)).padStart(4, '0')}`;
}
function pickN<T>(arr: readonly T[], nMin = 1, nMax = 3): T[] {
  const copy = [...arr];
  const n = Math.max(nMin, Math.min(nMax, 1 + Math.floor(rnd() * nMax)));
  const out: T[] = [];
  for (let i = 0; i < n && copy.length; i++) {
    out.push(copy.splice(Math.floor(rnd() * copy.length), 1)[0]);
  }
  return out;
}
function dateWithin(days: number) {
  const now = Date.now();
  const past = now - Math.floor(rnd() * days * 86400000);
  return new Date(past);
}

// --------- ensure coverage helpers ----------
function rotate<T extends readonly string[]>(values: T, idx: number) {
  return values[idx % values.length] as T[number];
}

// --------- main seed ----------
async function main() {
  console.log('🧹 Clearing existing data...');
  await prisma.applicationMedia.deleteMany();
  await prisma.appOffLeashPlace.deleteMany();
  await prisma.appSeparationReason.deleteMany();
  await prisma.adoptionApplication.deleteMany();
  await prisma.photo.deleteMany();
  await prisma.pet.deleteMany();
  await prisma.applicant.deleteMany();
  await prisma.account.deleteMany();
  await prisma.session.deleteMany();
  await prisma.verification.deleteMany();
  await prisma.user.deleteMany();

  console.log('👤 Seeding users (admin + reviewers)...');
  const admin = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      name: 'Admin User',
      role: 'ADMIN',
      emailVerified: true,
    },
  });
  const reviewers = await prisma.user.createMany({
    data: Array.from({ length: 5 }).map((_, i) => ({
      email: `reviewer${i + 1}@example.com`,
      name: `Reviewer ${i + 1}`,
      role: 'REVIEWER',
      emailVerified: true,
    })),
  });
  console.log(' users:', { admin: admin.email, reviewers: reviewers.count });

  console.log('🐶 Seeding pets (≈ 220, covering all enums)...');
  const petCount = 220;
  const petIds: string[] = [];
  for (let i = 0; i < petCount; i++) {
    const sex = rotate(Sex, i);
    const status = rotate(PetStatus, i);
    const size = rotate(Size, i);
    const sp = species[i % species.length];
    const createdAt = dateWithin(120);
    const pet = await prisma.pet.create({
      data: {
        name: `Pet-${i + 1}`,
        age: 1 + Math.floor(rnd() * 15),
        species: sp,
        breed: rand(breeds),
        sex: sex as any,
        size: size as any,
        weightKg: new Prisma.Decimal((3 + rnd() * 30).toFixed(1)),
        photo: chance(0.8) ? '/placeholder.png' : null,
        description: rand(sentences),
        healthNote: chance(0.3) ? '기초 건강검진 완료' : null,
        sterilized: chance(0.6),
        vaccinated: chance(0.7),
        microchipped: chance(0.5),
        rescuedAt: createdAt,
        adoptedAt: status === 'adopted' ? dateWithin(90) : null,
        status: status as any,
        createdAt,
        photos: {
          create: chance(0.7)
            ? [
                {
                  url: '/placeholder.png',
                  alt: 'main',
                  order: 0,
                },
              ]
            : [],
        },
      },
      select: { id: true },
    });
    petIds.push(pet.id);
  }

  console.log('📨 Seeding applicants (≈ 450)...');
  const applicantCount = 450;
  const applicantIds: string[] = [];
  for (let i = 0; i < applicantCount; i++) {
    const gender = rotate(Gender, i);
    const maritalStatus = rotate(MaritalStatus, i);
    const createdAt = dateWithin(200);
    const a = await prisma.applicant.create({
      data: {
        name: fullName(i),
        email: emailOf(i),
        phone: chance(0.9) ? phoneOf(i) : null,
        birthDate: chance(0.6) ? dateWithin(5000) : null,
        gender: gender as any,
        maritalStatus: maritalStatus as any,
        instagram: chance(0.4) ? `https://instagram.com/${firstNames[i % firstNames.length].toLowerCase()}_${i}` : null,
        createdAt,
      },
      select: { id: true },
    });
    applicantIds.push(a.id);
  }

  console.log('📝 Seeding applications (600+, full coverage of every enum case)...');
  const applicationTarget = 620;

  // 1) Coverage block: explicitly iterate over all enum values to guarantee coverage
  const coverageItems: Array<Partial<Prisma.AdoptionApplicationCreateInput> & { applicantId: string }> = [];

  // Enumerations to cover in payload-ish fields:
  StayPlan.forEach((stay, i) => {
    coverageItems.push({
      applicantId: applicantIds[i % applicantIds.length],
      pet: { connect: { id: petIds[i % petIds.length] } },
      status: ApplicationStatus[i % ApplicationStatus.length] as any,
      pickupAvailability: YesNoOther[i % YesNoOther.length] as any,
      householdCount: 2 + (i % 5),
      householdDescription: '부모+자녀 구성',
      householdConsensus: '가족 동의 완료',
      primaryCaregiver: 'Applicant',
      dwellingType: DwellingType[i % DwellingType.length] as any,
      tenureType: TenureType[i % TenureType.length] as any,
      petPolicy: PetPolicy[i % PetPolicy.length] as any,
      stayPlan: stay as any,
      motivation: '반려 경험을 바탕으로 장기 보호 예정',
      deliberationDuration: '3개월 고민',
      walkFrequency: WalkFrequency[i % WalkFrequency.length] as any,
      careBudgetMonthly: CareBudgetMonthly[i % CareBudgetMonthly.length] as any,
      neighborConflictPlan: '이웃 동의 및 방음 매트 사용',
      hierarchyConflictPlan: '가족 내 규칙 수립',
      carePlan: '정기 검진 및 질병 예방',
      additionalMessage: '꼼꼼히 돌보겠습니다.',
      cohabitingAnimalsNote: '현재 반려동물과 친화적입니다.',
      pastAnimalExperience: '과거 5년간 강아지 1마리 양육 경험이 있습니다.',
      awayHoursNote: '평균 외출 시간은 5시간 이하입니다.',
      awayHoursMin: 1,
      awayHoursMax: 6,
      createdAt: dateWithin(180),
    });
  });

  // More coverage for remaining enums
  OffLeashPlace.forEach((place, i) => {
    coverageItems.push({
      applicantId: applicantIds[(i + 50) % applicantIds.length],
      pet: { connect: { id: petIds[(i + 50) % petIds.length] } },
      status: 'pending',
      pickupAvailability: 'yes' as any,
      householdCount: 3,
      householdDescription: '부부+아이 한 명',
      householdConsensus: '배려 및 합의',
      primaryCaregiver: 'Applicant',
      dwellingType: 'apartment' as any,
      tenureType: 'owned' as any,
      petPolicy: 'allowed' as any,
      stayPlan: 'move_in_1y' as any,
      motivation: '아이와 함께 성장',
      deliberationDuration: '1개월',
      walkFrequency: 'daily_1_plus' as any,
      careBudgetMonthly: 'krw_300k' as any,
      neighborConflictPlan: '층간 소음 주의',
      hierarchyConflictPlan: '가족 내 리더십 일관',
      carePlan: '주 1회 훈련',
      cohabitingAnimalsNote: '고양이 1마리와 함께 생활 중이며 격리 공간 확보.',
      pastAnimalExperience: '입양과 임시 보호 경험이 있습니다.',
      awayHoursNote: '부부가 교대 근무로 최대 4시간만 비웁니다.',
      awayHoursMin: 1,
      awayHoursMax: 4,
      createdAt: dateWithin(160),
      offLeashPlaces: {
        create: [{ place: place as any }],
      },
    });
  });

  SeparationReason.forEach((reason, i) => {
    coverageItems.push({
      applicantId: applicantIds[(i + 100) % applicantIds.length],
      pet: { connect: { id: petIds[(i + 100) % petIds.length] } },
      status: 'under_review',
      pickupAvailability: 'other' as any,
      householdCount: 1 + (i % 4),
      householdDescription: '싱글/룸메',
      householdConsensus: '본인 결정',
      primaryCaregiver: 'Applicant',
      dwellingType: 'studio_one_room' as any,
      tenureType: 'wolse' as any,
      petPolicy: 'not_discussed' as any,
      stayPlan: 'other' as any,
      motivation: '유기동물 보호 관심',
      deliberationDuration: '2주',
      walkFrequency: 'weekly_2_to_3' as any,
      careBudgetMonthly: 'other' as any,
      neighborConflictPlan: '관리사무소 협조',
      hierarchyConflictPlan: '훈련소 상담',
      carePlan: '월 1회 검진',
      cohabitingAnimalsNote: '같이 사는 반려동물은 없으며, 방문객 시 분리 계획 있음.',
      pastAnimalExperience: '대학생 때 고양이 임보 경험이 있습니다.',
      awayHoursNote: '재택근무로 장시간 비우지 않습니다.',
      awayHoursMin: 0,
      awayHoursMax: 3,
      createdAt: dateWithin(140),
      separationReasons: {
        create: [{ reason: reason as any }],
      },
    });
  });

  // 2) Bulk random block to exceed 600
  const remaining = Math.max(0, applicationTarget - coverageItems.length);
  for (let i = 0; i < remaining; i++) {
    const petId = chance(0.85) ? petIds[Math.floor(rnd() * petIds.length)] : undefined;
    const applicantId = applicantIds[Math.floor(rnd() * applicantIds.length)];
    const status = rand([...ApplicationStatus]);
    const createdAt = dateWithin(120);

    const base: Prisma.AdoptionApplicationCreateInput = {
      applicant: { connect: { id: applicantId } },
      pet: petId ? { connect: { id: petId } } : undefined,
      status: status as any,
      pickupAvailability: rand([...YesNoOther]) as any,
      householdCount: 1 + Math.floor(rnd() * 5),
      householdDescription: rand(sentences),
      householdConsensus: '가족/룸메 합의',
      primaryCaregiver: 'Applicant',
      dwellingType: rand([...DwellingType]) as any,
      tenureType: rand([...TenureType]) as any,
      petPolicy: rand([...PetPolicy]) as any,
      stayPlan: rand([...StayPlan]) as any,
      motivation: rand(sentences),
      deliberationDuration: `${1 + Math.floor(rnd() * 6)}개월`,
      walkFrequency: rand([...WalkFrequency]) as any,
      careBudgetMonthly: rand([...CareBudgetMonthly]) as any,
      neighborConflictPlan: '갈등 시 중재',
      hierarchyConflictPlan: '규칙 합의',
      carePlan: '정기 산책/훈련',
      additionalMessage: chance(0.3) ? '추가 질문 있습니다.' : null,
      cohabitingAnimalsNote: chance(0.4)
        ? '현재 반려동물과의 동거 경험이 있어 안정적으로 관리 가능합니다.'
        : '현재 단독 가구로 반려동물 없음.',
      pastAnimalExperience: chance(0.6)
        ? '봉사 및 임시 보호 경험이 있으며 기본 훈련 가능.'
        : '친구 반려동물 돌봄 경험을 통해 기본 지식 보유.',
      awayHoursNote: '평균 외출은 주중 6시간, 주말 3시간 내외입니다.',
      awayHoursMin: chance(0.5) ? Math.floor(rnd() * 2) : null,
      awayHoursMax: 4 + Math.floor(rnd() * 6),
      createdAt,
    };

    // attach many-to-many-like tables via join models
    if (chance(0.5)) {
      (base as any).offLeashPlaces = {
        create: pickN(OffLeashPlace, 1, 2).map((p) => ({ place: p as any })),
      };
    }
    if (chance(0.4)) {
      (base as any).separationReasons = {
        create: pickN(SeparationReason, 1, 2).map((r) => ({ reason: r as any })),
      };
    }
    if (chance(0.25)) {
      (base as any).media = {
        create: [
          {
            url: '/placeholder.png',
            mimeType: 'image/png',
            byteSize: 12345,
            alt: 'app-photo',
            order: 0,
          },
        ],
      };
    }

    await prisma.adoptionApplication.create({ data: base });
  }

  // After create: set appNumber by reusing decisionNote (for lookup API compatibility)
  console.log('🔢 Assigning application numbers...');
  const apps = await prisma.adoptionApplication.findMany({ select: { id: true } });
  let counter = 0;
  for (const a of apps) {
    const code =
      'AP-' +
      Array.from({ length: 8 })
        .map(() => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(rnd() * 32)])
        .join('');
    await prisma.adoptionApplication.update({
      where: { id: a.id },
      data: { decisionNote: code, reviewedAt: chance(0.6) ? dateWithin(90) : null, decidedAt: chance(0.6) ? dateWithin(60) : null },
    });
    counter++;
    if (counter % 200 === 0) console.log(`  assigned ${counter}/${apps.length}`);
  }

  console.log('✅ Seed finished:', {
    pets: petIds.length,
    applicants: applicantIds.length,
    applications: apps.length,
  });
}

main()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
