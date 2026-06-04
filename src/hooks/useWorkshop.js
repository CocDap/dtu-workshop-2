import {
    useReadContract,
    useWriteContract,
    useWaitForTransactionReceipt
  } from "wagmi";
  
  import {
    CONTRACT_ADDRESS,
    workshopAbi
  } from "../abi/workshopAbi";
  
  export function useWorkshopCount() {
  
    return useReadContract({
      abi: workshopAbi,
      address: CONTRACT_ADDRESS,
      functionName: "workshopCount"
    });
  }
  
  export function useCreateWorkshop() {
  
    return useWriteContract();
  }
  
  export function useCheckIn() {
  
    return useWriteContract();
  }
  
  export function useWorkshop(id) {
  
    return useReadContract({
      abi: workshopAbi,
      address: CONTRACT_ADDRESS,
      functionName: "getWorkshop",
      args: [id],
      query: {
        enabled: !!id
      }
    });
  }
  
  export function useCheckStatus(
    workshopId,
    address
  ) {
  
    return useReadContract({
      abi: workshopAbi,
      address: CONTRACT_ADDRESS,
      functionName: "isCheckedIn",
      args: [
        workshopId,
        address
      ],
      query: {
        enabled:
          !!workshopId &&
          !!address
      }
    });
  }