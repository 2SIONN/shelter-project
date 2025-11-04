import { Pet } from "@/types/pet";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { StatusBadge } from "./StatusBadge";

interface PetCardProps {
  pet: Pet;
  onClick: () => void;
}

export const PetCard = ({ pet, onClick }: PetCardProps) => {
  return (
    <Card 
      className="overflow-hidden cursor-pointer transition-all hover:shadow-lg hover:scale-[1.02]"
      onClick={onClick}
    >
      <div className="aspect-square overflow-hidden bg-secondary">
        <img 
          src={pet.image} 
          alt={pet.name}
          className="w-full h-full object-cover"
        />
      </div>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-semibold">{pet.name}</h3>
          <StatusBadge status={pet.status} />
        </div>
        <p className="text-sm text-muted-foreground">
          {pet.breed} · {pet.age}살
        </p>
      </CardContent>
    </Card>
  );
};
