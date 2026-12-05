import { TaskCard } from 'entities/task'

export function HomePage() {
  return (
    <div>
      <p>HomePage</p>
      <TaskCard
        key={1}
        task={{
          id: 'TaskCard1',
          title: 'TaskCard 1',
          completed: false,
        }}
      />
      <TaskCard
        key={2}
        task={{
          id: 'TaskCard2',
          title: 'TaskCard 2',
          completed: true,
        }}
      />
    </div>
  )
}
