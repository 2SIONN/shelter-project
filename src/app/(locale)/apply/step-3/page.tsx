'use client';
import { useRouter } from 'next/navigation'; import { useState } from 'react'; import { useApply } from '@/stores/apply'; import { api } from '@/lib/api';
import { Button } from '@/components/ui/button'; import { Textarea } from '@/components/ui/textarea';
export default function Step3(){
  const router=useRouter(); const { data, set, reset } = useApply(); const [error,setError]=useState<string|null>(null); const [loading,setLoading]=useState(false);
  async function submit(){ setError(null); try{ setLoading(True) } catch(e){ } }
  async function onSubmit(){
    setError(null);
    try{
      setLoading(true);
      const res=await api.post('/applications',{...data});
      reset();
      router.push(`/application/lookup?appNumber=${res.data.appNumber}&email=${encodeURIComponent(data.applicant.email)}`);
    }catch(e:any){ setError(e?.response?.data?.message ?? e?.message ?? '제출 중 오류'); } finally{ setLoading(false); }
  }
  return (<main className="space-y-6"><h1 className="text-xl font-bold">3단계: 동기/계획</h1>
    <div className="grid gap-3">
      <div><div className="text-sm font-medium">입양 동기</div><Textarea value={data.payload.motivation} onChange={e=>set({ payload:{ motivation:e.target.value } as any })} /></div>
      <div><div className="text-sm font-medium">고민 기간</div><Textarea value={data.payload.deliberationDuration} onChange={e=>set({ payload:{ deliberationDuration:e.target.value } as any })} /></div>
    </div>
    <div className="flex gap-2 items-center"><Button onClick={()=>router.back()}>뒤로</Button><Button onClick={onSubmit} className="btn-primary" disabled={loading}>{loading?'제출 중...':'제출하기'}</Button>{error && <span className="text-red-600">{error}</span>}</div>
  </main>);
}
