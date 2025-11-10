import { useSelector } from 'react-redux'

export default function DisplayCounter() {
  const counter=useSelector((state)=>state.count)

  return (
    <div>
      <p className="lead mb-4">
            Counter app value:{counter}
          </p>
    </div>
  )
}
    