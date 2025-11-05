'use client';
import { useState } from 'react'; import { api } from '@/lib/api'; import { Input } from '@/components/ui/input'; import { Label } from '@/components/ui/label'; import { Button } from '@/components/ui/button';
export default function LoginPage(){
  const [email,setEmail]=useState(''); const [link,setLink]=useState<string|null>(null); const [err,setErr]=useState<string|null>(null); const [loading,setLoading]=useState(false);
  async function send(e:React.FormEvent){ e.preventDefault(); setErr(null); setLink(null); try{ setLoading(true); const r=await api.post('/auth/magic-link',{email}); setLink(r.data.link) }catch(e:any){ setErr(e?.response?.data?.message ?? e?.message ?? '전송 실패') } finally{ setLoading(false) } }
  return (<main className="space-y-4 max-w-md"><h1 className="text-xl font-bold">관리자 로그인</h1>
    <form onSubmit={send} className="grid gap-3"><div><Label htmlFor="email">이메일</Label><Input id="email" type="email" value={email} onChange={e=>setEmail(e.target.value)} required /></div><Button className="btn-primary" disabled={loading}>{loading?'보내는 중...':'로그인 링크 보내기'}</Button></form>
    {link && <div className="card"><div className="font-medium">개발용 링크</div><a className="underline break-all" href={link}>{link}</a></div>}{err && <div className="text-red-600">{err}</div>}
  </main>)
}
