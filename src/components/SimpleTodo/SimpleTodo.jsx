import React, { Component } from 'react'
import './index.css'
import TodoItem from '../TodoItem/TodoItem'

const initialTodosList = [
    {
      id: 1,
      title: 'Book the ticket for today evening',
    },
    {
      id: 2,
      title: 'Rent the movie for tomorrow movie night',
    },
    {
      id: 3,
      title: 'Confirm the slot for the yoga session tomorrow morning',
    },
    {
      id: 4,
      title: 'Drop the parcel at Bloomingdale',
    },
    {
      id: 5,
      title: 'Order fruits on Big Basket',
    },
    {
      id: 6,
      title: 'Fix the production issue',
    },
    {
      id: 7,
      title: 'Confirm my slot for Saturday Night',
    },
    {
      id: 8,
      title: 'Get essentials for Sunday car wash',
    },
  ]
  
class SimpleTodo extends Component {
   
  state = {initialTodosList:initialTodosList}

  deleteTodo = (id)=>{
    const { initialTodosList } = this.state
     const updatedList = initialTodosList.filter((eachItem)=>{
        return eachItem.id !== id 
     })
     this.setState({initialTodosList:updatedList})
  }

  render() {
    const {initialTodosList} = this.state
    return (
        
      <div className='main-container'>
        <div className="todo-container">
            <h1 className='heading'>Simple Todos</h1>
            <ul>
                {
                    initialTodosList.map((eachItem)=>{
                        return <TodoItem key={eachItem.id} todoList = {eachItem}
                        deleteTodo = {this.deleteTodo}
                        />
                    })
                }
            </ul>
        </div>
      </div>
    )
  }
}

export default SimpleTodo
