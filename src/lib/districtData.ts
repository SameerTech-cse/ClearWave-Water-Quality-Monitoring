import { WaterQualityData, regionsData } from './waterData'

// NOTE: Seed measurements for select districts/cities. We'll merge this with a
// comprehensive list of all Indian states and union territories' capitals below
// so that every state/UT is covered, while preserving these measured values.
const seedDistricts: WaterQualityData[] = [
  { region: 'Tawang', state: 'Arunachal Pradesh', ph: 7.6, tds: 210, turbidity: 1.8, temperature: 18, dissolvedOxygen: 8.1, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
  { region: 'Guwahati', state: 'Assam', ph: 7.0, tds: 410, turbidity: 4.2, temperature: 25, dissolvedOxygen: 6.0, quality: 'Moderate', timestamp: '2024-01-15T10:30:00' },
  { region: 'Dispur', state: 'Assam', ph: 6.9, tds: 420, turbidity: 4.5, temperature: 26, dissolvedOxygen: 5.8, quality: 'Moderate', timestamp: '2024-01-15T10:30:00' },
  { region: 'Silchar', state: 'Assam', ph: 6.8, tds: 450, turbidity: 4.8, temperature: 27, dissolvedOxygen: 5.5, quality: 'Moderate', timestamp: '2024-01-15T10:30:00' },
  { region: 'Margao', state: 'Goa', ph: 7.5, tds: 300, turbidity: 2.2, temperature: 28, dissolvedOxygen: 7.0, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
  { region: 'Ahmedabad', state: 'Gujarat', ph: 7.2, tds: 430, turbidity: 3.8, temperature: 31, dissolvedOxygen: 6.0, quality: 'Moderate', timestamp: '2024-01-15T10:30:00' },
  { region: 'Vadodara', state: 'Gujarat', ph: 7.0, tds: 440, turbidity: 3.9, temperature: 29, dissolvedOxygen: 5.9, quality: 'Moderate', timestamp: '2024-01-15T10:30:00' },
  { region: 'Chandigarh', state: 'Haryana', ph: 7.5, tds: 350, turbidity: 2.8, temperature: 25, dissolvedOxygen: 6.9, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
  { region: 'Faridabad', state: 'Haryana', ph: 7.2, tds: 380, turbidity: 3.2, temperature: 27, dissolvedOxygen: 6.5, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
  { region: 'Shimla', state: 'Himachal Pradesh', ph: 7.8, tds: 220, turbidity: 1.5, temperature: 18, dissolvedOxygen: 8.2, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
  { region: 'Dharamshala', state: 'Himachal Pradesh', ph: 7.7, tds: 230, turbidity: 1.6, temperature: 19, dissolvedOxygen: 8.0, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
  { region: 'Jamshedpur', state: 'Jharkhand', ph: 6.8, tds: 470, turbidity: 4.6, temperature: 27, dissolvedOxygen: 5.5, quality: 'Moderate', timestamp: '2024-01-15T10:30:00' },
  { region: 'Bangalore', state: 'Karnataka', ph: 7.5, tds: 280, turbidity: 1.8, temperature: 24, dissolvedOxygen: 7.5, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
  { region: 'Mysore', state: 'Karnataka', ph: 7.6, tds: 270, turbidity: 1.7, temperature: 23, dissolvedOxygen: 7.6, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
  { region: 'Mangalore', state: 'Karnataka', ph: 7.4, tds: 290, turbidity: 2.0, temperature: 26, dissolvedOxygen: 7.3, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
  { region: 'Hubli', state: 'Karnataka', ph: 7.3, tds: 300, turbidity: 2.2, temperature: 25, dissolvedOxygen: 7.1, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
  { region: 'Thiruvananthapuram', state: 'Kerala', ph: 7.2, tds: 310, turbidity: 2.4, temperature: 28, dissolvedOxygen: 6.8, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
  { region: 'Kochi', state: 'Kerala', ph: 7.1, tds: 320, turbidity: 2.6, temperature: 29, dissolvedOxygen: 6.6, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
  { region: 'Kozhikode', state: 'Kerala', ph: 7.3, tds: 300, turbidity: 2.3, temperature: 27, dissolvedOxygen: 6.9, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
  { region: 'Thrissur', state: 'Kerala', ph: 7.2, tds: 315, turbidity: 2.5, temperature: 28, dissolvedOxygen: 6.7, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
  { region: 'Bhopal', state: 'Madhya Pradesh', ph: 7.0, tds: 440, turbidity: 3.8, temperature: 27, dissolvedOxygen: 5.9, quality: 'Moderate', timestamp: '2024-01-15T10:30:00' },
  { region: 'Indore', state: 'Madhya Pradesh', ph: 7.1, tds: 430, turbidity: 3.6, temperature: 28, dissolvedOxygen: 6.1, quality: 'Moderate', timestamp: '2024-01-15T10:30:00' },
  { region: 'Gwalior', state: 'Madhya Pradesh', ph: 6.9, tds: 450, turbidity: 4.0, temperature: 29, dissolvedOxygen: 5.7, quality: 'Moderate', timestamp: '2024-01-15T10:30:00' },
  { region: 'Jabalpur', state: 'Madhya Pradesh', ph: 7.0, tds: 435, turbidity: 3.7, temperature: 27, dissolvedOxygen: 6.0, quality: 'Moderate', timestamp: '2024-01-15T10:30:00' },
  { region: 'Mumbai', state: 'Maharashtra', ph: 6.8, tds: 520, turbidity: 4.2, temperature: 28, dissolvedOxygen: 5.2, quality: 'Moderate', timestamp: '2024-01-15T10:30:00' },
  { region: 'Pune', state: 'Maharashtra', ph: 7.0, tds: 480, turbidity: 3.8, temperature: 26, dissolvedOxygen: 5.6, quality: 'Moderate', timestamp: '2024-01-15T10:30:00' },
  { region: 'Nagpur', state: 'Maharashtra', ph: 6.9, tds: 500, turbidity: 4.0, temperature: 29, dissolvedOxygen: 5.4, quality: 'Moderate', timestamp: '2024-01-15T10:30:00' },
  { region: 'Nashik', state: 'Maharashtra', ph: 7.1, tds: 460, turbidity: 3.5, temperature: 27, dissolvedOxygen: 5.8, quality: 'Moderate', timestamp: '2024-01-15T10:30:00' },
  { region: 'Aurangabad', state: 'Maharashtra', ph: 6.8, tds: 510, turbidity: 4.1, temperature: 30, dissolvedOxygen: 5.3, quality: 'Moderate', timestamp: '2024-01-15T10:30:00' },
  { region: 'Imphal', state: 'Manipur', ph: 7.4, tds: 260, turbidity: 2.2, temperature: 23, dissolvedOxygen: 7.6, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
  { region: 'Thoubal', state: 'Manipur', ph: 7.3, tds: 270, turbidity: 2.3, temperature: 24, dissolvedOxygen: 7.4, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
  { region: 'Shillong', state: 'Meghalaya', ph: 7.7, tds: 210, turbidity: 1.6, temperature: 20, dissolvedOxygen: 8.0, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
  { region: 'Tura', state: 'Meghalaya', ph: 7.6, tds: 220, turbidity: 1.7, temperature: 21, dissolvedOxygen: 7.9, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
  { region: 'Aizawl', state: 'Mizoram', ph: 7.5, tds: 230, turbidity: 1.9, temperature: 21, dissolvedOxygen: 7.9, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
  { region: 'Lunglei', state: 'Mizoram', ph: 7.4, tds: 240, turbidity: 2.0, temperature: 22, dissolvedOxygen: 7.7, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
  { region: 'Kohima', state: 'Nagaland', ph: 7.3, tds: 250, turbidity: 2.0, temperature: 22, dissolvedOxygen: 7.7, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
  { region: 'Dimapur', state: 'Nagaland', ph: 7.2, tds: 260, turbidity: 2.1, temperature: 23, dissolvedOxygen: 7.5, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
  { region: 'Bhubaneswar', state: 'Odisha', ph: 6.9, tds: 460, turbidity: 4.3, temperature: 29, dissolvedOxygen: 5.6, quality: 'Moderate', timestamp: '2024-01-15T10:30:00' },
  { region: 'Cuttack', state: 'Odisha', ph: 6.8, tds: 470, turbidity: 4.5, temperature: 30, dissolvedOxygen: 5.4, quality: 'Moderate', timestamp: '2024-01-15T10:30:00' },
  { region: 'Rourkela', state: 'Odisha', ph: 7.0, tds: 450, turbidity: 4.1, temperature: 28, dissolvedOxygen: 5.8, quality: 'Moderate', timestamp: '2024-01-15T10:30:00' },
  { region: 'Puri', state: 'Odisha', ph: 6.7, tds: 480, turbidity: 4.6, temperature: 29, dissolvedOxygen: 5.5, quality: 'Moderate', timestamp: '2024-01-15T10:30:00' },
  { region: 'Chandigarh', state: 'Punjab', ph: 7.4, tds: 390, turbidity: 3.1, temperature: 26, dissolvedOxygen: 6.7, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
  { region: 'Amritsar', state: 'Punjab', ph: 7.3, tds: 400, turbidity: 3.3, temperature: 27, dissolvedOxygen: 6.5, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
  { region: 'Ludhiana', state: 'Punjab', ph: 7.2, tds: 410, turbidity: 3.5, temperature: 28, dissolvedOxygen: 6.3, quality: 'Good', timestamp: '2024-01-15T10:30:00' },
]

// Full coverage: ensure all states and union territories (capitals) exist
type StateCapital = { state: string; capital: string }

const statesAndCapitals: StateCapital[] = [
  // States (28)
  { state: 'Andhra Pradesh', capital: 'Amaravati' },
  { state: 'Arunachal Pradesh', capital: 'Itanagar' },
  { state: 'Assam', capital: 'Dispur' },
  { state: 'Bihar', capital: 'Patna' },
  { state: 'Chhattisgarh', capital: 'Raipur' },
  { state: 'Goa', capital: 'Panaji' },
  { state: 'Gujarat', capital: 'Gandhinagar' },
  { state: 'Haryana', capital: 'Chandigarh' },
  { state: 'Himachal Pradesh', capital: 'Shimla' },
  { state: 'Jharkhand', capital: 'Ranchi' },
  { state: 'Karnataka', capital: 'Bengaluru' },
  { state: 'Kerala', capital: 'Thiruvananthapuram' },
  { state: 'Madhya Pradesh', capital: 'Bhopal' },
  { state: 'Maharashtra', capital: 'Mumbai' },
  { state: 'Manipur', capital: 'Imphal' },
  { state: 'Meghalaya', capital: 'Shillong' },
  { state: 'Mizoram', capital: 'Aizawl' },
  { state: 'Nagaland', capital: 'Kohima' },
  { state: 'Odisha', capital: 'Bhubaneswar' },
  { state: 'Punjab', capital: 'Chandigarh' },
  { state: 'Rajasthan', capital: 'Jaipur' },
  { state: 'Sikkim', capital: 'Gangtok' },
  { state: 'Tamil Nadu', capital: 'Chennai' },
  { state: 'Telangana', capital: 'Hyderabad' },
  { state: 'Tripura', capital: 'Agartala' },
  { state: 'Uttar Pradesh', capital: 'Lucknow' },
  { state: 'Uttarakhand', capital: 'Dehradun' },
  { state: 'West Bengal', capital: 'Kolkata' },
  // Union Territories (8)
  { state: 'Andaman and Nicobar Islands', capital: 'Port Blair' },
  { state: 'Chandigarh', capital: 'Chandigarh' },
  { state: 'Dadra and Nagar Haveli and Daman and Diu', capital: 'Daman' },
  { state: 'Delhi', capital: 'Delhi' },
  { state: 'Jammu and Kashmir', capital: 'Srinagar' },
  { state: 'Ladakh', capital: 'Leh' },
  { state: 'Lakshadweep', capital: 'Kavaratti' },
  { state: 'Puducherry', capital: 'Puducherry' },
]

// Default neutral values used when we don't have measurements for a capital
const defaultMetrics = {
  ph: 7.2,
  tds: 320,
  turbidity: 2.6,
  temperature: 26,
  dissolvedOxygen: 6.8,
  quality: 'Good' as const,
}

// Build a quick lookup from existing seed and regionsData (if capital matches regionsData entry)
const existingKey = (r: { region: string; state: string }) => `${r.region.toLowerCase()}|${r.state.toLowerCase()}`
const seedMap = new Map(seedDistricts.map(d => [existingKey(d), d]))
const regionsMap = new Map(regionsData.map(d => [d.region.toLowerCase(), d]))

const capitalEntries: WaterQualityData[] = statesAndCapitals.map(({ state, capital }) => {
  // Prefer an existing seed measurement if present
  const seed = seedMap.get(`${capital.toLowerCase()}|${state.toLowerCase()}`)
  if (seed) return seed
  // Else, if regionsData contains this capital/city, reuse its metrics
  const regionSample = regionsMap.get(capital.toLowerCase())
  const source = regionSample ?? null
  const metrics = source
    ? {
        ph: source.ph,
        tds: source.tds,
        turbidity: source.turbidity,
        temperature: source.temperature,
        dissolvedOxygen: source.dissolvedOxygen,
        quality: source.quality,
      }
    : defaultMetrics

  return {
    region: capital,
    state,
    ...metrics,
    timestamp: new Date().toISOString(),
  }
})

// Merge seed districts with capital entries, avoiding duplicates by (region,state)
const mergedMap = new Map<string, WaterQualityData>()
for (const d of [...seedDistricts, ...capitalEntries]) {
  mergedMap.set(existingKey(d), d)
}

export const indianDistricts: WaterQualityData[] = Array.from(mergedMap.values())
