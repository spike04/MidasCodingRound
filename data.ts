export const allDistricts = [
  'Kathmandu',
  'Lalitpur',
  'Bhaktapur',
  'Kaski',
  'Lamjung',
  'Ramechhap',
  'Sindhuli',
  'Dhading',
]

export const vdcMunicipality = [
  'VDC 1',
  'VDC 2',
  'VDC 3',
  'VDC 4',
  'VDC 5',
  'Municipality 1',
  'Municipality 2',
  'Municipality 3',
  'Municipality 4',
  'Municipality 5',
]

export function generateYears() {
  const startYear = 1960
  const currentYear = new Date().getFullYear()
  const endYear = currentYear - 10
  const years = []

  for (let year = startYear; year <= endYear; year++) {
    years.push(year.toString())
  }

  return years
}
