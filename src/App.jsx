import Header from './components/header'
import CreateTask from './components/CreateTask'
import TaskCard from './components/TaskCard';
import {useState} from 'react'
const creationDate = new Date().toLocaleDateString("pt-BR");
function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      card: 'frontend',
      description: 'Implementar tela de listagem de tarefas',
      createdAt: creationDate
    },
    {
      id: 2,
      card: 'frontend',
      description: 'Implementar responsividade para as tarefas',
      createdAt: creationDate
    },
  ]);


  return (
    <>
      <main className='flex justify-center items-center h-screen w-screen'>
        <section className='bg-white font-rubik w-full max-w-[1024px] flex flex-col justify-start items-start gap-8'>
          <div>
            <Header/>
          </div>
          <div className='w-full'>
            <CreateTask setTasks={setTasks} tasks={tasks}/>
          </div>
          <div className='flex flex-col justify-start items-center gap-5 rounded-4xl p-4 md:p-0 w-full'>
            {
              tasks.map((task) => {
                return (
                  <TaskCard key={task.id} task={task}/>
                )
              })
            }
          </div>
        </section>
      </main>
    </>
  )
}

export default App
