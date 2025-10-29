
export const bmi = (kg: number, cm: number) => +(kg / ((cm/100)**2)).toFixed(1);

/** Deurenberg estimation */
export const bodyFat = (bmi: number, age: number, sex: "male" | "female") => {
  const s = sex === "male" ? 1 : 0;
  return +(1.2*bmi + 0.23*age - 10.8*s - 5.4).toFixed(1);
};

export const bmr = (kg: number, cm: number, age: number, sex: "male" | "female") => {
  const base = 10*kg + 6.25*cm - 5*age + (sex === "male" ? 5 : -161);
  return Math.round(base);
};

export const tdee = (bmr: number, factor: number) => Math.round(bmr*factor);

export const macroPlan = (calories: number, kg: number) => {
  const proteinG = Math.round(kg * 1.6);
  const fatG = Math.round(kg * 0.8);
  const carbsG = Math.max(0, Math.round((calories - proteinG*4 - fatG*9)/4));
  return { proteinG, fatG, carbsG };
};
