import { NextResponse } from 'next/server'; import { prisma } from '@/lib/db';
export async function POST(req:Request){
  const { email, appNumber } = await req.json(); if(!email||!appNumber) return NextResponse.json({message:'이메일과 신청번호 필요'},{status:400});
  const app=await prisma.adoptionApplication.findFirst({ where:{ applicant:{ email }, decisionNote: appNumber }, include:{ applicant:true, pet:true } });
  if(!app) return NextResponse.json({message:'일치하는 신청이 없습니다.'},{status:404});
  return NextResponse.json({ id:app.id, applicantName:app.applicant.name, petName:app.pet?.name, status:app.status, createdAt:app.createdAt });
}
