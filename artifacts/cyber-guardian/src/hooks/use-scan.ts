import { useRunScan } from "@workspace/api-client-react";

/**
 * Custom hook wrapping the generated API client mutation for scans.
 * Ensures strict encapsulation of the API layer while satisfying the resource-based hook pattern.
 */
export function useNetworkScan() {
  return useRunScan();
}
