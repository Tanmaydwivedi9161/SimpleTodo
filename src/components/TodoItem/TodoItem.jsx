import React, { Component } from 'react'
import './index.css'

class TodoItem extends Component {
  
    onDelete = ()=>{
        const {deleteTodo,todoList} = this.props
        deleteTodo(todoList.id)
    }
  
  render() {
    const {title} = this.props.todoList
    return (
      <li className='list-item'>
         <p className='para'>{title}</p>
         <button className='my-btn' type='button' onClick={this.onDelete}>Delete</button>
      </li>
    )
  }
}

export default TodoItem
