import { prisma } from '@/lib/db'; import Link from 'next/link';
export default async function AdminApplications(){
  const apps=await prisma.adoptionApplication.findMany({ orderBy:{ createdAt:'desc' }, take:50, include:{ applicant:true, pet:true } });
  return (<main className="space-y-4"><h1 className="text-xl font-bold">입양 신청 목록</h1>
    <table className="w-full text-sm border"><thead><tr className="bg-gray-50">
      <th className="p-2 border">신청일</th><th className="p-2 border">신청자</th><th className="p-2 border">동물</th><th className="p-2 border">상태</th><th className="p-2 border"></th>
    </tr></thead><tbody>
      {apps.map(a=>(<tr key={a.id}><td className="p-2 border">{a.createdAt.toISOString().slice(0,16).replace('T',' ')}</td><td className="p-2 border">{a.applicant.name} ({a.applicant.email})</td><td className="p-2 border">{a.pet?.name ?? '-'}</td><td className="p-2 border">{a.status}</td><td className="p-2 border"><Link href={`/admin/applications/${a.id}`}>열기</Link></td></tr>))}
    </tbody></table></main>);
}
