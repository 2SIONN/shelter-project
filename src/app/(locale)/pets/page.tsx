import { prisma } from '@/lib/db';
export default async function PetsPage(){
  const pets=await prisma.pet.findMany({ where:{ deletedAt:null }, orderBy:{ updatedAt:'desc' }, take:24 });
  return (<main className="space-y-4"><h1 className="text-xl font-bold">보호 동물 목록</h1>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {pets.map(p=>(<a key={p.id} href={`/pets/${p.id}`} className="card block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.photo ?? '/placeholder.png'} alt={p.name} className="w-full h-40 object-cover rounded" />
        <div className="mt-2 font-medium">{p.name}</div>
        <div className="text-sm opacity-70">{p.breed ?? p.species}</div>
      </a>))}
      {pets.length===0 && <div className="opacity-70">등록된 동물이 없습니다.</div>}
    </div></main>);
}
