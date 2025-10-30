export interface WaterQualityData {
  region: string
  state: string
  ph: number
  tds: number
  turbidity: number
  temperature: number
  dissolvedOxygen: number
  quality: 'Good' | 'Moderate' | 'Poor'
  timestamp: string
}

export interface HistoricalData {
  date: string
  ph: number
  tds: number
  turbidity: number
  dissolvedOxygen: number
}

export const regionsData: WaterQualityData[] = [
  {
    region: 'Itanagar',
    state: 'Arunachal Pradesh',
    ph: 7.4,
    tds: 240,
    turbidity: 2.1,
    temperature: 22,
    dissolvedOxygen: 7.8,
    quality: 'Good',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Dispur',
    state: 'Assam',
    ph: 6.9,
    tds: 420,
    turbidity: 4.5,
    temperature: 26,
    dissolvedOxygen: 5.8,
    quality: 'Moderate',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Patna',
    state: 'Bihar',
    ph: 6.4,
    tds: 580,
    turbidity: 5.8,
    temperature: 28,
    dissolvedOxygen: 4.5,
    quality: 'Poor',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Raipur',
    state: 'Chhattisgarh',
    ph: 7.1,
    tds: 360,
    turbidity: 3.2,
    temperature: 27,
    dissolvedOxygen: 6.5,
    quality: 'Good',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Panaji',
    state: 'Goa',
    ph: 7.6,
    tds: 290,
    turbidity: 2.0,
    temperature: 29,
    dissolvedOxygen: 7.1,
    quality: 'Good',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Gandhinagar',
    state: 'Gujarat',
    ph: 7.3,
    tds: 410,
    turbidity: 3.5,
    temperature: 30,
    dissolvedOxygen: 6.2,
    quality: 'Good',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Chandigarh',
    state: 'Haryana',
    ph: 7.5,
    tds: 350,
    turbidity: 2.8,
    temperature: 25,
    dissolvedOxygen: 6.9,
    quality: 'Good',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Shimla',
    state: 'Himachal Pradesh',
    ph: 7.8,
    tds: 220,
    turbidity: 1.5,
    temperature: 18,
    dissolvedOxygen: 8.2,
    quality: 'Good',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Ranchi',
    state: 'Jharkhand',
    ph: 6.7,
    tds: 480,
    turbidity: 4.8,
    temperature: 26,
    dissolvedOxygen: 5.3,
    quality: 'Moderate',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Bangalore',
    state: 'Karnataka',
    ph: 7.5,
    tds: 280,
    turbidity: 1.8,
    temperature: 24,
    dissolvedOxygen: 7.5,
    quality: 'Good',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Thiruvananthapuram',
    state: 'Kerala',
    ph: 7.2,
    tds: 310,
    turbidity: 2.4,
    temperature: 28,
    dissolvedOxygen: 6.8,
    quality: 'Good',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Bhopal',
    state: 'Madhya Pradesh',
    ph: 7.0,
    tds: 440,
    turbidity: 3.8,
    temperature: 27,
    dissolvedOxygen: 5.9,
    quality: 'Moderate',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Mumbai',
    state: 'Maharashtra',
    ph: 6.8,
    tds: 520,
    turbidity: 4.2,
    temperature: 28,
    dissolvedOxygen: 5.2,
    quality: 'Moderate',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Imphal',
    state: 'Manipur',
    ph: 7.4,
    tds: 260,
    turbidity: 2.2,
    temperature: 23,
    dissolvedOxygen: 7.6,
    quality: 'Good',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Shillong',
    state: 'Meghalaya',
    ph: 7.7,
    tds: 210,
    turbidity: 1.6,
    temperature: 20,
    dissolvedOxygen: 8.0,
    quality: 'Good',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Aizawl',
    state: 'Mizoram',
    ph: 7.5,
    tds: 230,
    turbidity: 1.9,
    temperature: 21,
    dissolvedOxygen: 7.9,
    quality: 'Good',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Kohima',
    state: 'Nagaland',
    ph: 7.3,
    tds: 250,
    turbidity: 2.0,
    temperature: 22,
    dissolvedOxygen: 7.7,
    quality: 'Good',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Bhubaneswar',
    state: 'Odisha',
    ph: 6.9,
    tds: 460,
    turbidity: 4.3,
    temperature: 29,
    dissolvedOxygen: 5.6,
    quality: 'Moderate',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Chandigarh',
    state: 'Punjab',
    ph: 7.4,
    tds: 390,
    turbidity: 3.1,
    temperature: 26,
    dissolvedOxygen: 6.7,
    quality: 'Good',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Jaipur',
    state: 'Rajasthan',
    ph: 7.1,
    tds: 550,
    turbidity: 4.6,
    temperature: 31,
    dissolvedOxygen: 5.1,
    quality: 'Moderate',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Gangtok',
    state: 'Sikkim',
    ph: 7.9,
    tds: 200,
    turbidity: 1.4,
    temperature: 19,
    dissolvedOxygen: 8.4,
    quality: 'Good',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Chennai',
    state: 'Tamil Nadu',
    ph: 6.2,
    tds: 720,
    turbidity: 6.5,
    temperature: 30,
    dissolvedOxygen: 4.1,
    quality: 'Poor',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Hyderabad',
    state: 'Telangana',
    ph: 7.8,
    tds: 320,
    turbidity: 2.0,
    temperature: 25,
    dissolvedOxygen: 7.2,
    quality: 'Good',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Agartala',
    state: 'Tripura',
    ph: 7.2,
    tds: 340,
    turbidity: 2.9,
    temperature: 25,
    dissolvedOxygen: 6.6,
    quality: 'Good',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Lucknow',
    state: 'Uttar Pradesh',
    ph: 6.8,
    tds: 490,
    turbidity: 4.7,
    temperature: 27,
    dissolvedOxygen: 5.4,
    quality: 'Moderate',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Dehradun',
    state: 'Uttarakhand',
    ph: 7.6,
    tds: 270,
    turbidity: 2.3,
    temperature: 23,
    dissolvedOxygen: 7.4,
    quality: 'Good',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Kolkata',
    state: 'West Bengal',
    ph: 6.5,
    tds: 450,
    turbidity: 5.0,
    temperature: 27,
    dissolvedOxygen: 5.5,
    quality: 'Moderate',
    timestamp: '2024-01-15T10:30:00',
  },
  {
    region: 'Delhi',
    state: 'Delhi',
    ph: 7.2,
    tds: 380,
    turbidity: 2.5,
    temperature: 26,
    dissolvedOxygen: 6.8,
    quality: 'Good',
    timestamp: '2024-01-15T10:30:00',
  },
]

const generateHistoricalData = (baseData: WaterQualityData): HistoricalData[] => {
  const data: HistoricalData[] = []
  for (let i = 7; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split('T')[0]
    
    data.push({
      date: dateStr,
      ph: baseData.ph + (Math.random() - 0.5) * 0.4,
      tds: baseData.tds + (Math.random() - 0.5) * 40,
      turbidity: baseData.turbidity + (Math.random() - 0.5) * 0.6,
      dissolvedOxygen: baseData.dissolvedOxygen + (Math.random() - 0.5) * 0.6,
    })
  }
  return data
}

export const historicalDataByRegion: Record<string, HistoricalData[]> = {
  Delhi: [
    { date: '2024-01-08', ph: 7.1, tds: 390, turbidity: 2.8, dissolvedOxygen: 6.5 },
    { date: '2024-01-09', ph: 7.3, tds: 375, turbidity: 2.6, dissolvedOxygen: 6.7 },
    { date: '2024-01-10', ph: 7.2, tds: 385, turbidity: 2.4, dissolvedOxygen: 6.9 },
    { date: '2024-01-11', ph: 7.0, tds: 395, turbidity: 2.7, dissolvedOxygen: 6.6 },
    { date: '2024-01-12', ph: 7.4, tds: 370, turbidity: 2.3, dissolvedOxygen: 7.0 },
    { date: '2024-01-13', ph: 7.2, tds: 380, turbidity: 2.5, dissolvedOxygen: 6.8 },
    { date: '2024-01-14', ph: 7.1, tds: 382, turbidity: 2.6, dissolvedOxygen: 6.7 },
    { date: '2024-01-15', ph: 7.2, tds: 380, turbidity: 2.5, dissolvedOxygen: 6.8 },
  ],
  Mumbai: [
    { date: '2024-01-08', ph: 6.9, tds: 510, turbidity: 4.0, dissolvedOxygen: 5.3 },
    { date: '2024-01-09', ph: 6.7, tds: 530, turbidity: 4.5, dissolvedOxygen: 5.0 },
    { date: '2024-01-10', ph: 6.8, tds: 525, turbidity: 4.3, dissolvedOxygen: 5.2 },
    { date: '2024-01-11', ph: 7.0, tds: 505, turbidity: 4.1, dissolvedOxygen: 5.4 },
    { date: '2024-01-12', ph: 6.9, tds: 515, turbidity: 4.2, dissolvedOxygen: 5.3 },
    { date: '2024-01-13', ph: 6.8, tds: 520, turbidity: 4.3, dissolvedOxygen: 5.1 },
    { date: '2024-01-14', ph: 6.7, tds: 525, turbidity: 4.4, dissolvedOxygen: 5.2 },
    { date: '2024-01-15', ph: 6.8, tds: 520, turbidity: 4.2, dissolvedOxygen: 5.2 },
  ],
  Bangalore: [
    { date: '2024-01-08', ph: 7.6, tds: 275, turbidity: 1.9, dissolvedOxygen: 7.3 },
    { date: '2024-01-09', ph: 7.4, tds: 285, turbidity: 1.7, dissolvedOxygen: 7.6 },
    { date: '2024-01-10', ph: 7.5, tds: 280, turbidity: 1.8, dissolvedOxygen: 7.4 },
    { date: '2024-01-11', ph: 7.7, tds: 270, turbidity: 2.0, dissolvedOxygen: 7.2 },
    { date: '2024-01-12', ph: 7.5, tds: 282, turbidity: 1.8, dissolvedOxygen: 7.5 },
    { date: '2024-01-13', ph: 7.4, tds: 285, turbidity: 1.9, dissolvedOxygen: 7.3 },
    { date: '2024-01-14', ph: 7.6, tds: 278, turbidity: 1.7, dissolvedOxygen: 7.6 },
    { date: '2024-01-15', ph: 7.5, tds: 280, turbidity: 1.8, dissolvedOxygen: 7.5 },
  ],
  Chennai: [
    { date: '2024-01-08', ph: 6.3, tds: 710, turbidity: 6.2, dissolvedOxygen: 4.3 },
    { date: '2024-01-09', ph: 6.1, tds: 735, turbidity: 6.8, dissolvedOxygen: 3.9 },
    { date: '2024-01-10', ph: 6.2, tds: 725, turbidity: 6.5, dissolvedOxygen: 4.0 },
    { date: '2024-01-11', ph: 6.4, tds: 700, turbidity: 6.3, dissolvedOxygen: 4.2 },
    { date: '2024-01-12', ph: 6.3, tds: 715, turbidity: 6.6, dissolvedOxygen: 4.1 },
    { date: '2024-01-13', ph: 6.1, tds: 730, turbidity: 6.7, dissolvedOxygen: 3.9 },
    { date: '2024-01-14', ph: 6.2, tds: 720, turbidity: 6.4, dissolvedOxygen: 4.0 },
    { date: '2024-01-15', ph: 6.2, tds: 720, turbidity: 6.5, dissolvedOxygen: 4.1 },
  ],
  Kolkata: [
    { date: '2024-01-08', ph: 6.6, tds: 445, turbidity: 4.8, dissolvedOxygen: 5.6 },
    { date: '2024-01-09', ph: 6.4, tds: 460, turbidity: 5.2, dissolvedOxygen: 5.3 },
    { date: '2024-01-10', ph: 6.5, tds: 455, turbidity: 5.0, dissolvedOxygen: 5.5 },
    { date: '2024-01-11', ph: 6.7, tds: 440, turbidity: 4.9, dissolvedOxygen: 5.7 },
    { date: '2024-01-12', ph: 6.5, tds: 450, turbidity: 5.1, dissolvedOxygen: 5.4 },
    { date: '2024-01-13', ph: 6.6, tds: 448, turbidity: 5.0, dissolvedOxygen: 5.5 },
    { date: '2024-01-14', ph: 6.4, tds: 455, turbidity: 5.2, dissolvedOxygen: 5.4 },
    { date: '2024-01-15', ph: 6.5, tds: 450, turbidity: 5.0, dissolvedOxygen: 5.5 },
  ],
  Hyderabad: [
    { date: '2024-01-08', ph: 7.7, tds: 315, turbidity: 2.1, dissolvedOxygen: 7.0 },
    { date: '2024-01-09', ph: 7.9, tds: 310, turbidity: 1.9, dissolvedOxygen: 7.3 },
    { date: '2024-01-10', ph: 7.8, tds: 318, turbidity: 2.0, dissolvedOxygen: 7.2 },
    { date: '2024-01-11', ph: 7.6, tds: 325, turbidity: 2.2, dissolvedOxygen: 6.9 },
    { date: '2024-01-12', ph: 7.8, tds: 320, turbidity: 2.0, dissolvedOxygen: 7.1 },
    { date: '2024-01-13', ph: 7.7, tds: 322, turbidity: 2.1, dissolvedOxygen: 7.0 },
    { date: '2024-01-14', ph: 7.9, tds: 315, turbidity: 1.9, dissolvedOxygen: 7.3 },
    { date: '2024-01-15', ph: 7.8, tds: 320, turbidity: 2.0, dissolvedOxygen: 7.2 },
  ],
}

regionsData.forEach(region => {
  if (!historicalDataByRegion[region.region]) {
    historicalDataByRegion[region.region] = generateHistoricalData(region)
  }
})

export const whoStandards = {
  ph: { min: 6.5, max: 8.5, unit: '' },
  tds: { max: 500, unit: 'mg/L' },
  turbidity: { max: 5, unit: 'NTU' },
  temperature: { max: 30, unit: '°C' },
  dissolvedOxygen: { min: 5, unit: 'mg/L' },
}

export function getQualityColor(quality: string): string {
  switch (quality) {
    case 'Good':
      return 'text-success bg-success/10 border-success/20'
    case 'Moderate':
      return 'text-warning bg-warning/10 border-warning/20'
    case 'Poor':
      return 'text-destructive bg-destructive/10 border-destructive/20'
    default:
      return 'text-muted-foreground bg-muted'
  }
}

export function determineQuality(data: {
  ph: number
  tds: number
  turbidity: number
  dissolvedOxygen: number
}): 'Good' | 'Moderate' | 'Poor' {
  let score = 0

  if (data.ph >= 6.5 && data.ph <= 8.5) score += 2
  else if ((data.ph >= 6.0 && data.ph < 6.5) || (data.ph > 8.5 && data.ph <= 9.0)) score += 1

  if (data.tds <= 300) score += 2
  else if (data.tds <= 500) score += 1

  if (data.turbidity <= 3) score += 2
  else if (data.turbidity <= 5) score += 1

  if (data.dissolvedOxygen >= 6) score += 2
  else if (data.dissolvedOxygen >= 5) score += 1

  if (score >= 7) return 'Good'
  if (score >= 4) return 'Moderate'
  return 'Poor'
}
