export type Plant = { 
  id: number; 
  name: string; 
  scientific?: string; 
  difficulty: "Easy" | "Medium" | "Hard"; 
  light: "Low" | "Medium" | "Bright"; 
  water: "Low" | "Moderate" | "Frequent"; 
  rarity?: "Common" | "Uncommon" | "Rare"; 
  description: string; 
}; 

export type User ={
  id:number;
  name:string;
  email?:string;
  phone?:string;
  company?:{name?:string;[k:string]:any}|null;
  address?:{street?:string; suite?:string; city?:string; zipcode?:string;[k:string]:any}|null;
}