import { getProject } from '../../data/api'
import { ProjectHeader } from '../ProjectHeader'

export function ProjectHeaderDemo() {
  const project = getProject()

  return (
    <div className='flex flex-col gap-10'>
      <ProjectHeader
        project={project}
        active='overview'
        memberCount={4}
        openTaskCount={3}
        onSelect={(screen) => console.log('wybrano', screen)}
      />
      <ProjectHeader
        project={{
          ...project,
          name: 'Bardzo długa nazwa projektu zespołowego, która nie zmieści się w jednej linii nagłówka',
        }}
        active='submit'
        memberCount={0}
        openTaskCount={0}
        onSelect={(screen) => console.log('wybrano', screen)}
      />
    </div>
  )
}
