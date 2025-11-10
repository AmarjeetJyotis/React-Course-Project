import React from 'react'

export default function TodoItem2() {

    let todoName="Go to college";
    let todoDate="4/10/2023";

  return (
    <div>
        <div class="row ag-row">
            <div class="col-6">{todoName}</div>
            <div class="col-4">{todoDate}</div>
            <div class="col-2">
              <button type="button" class="btn btn-success ag-button">
                Add
              </button>
            </div>
          </div>
    </div>
  )
}
