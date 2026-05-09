import dayjs from 'dayjs';
import './App.css'

function App() {
  let part_of_day = '';
  const hour = dayjs().hour();

  if(hour >= 5 && hour < 12){
    part_of_day = 'morning';
  }else if(hour >= 12 && hour < 18){
    part_of_day = 'afternoon';
  }else if(hour >= 18 && hour < 23){
    part_of_day = 'evening';
  }else{
    part_of_day = 'night';
  }


  const name = 'serhii';
  const date = dayjs().format('YYYY.MM.DD');
  const time = dayjs().format('HH:mm');
  const todos = [
  {
    title: 'Do homework',
    completed: false
  },
  {
    title: 'Go shopping',
    completed: false
  },
  {
    title: 'Go to the training',
    completed: true
  },
  {
    title: 'Ride the bike',
    completed: false
  },
  {
    title: 'Watch film',
    completed: true
  }
  ];

  return (
    <>
      <div className='container'>
        <h1>good {part_of_day}, {name}!</h1>
        <h3>{date} - {time}</h3>
        <h3>Todolist-----------------------------------</h3>
        <ul>
          {todos.map((todo, index) => (
            <li key={index}>
              {todo.title} -------------- {todo.completed ? 'Done' : 'Not done'}
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default App
