import React from 'react'
import StudentItem from './StudentItem'
import { fetchStudents } from '../services/api'


class StudentList extends React.Component { // React.Component is the parent class

    constructor(){
        super()
        this.state = { // State is an object that belongs to this component only (State controls the UI)
            students : [],
            loading : true
        }
    }

    // const [students , setStudents] = useState([
                // {id : 1 , name : "Tobi" , age : 28},
                // {id : 2 , name : "Mubarak" , age : 27},
                // {id : 3 , name : "David" , age : 28},
                // {id : 4 , name : "Alice" , age : 25}
    // ])

    // const [loading , setLoading] = useState(true)

    // Component Life cycle (side effect => useEffect (Hooks))

    componentDidMount(){
        console.log("Component did Mount !!")
        // Best place for API calls
        // Runs once after first render
        fetchStudents().then(data => {
            this.setState({students : data , loading : false})
        })
    }

    // useEffect(() => {
        // fetchStudents()
    // },[])


    addStudent = () => {
        this.setState(prevState => ({
            students : [
                ...prevState.students,
                {id : 5 , name : "Abood" , age : 26}
            ]
        }))
    }

    // setState updates state
    // UI updates automatically

    render(){
        console.log(this.state.students)
        return (
            <div>
                <h1>Students List</h1>
                <button onClick={this.addStudent}>Add Student</button>
                <ul>
                     {
                        this.state.students.map(student => (
                           <StudentItem 
                                studentName={student.name}
                                studentAge={student.age}
                           />
                        ))
                     }   
                </ul>
            </div>
        )
    }
}


export default StudentList