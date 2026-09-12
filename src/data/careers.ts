export type CareerOpening = {
  id: string; title: string; type: 'INTERNSHIP' | 'FULL_TIME' | 'PART_TIME' | 'CONTRACT'
  description: string; department?: string; location?: string; workMode?: string
  requirements?: string[]; status: 'OPEN' | 'CLOSED'
}
// Only company-confirmed vacancies. General job applications are not enabled.
export const careerOpenings: CareerOpening[] = []
export const openRoles = careerOpenings.filter(role => role.status === 'OPEN')
export const careersCopy = {
  heading: ['BUILD THINGS', 'THAT HAVE TO WORK.'],
  intro: 'We are interested in people who can work through ambiguity, care about the system behind the interface, and leave code another engineer can continue.',
  internship: 'For developers and designers looking for production exposure rather than observation-only placements.',
  roles: 'Permanent and contract opportunities are listed when a real position is open.',
}
