'use client';
import { useRouter } from 'next/navigation'; import { useApply } from '@/stores/apply';
import { Input } from '@/components/ui/input'; import { Textarea } from '@/components/ui/textarea'; import { Label } from '@/components/ui/label'; import { Button } from '@/components/ui/button';
export default function Step2(){
  const router=useRouter(); const { data, set } = useApply();
  return (<main className="space-y-6"><h1 className="text-xl font-bold">2단계: 가구/주거 정보</h1>
    <div className="grid gap-3">
      <div><Label>가구 인원수</Label><Input type="number" min={1} value={data.payload.householdCount} onChange={e=>set({ payload:{ householdCount:Number(e.target.value) } as any })} /></div>
      <div><Label>가구 구성 설명</Label><Textarea value={data.payload.householdDescription} onChange={e=>set({ payload:{ householdDescription:e.target.value } as any })} /></div>
      <div><Label>가족 합의 설명</Label><Textarea value={data.payload.householdConsensus} onChange={e=>set({ payload:{ householdConsensus:e.target.value } as any })} /></div>
      <div><Label>주 양육자</Label><Input value={data.payload.primaryCaregiver} onChange={e=>set({ payload:{ primaryCaregiver:e.target.value } as any })} /></div>
    </div>
    <div className="flex gap-2"><Button onClick={()=>router.back()}>뒤로</Button><Button onClick={()=>router.push('/apply/step-3')} className="btn-primary">다음</Button></div>
  </main>);
}
