import React from 'react'



class StudentItem extends React.Component {

    render(){
        console.log(this.props)
        return (
            <li>Name : {this.props.studentName} | Age : {this.props.studentAge} </li>
        )
    }
}


// Props are read-only
// Props come from the parent component
// Child component cannot modify props

export default StudentItem