import React from 'react'
import { createContext} from 'react'

export const TodoItemsContex = createContext({
    todoItems: [],
    addNewItem: () => {},
    deleteItem: () => {},
  });