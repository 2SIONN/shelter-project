import { NextResponse } from 'next/server'; import { prisma } from '@/lib/db'; import { createApplicationSchema } from '@/validations/application';
function gen(){const c='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let o='AP-';for(let i=0;i<8;i++)o+=c[Math.floor(Math.random()*c.length)];return o}
export async function POST(req:Request){
  const body=await req.json(); const parsed=createApplicationSchema.safeParse(body);
  if(!parsed.success) return NextResponse.json({message:'유효성 오류',issues:parsed.error.issues},{status:400});
  const { petId, applicant, payload } = parsed.data; const appNumber=gen();
  const applicantRow=await prisma.applicant.upsert({ where:{ email: applicant.email }, create:{ name: applicant.name, email: applicant.email, phone: applicant.phone }, update:{ name: applicant.name, phone: applicant.phone } });
  const created=await prisma.adoptionApplication.create({ data:{
    applicantId: applicantRow.id, petId, status:'pending',
    motivation: payload.motivation, deliberationDuration: payload.deliberationDuration,
    pickupAvailability: payload.pickupAvailability as any, householdCount: payload.householdCount, householdDescription: payload.householdDescription, householdConsensus: payload.householdConsensus, primaryCaregiver: payload.primaryCaregiver,
    dwellingType: payload.dwellingType as any, tenureType: payload.tenureType as any, petPolicy: payload.petPolicy as any, stayPlan: payload.stayPlan as any,
    walkFrequency: payload.walkFrequency as any, careBudgetMonthly: payload.careBudgetMonthly as any,
    neighborConflictPlan: payload.neighborConflictPlan, hierarchyConflictPlan: payload.hierarchyConflictPlan, carePlan: payload.carePlan, additionalMessage: payload.additionalMessage, decisionNote: appNumber
  }});
  return NextResponse.json({ id: created.id, appNumber });
}
