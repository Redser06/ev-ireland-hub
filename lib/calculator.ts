import { CalculatorInputs, CalculatorResults } from "@/types";

const CONSTANTS = {
  petrolPricePerLitre: 1.75,
  dieselPricePerLitre: 1.65,
  evConsumptionPer100km: 18, // kWh
  iceMaintenancePerKm: 0.08, // €
  evMaintenancePerKm: 0.04, // €
  tollDiscountRate: 0.5,
  motorwayAssumption: 0.15,
  averageTollPerKm: 0.12,
  seaiGrant: 3500,
  homeChargerGrant: 300,
  evMotorTax: 120,
  iceMotorTaxPetrol: 200,
  iceMotorTaxDiesel: 190,
  defaultInsuranceDiff: 150, // EV typically €150 more expensive
};

export function calculateSavings(inputs: CalculatorInputs): CalculatorResults {
  const {
    annualKM,
    fuelType,
    fuelEfficiency,
    electricityRate,
    homeChargingPercentage,
    publicChargingCost,
    yearsOfOwnership,
  } = inputs;

  const fuelPrice =
    fuelType === "petrol"
      ? CONSTANTS.petrolPricePerLitre
      : CONSTANTS.dieselPricePerLitre;

  // Annual fuel cost for ICE
  const annualFuelCost = (annualKM / 100) * fuelEfficiency * fuelPrice;

  // Annual electricity cost for EV
  const totalKWh = (annualKM / 100) * CONSTANTS.evConsumptionPer100km;
  const homeKWh = totalKWh * (homeChargingPercentage / 100);
  const publicKWh = totalKWh * (1 - homeChargingPercentage / 100);
  const annualElectricityCost =
    homeKWh * electricityRate + publicKWh * publicChargingCost;

  // Maintenance savings
  const iceMaintenance = annualKM * CONSTANTS.iceMaintenancePerKm;
  const evMaintenance = annualKM * CONSTANTS.evMaintenancePerKm;
  const annualMaintenanceSavings = iceMaintenance - evMaintenance;

  // Motor tax savings
  const iceMotorTax =
    fuelType === "petrol"
      ? CONSTANTS.iceMotorTaxPetrol
      : CONSTANTS.iceMotorTaxDiesel;
  const annualMotorTaxSavings = iceMotorTax - CONSTANTS.evMotorTax;

  // Toll savings (M50 EV discount)
  const annualTollCostICE =
    annualKM * CONSTANTS.motorwayAssumption * CONSTANTS.averageTollPerKm;
  const annualTollCostEV =
    annualTollCostICE * (1 - CONSTANTS.tollDiscountRate);
  const annualTollSavings = annualTollCostICE - annualTollCostEV;

  // Insurance difference (EV typically slightly more expensive)
  const annualInsuranceDiff = CONSTANTS.defaultInsuranceDiff;

  const totalAnnualSavings =
    annualFuelCost -
    annualElectricityCost +
    annualMaintenanceSavings +
    annualMotorTaxSavings +
    annualTollSavings -
    annualInsuranceDiff;

  const fiveYearSavings = totalAnnualSavings * yearsOfOwnership;

  // Break-even assumes an average EV costs €10k more than equivalent ICE
  const averagePricePremium = 10000;
  const grantsReceived = CONSTANTS.seaiGrant + CONSTANTS.homeChargerGrant;
  const netPremium = averagePricePremium - grantsReceived;
  const breakEvenYears =
    totalAnnualSavings > 0 ? netPremium / totalAnnualSavings : null;

  return {
    annualFuelCost: Math.round(annualFuelCost),
    annualElectricityCost: Math.round(annualElectricityCost),
    annualMaintenanceSavings: Math.round(annualMaintenanceSavings),
    annualMotorTaxSavings: Math.round(annualMotorTaxSavings),
    annualTollSavings: Math.round(annualTollSavings),
    totalAnnualSavings: Math.round(totalAnnualSavings),
    fiveYearSavings: Math.round(fiveYearSavings),
    breakEvenYears: breakEvenYears ? parseFloat(breakEvenYears.toFixed(1)) : null,
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}
