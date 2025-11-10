import React from 'react'

export default function TodoItem1({todoName, todoDate}) {
  return (
    <div>
       <div class="row ag-row">
            <div class="col-6">{todoName}</div>
            <div class="col-4">{todoDate}</div>
            <div class="col-2">
              <button type="button" class="btn btn-danger ag-button">
                Delete
              </button>
            </div>
          </div>
    </div>
  )
}
