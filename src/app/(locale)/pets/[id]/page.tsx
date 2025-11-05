import { prisma } from '@/lib/db'; import { notFound } from 'next/navigation';
export default async function PetDetail({ params }:{ params:{ id:string } }){
  const pet=await prisma.pet.findUnique({ where:{ id: params.id } }); if(!pet || pet.deletedAt) return notFound();
  return (<main className="space-y-4"><h1 className="text-xl font-bold">{pet.name}</h1>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={pet.photo ?? '/placeholder.png'} alt={pet.name} className="w-full max-h-[360px] object-cover rounded" />
    <p className="opacity-80">{pet.description ?? '소개글이 없습니다.'}</p>
    <a href={`/apply/step-1?petId=${pet.id}`} className="btn btn-primary inline-block">입양 신청하기</a>
  </main>);
}
