import { Pet } from "@/types/pet";
import petCat1 from "@/assets/pet-cat-1.png";
import petCat2 from "@/assets/pet-cat-2.png";
import petCat3 from "@/assets/pet-cat-3.png";
import petDog1 from "@/assets/pet-dog-1.png";
import petDog2 from "@/assets/pet-dog-2.png";
import petDog3 from "@/assets/pet-dog-3.png";

export const mockPets: Pet[] = [
  {
    id: "1",
    name: "해피",
    age: 2,
    species: "dog",
    breed: "골든 리트리버",
    description: "활발하고 사람을 좋아하는 친구입니다. 산책을 정말 좋아해요!",
    image: petDog1,
    status: "available",
  },
  {
    id: "2",
    name: "나비",
    age: 1,
    species: "cat",
    breed: "코리안 숏헤어",
    description: "호기심 많고 장난기 가득한 고양이입니다.",
    image: petCat1,
    status: "available",
  },
  {
    id: "3",
    name: "구름",
    age: 3,
    species: "dog",
    breed: "말티즈",
    description: "조용하고 차분한 성격의 강아지입니다.",
    image: petDog2,
    status: "pending",
  },
  {
    id: "4",
    name: "별이",
    age: 2,
    species: "cat",
    breed: "러시안 블루",
    description: "수줍음이 많지만 친해지면 정말 다정해요.",
    image: petCat2,
    status: "available",
  },
  {
    id: "5",
    name: "초코",
    age: 4,
    species: "dog",
    breed: "닥스훈트",
    description: "에너지 넘치고 장난감을 좋아하는 친구입니다.",
    image: petDog3,
    status: "adopted",
  },
  {
    id: "6",
    name: "까망이",
    age: 2,
    species: "cat",
    breed: "블랙캣",
    description: "신비로운 매력의 검은 고양이입니다.",
    image: petCat3,
    status: "available",
  },
];
