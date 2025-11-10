import React from 'react'

export default function AddTodo() {
  return (
    <div>
      <div class="row ag-row">
            <div class="col-6">
              <input type="text" placeholder="Add your new todo" />
            </div>
            <div class="col-4">
              <input type="date" />
            </div>
            <div class="col-2">
              <button type="button" class="btn btn-success ag-button">
                Add
              </button>
            </div>
          </div>
    </div>
  )
}
