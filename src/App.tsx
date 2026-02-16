import './App.css'
import EventCard from './EventCard'


const EventData = [
  {
   eventName: 'Tech Symposium',
   venue:'UB GYM',
   date:'September 30 2077',
   organizer:'SIT',
   capacity:'50',
   registeredStudents: ['Humiwat','Tumagu','Etau'],
  },

  {
    eventName: 'Leadership Seminar',
    venue:'UB GYM',
    date:'January 10 2029',
    organizer:'SDG',
    capacity:'490',
    registeredStudents: ['Pucti','Balcdao','Monte'],
   },
   
   {
    eventName: 'Sports Fest',
    venue:'UB GYM',
    date:'November 18 2071',
    organizer:'UB',
    capacity:'100',
    registeredStudents: ['Tabadero','Sadey','Nevado'],
   },
];


function App() {

  return (
    <>
        <h1>"University Event Registration Dashboard"</h1>
        <section>
          <h2>EvenT List</h2>
          {EventData.map((event) => (
            <EventCard key={event.organizer} {...event}/>
          ))}
        </section>
    </>
  );
}

export default App
