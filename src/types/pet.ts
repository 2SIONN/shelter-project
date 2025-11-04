export type PetStatus = "available" | "pending" | "adopted";

export interface Pet {
  id: string;
  name: string;
  age: number;
  species: "dog" | "cat";
  breed: string;
  description: string;
  image: string;
  status: PetStatus;
}

export interface AdoptionApplication {
  id: string;
  petId: string;
  petName: string;
  applicantName: string;
  applicantPhone: string;
  message: string;
  status: "pending" | "approved" | "rejected";
  createdAt: Date;
}
