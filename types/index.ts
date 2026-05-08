export interface Vehicle {
  id: string;
  slug: string;
  brand: string;
  model: string;
  variant: string;
  price: number;
  priceAfterGrant: number;
  rangeWLTP: number;
  rangeRealWorld: number;
  batterySize: number;
  chargingSpeed: number;
  bodyType: "hatchback" | "saloon" | "suv" | "estate" | "van";
  drivetrain: "bev" | "phev";
  availability: "available" | "pre-order" | "coming-soon";
  image?: string;
  motorTax: number;
  grantEligible: boolean;
  specs: {
    acceleration: string;
    topSpeed: string;
    seats: number;
    bootSpace: number;
  };
}

export interface MonthlyStats {
  month: string;
  totalEVs: number;
  totalPHEVs: number;
  topModels: { model: string; registrations: number }[];
  cumulativeYTD: number;
}

export interface CalculatorInputs {
  annualKM: number;
  fuelType: "petrol" | "diesel";
  fuelEfficiency: number;
  electricityRate: number;
  homeChargingPercentage: number;
  publicChargingCost: number;
  yearsOfOwnership: number;
}

export interface CalculatorResults {
  annualFuelCost: number;
  annualElectricityCost: number;
  annualMaintenanceSavings: number;
  annualMotorTaxSavings: number;
  annualTollSavings: number;
  totalAnnualSavings: number;
  fiveYearSavings: number;
  breakEvenYears: number | null;
}

export interface BatteryCompany {
  id: string;
  name: string;
  location: string;
  description: string;
  website: string;
  services: string[];
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
}
