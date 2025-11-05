'use client'; import { create } from 'zustand';
type FormState={ petId?:string; applicant:{name:string;email:string;phone?:string;instagram?:string}; payload:any; };
const initial:FormState={ applicant:{name:'',email:''}, payload:{ consentPrivacy:false, pickupAvailability:'yes', householdCount:1, householdDescription:'', householdConsensus:'', primaryCaregiver:'', dwellingType:'', tenureType:'', petPolicy:'', stayPlan:'', motivation:'', deliberationDuration:'', walkFrequency:'', careBudgetMonthly:'', neighborConflictPlan:'', hierarchyConflictPlan:'', carePlan:'', additionalMessage:'' } };
export const useApply=create<{data:FormState;set:(p:Partial<FormState>)=>void;reset:()=>void}>((set,get)=>({
  data: initial,
  set:(p)=>set({ data:{ ...get().data, ...p, applicant:{ ...get().data.applicant, ...(p as any).applicant }, payload:{ ...get().data.payload, ...(p as any).payload } } }),
  reset:()=>set({ data: initial })
}));
