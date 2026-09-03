export type Remedy = {
  medicines: string[];
  precautions: string[];
  specialist: string;
};

export const REMEDIES: Record<string, Remedy> = {
  "Acid Reflux (GERD)": {
    medicines: ["Omeprazole 20mg", "Antacid suspension", "Ranitidine alternative (Famotidine)"],
    precautions: ["Avoid spicy & fried food", "No meals 3h before sleeping", "Elevate head while sleeping"],
    specialist: "Gastroenterologist",
  },
  Allergy: {
    medicines: ["Cetirizine 10mg", "Loratadine", "Topical calamine lotion"],
    precautions: ["Identify and avoid triggers", "Use air purifier", "Keep skin moisturised"],
    specialist: "Allergist / Immunologist",
  },
  Anemia: {
    medicines: ["Ferrous sulphate", "Folic acid", "Vitamin B12 supplement"],
    precautions: ["Iron rich diet (spinach, dates)", "Vitamin C with iron", "Avoid tea with meals"],
    specialist: "Hematologist",
  },
  "Anxiety Disorder": {
    medicines: ["SSRI (as prescribed)", "Magnesium supplement", "Herbal ashwagandha"],
    precautions: ["Breathing exercises", "Limit caffeine", "Consistent sleep schedule"],
    specialist: "Psychiatrist",
  },
  Arthritis: {
    medicines: ["Ibuprofen", "Diclofenac gel", "Glucosamine supplement"],
    precautions: ["Low impact exercise", "Warm compress", "Maintain healthy weight"],
    specialist: "Rheumatologist",
  },
  "Bronchial Asthma": {
    medicines: ["Salbutamol inhaler", "Budesonide inhaler", "Montelukast"],
    precautions: ["Avoid dust & smoke", "Carry rescue inhaler", "Breathing exercises"],
    specialist: "Pulmonologist",
  },
  "Common Cold": {
    medicines: ["Paracetamol 500mg", "Cetirizine", "Steam inhalation + saline drops"],
    precautions: ["Warm fluids", "Rest 7-8 hours", "Avoid cold beverages"],
    specialist: "General Physician",
  },
  Diabetes: {
    medicines: ["Metformin 500mg", "Insulin (if prescribed)", "Multivitamin support"],
    precautions: ["Low glycemic diet", "30 min daily walk", "Regular glucose monitoring"],
    specialist: "Endocrinologist",
  },
  Gastroenteritis: {
    medicines: ["ORS solution", "Probiotics", "Loperamide (short term)"],
    precautions: ["Hydrate constantly", "Bland BRAT diet", "Strict hand hygiene"],
    specialist: "Gastroenterologist",
  },
  Hypertension: {
    medicines: ["Amlodipine 5mg", "Losartan", "Low dose diuretic"],
    precautions: ["Reduce salt intake", "Daily BP logging", "Stress management"],
    specialist: "Cardiologist",
  },
  "Influenza (Flu)": {
    medicines: ["Oseltamivir (early)", "Paracetamol", "Cough syrup"],
    precautions: ["Isolate 3-5 days", "Plenty of fluids", "Complete bed rest"],
    specialist: "General Physician",
  },
  Jaundice: {
    medicines: ["Ursodeoxycholic acid", "Liver support supplements", "IV fluids if severe"],
    precautions: ["No alcohol", "Low fat diet", "Boiled drinking water"],
    specialist: "Hepatologist",
  },
  Migraine: {
    medicines: ["Sumatriptan", "Naproxen", "Anti-emetic for nausea"],
    precautions: ["Dark quiet room", "Track triggers", "Regular sleep cycle"],
    specialist: "Neurologist",
  },
  Pneumonia: {
    medicines: ["Amoxicillin-clavulanate", "Azithromycin", "Antipyretic support"],
    precautions: ["Complete antibiotic course", "Chest physiotherapy", "Oxygen check"],
    specialist: "Pulmonologist",
  },
  Typhoid: {
    medicines: ["Cefixime", "Azithromycin", "ORS + paracetamol"],
    precautions: ["Boiled water only", "Soft digestible diet", "Full rest 2 weeks"],
    specialist: "Infectious Disease Specialist",
  },
  "Urinary Tract Infection": {
    medicines: ["Nitrofurantoin", "Ciprofloxacin", "Urinary alkaliser"],
    precautions: ["3L water daily", "Do not hold urine", "Cranberry intake"],
    specialist: "Urologist",
  },
};
