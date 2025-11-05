import { NextResponse } from 'next/server'; import { prisma } from '@/lib/db';
export async function GET(req:Request){
  const url=new URL(req.url); const email=url.searchParams.get('email'); const token=url.searchParams.get('token');
  if(!email||!token) return NextResponse.json({message:'invalid'},{status:400});
  const ver=await prisma.verification.findUnique({ where:{ id: token } });
  if(!ver || ver.identifier!==email || ver.value!==token || ver.expiresAt<new Date()) return NextResponse.json({message:'invalid or expired'},{status:400});
  await prisma.verification.delete({ where:{ id: token } });
  await prisma.user.upsert({ where:{ email }, create:{ email, role:'REVIEWER' }, update:{} });
  const res=NextResponse.redirect(new URL('/admin', req.url)); res.cookies.set('userEmail', email, { path:'/', httpOnly:false }); res.cookies.set('session', token, { path:'/', httpOnly:true }); return res;
}
