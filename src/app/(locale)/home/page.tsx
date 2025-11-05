'use client'
import { useState } from 'react'
import { Pet } from '@/types/pet'
import { mockPets } from '@/data/mockPets'
import { PetCard } from '@/components/PetCard'
import { PetDetailModal } from '@/components/PetDetailModal'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

export default function Page() {
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null)
  const [statusFilter, setStatusFilter] = useState<'all' | 'available' | 'adopted'>('all')

  const filteredPets = mockPets.filter((pet) => {
    if (statusFilter === 'all') return true
    if (statusFilter === 'available') return pet.status === 'available' || pet.status === 'pending'
    return pet.status === 'adopted'
  })

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-linear-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl font-bold leading-tight">
                따뜻한 가족을
                <br />
                기다리고 있어요
              </h1>
              <p className="text-xl text-muted-foreground">
                픽셀 유기동물 보호소에서 새로운 가족을 만나보세요
              </p>
              <div className="flex gap-4">
                <Button
                  size="lg"
                  onClick={() =>
                    document.getElementById('pets')?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  입양 가능한 동물 보기
                </Button>
                <Button size="lg" variant="outline">
                  관리자 페이지
                </Button>
              </div>
            </div>
            <div className="relative h-full rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src={'/assets/pets/hero-dog.png'}
                alt="Hero"
                className="size-full object-cover"
                fill
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pets Section */}
      <section id="pets" className="container mx-auto px-4 py-16">
        <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-3xl font-bold mb-2">입양 가능한 동물들</h2>
            <p className="text-muted-foreground">
              {filteredPets.length}마리가 새로운 가족을 기다리고 있어요
            </p>
          </div>

          <div className="flex gap-2">
            <Button
              variant={statusFilter === 'all' ? 'default' : 'outline'}
              onClick={() => setStatusFilter('all')}
            >
              전체
            </Button>
            <Button
              variant={statusFilter === 'available' ? 'default' : 'outline'}
              onClick={() => setStatusFilter('available')}
            >
              입양대기
            </Button>
            <Button
              variant={statusFilter === 'adopted' ? 'default' : 'outline'}
              onClick={() => setStatusFilter('adopted')}
            >
              입양완료
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPets.map((pet) => (
            <PetCard key={pet.id} pet={pet} onClick={() => setSelectedPet(pet)} />
          ))}
        </div>

        {filteredPets.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">해당하는 동물이 없습니다</p>
          </div>
        )}
      </section>

      <PetDetailModal
        pet={selectedPet}
        open={selectedPet !== null}
        onOpenChange={(open) => !open && setSelectedPet(null)}
      />
    </div>
  )
}
