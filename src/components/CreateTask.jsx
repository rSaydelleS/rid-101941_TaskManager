export default function CreateTask({setTasks, tasks}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const newTask = {
      id: tasks.length + 1,
      card: e.target.card.value,
      description: e.target.description.value,
      createdAt: new Date().toLocaleDateString('pt-BR')
    };
    setTasks([...tasks, newTask]);
    console.log(tasks);
  }

  return(
   <section>
       <form
          onSubmit={(e) => handleSubmit(e)}
          className="flex flex-col px-6 md:flex-row md:px-0 justify-start items-center gap-5"
          >
            <input
              type="text" required placeholder="Adicione uma tarefa" name="description"
              className="flex flex-start items-center px-6 py-3.5 border-2 border-gray rounded-md w-full"
            />
            <input
              type="text" required placeholder="Etiqueta" name="card"
              className="flex flex-start items-center px-6 py-3.5 border-2 border-gray rounded-md w-full"
            />
            <input
              type="submit" value="+"
              className="p-4 bg-blue text-white rounded-md mb-5 w-full md:w-10 md:mb-0"
            />
    </form>
   </section>
  )
}
