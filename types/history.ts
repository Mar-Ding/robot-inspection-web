export type InspectionStatus = "completed" | "warning" | "cancelled";

export interface InspectionAlert { id: string; level: "P0" | "P1" | "P2" | "P3"; title: string; location: string; handled: boolean; }

export interface InspectionRecord {
  id: string; taskName: string; robotId: string; robotName: string; routeName: string;
  startedAt: string; finishedAt: string; distanceKm: number; durationMinutes: number;
  completionRate: number; status: InspectionStatus; alerts: InspectionAlert[];
  routePoints: string[]; summary: string;
}
