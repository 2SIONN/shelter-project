import { NextResponse } from 'next/server'; import { prisma } from '@/lib/db';
function token(){const c='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';let o='';for(let i=0;i<32;i++)o+=c[Math.floor(Math.random()*c.length)];return o}
export async function POST(req:Request){
  const { email } = await req.json(); if(!email) return NextResponse.json({message:'email required'},{status:400});
  const t=token(); const expiresAt=new Date(Date.now()+15*60*1000);
  await prisma.verification.create({ data:{ id:t, identifier:email, value:t, expiresAt } });
  const base=process.env.APP_URL ?? 'http://localhost:3000'; const link=`${base}/api/auth/callback?token=${encodeURIComponent(t)}&email=${encodeURIComponent(email)}`;
  return NextResponse.json({ link });
}
