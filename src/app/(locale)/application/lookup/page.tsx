'use client'; import { useSearchParams } from 'next/navigation'; import { useState } from 'react'; import { api } from '@/lib/api';
export default function LookupPage(){
  const sp=useSearchParams(); const [email,setEmail]=useState(sp.get('email') ?? ''); const [appNumber,setAppNumber]=useState(sp.get('appNumber') ?? ''); const [result,setResult]=useState<any>(null); const [error,setError]=useState<string|null>(null);
  async function onLookup(e:React.FormEvent){ e.preventDefault(); setError(null); try{ const r=await api.post('/applications/lookup',{email,appNumber}); setResult(r.data) }catch(e:any){ setError(e?.response?.data?.message ?? '조회 실패') } }
  return (<main className="space-y-4"><h1 className="text-xl font-bold">신청 상태 조회</h1>
    <form onSubmit={onLookup} className="flex gap-2"><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="이메일" className="border rounded p-2 flex-1" />
      <input value={appNumber} onChange={e=>setAppNumber(e.target.value)} placeholder="신청번호" className="border rounded p-2 flex-1" />
      <button className="btn btn-primary">조회</button></form>
    {error && <p className="text-red-600">{error}</p>}
    {result && <div className="card"><div>신청자: {result.applicantName}</div><div>대상 동물: {result.petName ?? '-'}</div><div>상태: <b>{result.status}</b></div><div>접수일: {new Date(result.createdAt).toLocaleString()}</div></div>}
  </main>);
}
