import { prisma } from '@/lib/db'; import { notFound } from 'next/navigation';
export default async function AdminAppDetail({ params }:{ params:{ id:string } }){
  const app=await prisma.adoptionApplication.findUnique({ where:{ id: params.id }, include:{ applicant:true, pet:true } }); if(!app) return notFound();
  async function setStatus(fd:FormData){ 'use server'; const s=String(fd.get('status')); await prisma.adoptionApplication.update({ where:{ id: app.id }, data:{ status:s, decidedAt:new Date() } }); }
  return (<main className="space-y-4"><h1 className="text-xl font-bold">신청 상세</h1>
    <div className="grid md:grid-cols-2 gap-4">
      <section className="card"><h2 className="font-semibold">신청자</h2><div>이름: {app.applicant.name}</div><div>이메일: {app.applicant.email}</div></section>
      <section className="card"><h2 className="font-semibold">대상 동물</h2><div>{app.pet?.name ?? '-'}</div></section>
    </div>
    <form action={setStatus} className="flex gap-2 items-center"><label>상태 변경:</label>
      <select name="status" defaultValue={app.status} className="border rounded p-2">
        <option value="approved">승인</option><option value="rejected">거절</option><option value="under_review">검토중</option><option value="pending">대기</option><option value="withdrawn">철회</option><option value="canceled">취소</option>
      </select><button className="btn btn-primary">저장</button>
    </form>
  </main>);
}
