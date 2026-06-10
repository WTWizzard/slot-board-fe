export interface Analytics {
  totalBookings: number;
  confirmedRate: number;
  noShowRate: number;
  hourlyUtilization: Record<string, number>;
  leadSources: Record<string, number>;
  revenueByService: Record<string, number>;
  popularTimeSlots: { hour: number; count: number }[];
}

