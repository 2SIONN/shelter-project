'use client';
import { useSearchParams, useRouter } from 'next/navigation'; import { useEffect } from 'react';
import { useApply } from '@/stores/apply'; import { Input } from '@/components/ui/input'; import { Label } from '@/components/ui/label'; import { Button } from '@/components/ui/button';
export default function Step1(){
  const sp=useSearchParams(); const router=useRouter(); const { data, set } = useApply();
  useEffect(()=>{ const petId=sp.get('petId') ?? undefined; if(petId) set({ petId }); },[sp,set]);
  return (<main className="space-y-6"><h1 className="text-xl font-bold">1단계: 신청자 정보</h1>
    <div className="grid gap-3">
      <div><Label htmlFor="name">이름</Label><Input id="name" value={data.applicant.name} onChange={e=>set({ applicant:{ name:e.target.value } as any })} /></div>
      <div><Label htmlFor="email">이메일</Label><Input id="email" type="email" value={data.applicant.email} onChange={e=>set({ applicant:{ email:e.target.value } as any })} /></div>
      <div><Label htmlFor="phone">휴대폰</Label><Input id="phone" value={data.applicant.phone ?? ''} onChange={e=>set({ applicant:{ phone:e.target.value } as any })} /></div>
    </div>
    <div className="flex gap-2"><Button onClick={()=>router.push('/apply/step-2')} className="btn-primary">다음</Button></div>
  </main>);
}
