import { StatCard } from '../ui/StatCard'

export function StatCardDemo() {
  return (
    <div className='grid grid-cols-4 gap-6'>
      <StatCard accent='success' label='Zrobione' value={14} caption='z 23 zadań' />
      <StatCard accent='warning' label='W trakcie' value={6} caption='zadań' />
      <StatCard accent='danger' label='Zaległe' value={3} caption='po terminie' />
      <StatCard label='Do oddania' value='5 dni' />
    </div>
  )
}
