import { Pet } from "@/types/pet";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "./StatusBadge";
import { useNavigate } from "react-router-dom";

interface PetDetailModalProps {
  pet: Pet | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const PetDetailModal = ({ pet, open, onOpenChange }: PetDetailModalProps) => {
  const navigate = useNavigate();
  
  if (!pet) return null;

  const handleAdopt = () => {
    navigate(`/adopt?petId=${pet.id}`);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl">{pet.name}</DialogTitle>
            <StatusBadge status={pet.status} />
          </div>
          <DialogDescription>
            {pet.breed} · {pet.age}살 · {pet.species === "dog" ? "강아지" : "고양이"}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="aspect-video w-full overflow-hidden rounded-lg bg-secondary">
            <img 
              src={pet.image} 
              alt={pet.name}
              className="w-full h-full object-cover"
            />
          </div>
          
          <div>
            <h4 className="font-semibold mb-2">소개</h4>
            <p className="text-muted-foreground">{pet.description}</p>
          </div>
          
          {pet.status === "available" && (
            <Button 
              onClick={handleAdopt}
              className="w-full"
              size="lg"
            >
              입양 신청하기
            </Button>
          )}
          
          {pet.status === "pending" && (
            <p className="text-center text-muted-foreground">
              현재 입양 검토 중입니다
            </p>
          )}
          
          {pet.status === "adopted" && (
            <p className="text-center text-muted-foreground">
              이미 입양이 완료되었습니다
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
