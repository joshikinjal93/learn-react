import './App.css'
import Header from './Components/Header';
import Family from './Components/Family';
import Person1 from './assets/person1.jpg'
import person2 from './assets/person2.jpg'
import person3 from './assets/person3.jpg'
import person4 from './assets/person4.jpg'

const person = [
  {
    img: Person1,
    name: "Nehal joshi",
    age: 26,
    nationality: "Indian",
    email: "nehaljoshi16@gmail.com",
    phone: "9769508970",
    profession: "Doctor"
  },
  {
    img: person2,
    name: "Parth joshi",
    age: 21,
    nationality: "Indian",
    email: "parthjoshi23@gmail.com",
    phone: "8969507890",
    profession: "Student"
  },
  {
    img: person3,
    name: "Kinjal joshi",
    age: 23,
    nationality: "Indian",
    email: "kinjaljoshi26@gmail.com",
    phone: "6355228403",
    profession: "Actor"
  },
  {
    img: person4,
    name: "krish patel",
    age: 30,
    nationality: "Indian",
    email: "krishpatel56@gmail.com",
    phone: "9660598978",
    profession: "Teacher"
  }
]


function App() {
    return(
      <>
      <Header/>
      <div className='p-4 grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-2'>
        {
          person.map((item, index)=>{
             return <Family item={item} key={index}/>
          })
        }
      </div>
      </>
    )
}

export default App
