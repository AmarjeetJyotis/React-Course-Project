import React from 'react'

export default function CurrentTime() {

    let time=new Date();
  return (
    <div>
      <p>This is current time {time.toLocaleDateString()} - {time.toLocaleTimeString()}</p>
    </div>
  )
}
