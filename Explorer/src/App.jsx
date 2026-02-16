import Heading from "./components/Heading"
import PlanRow from "./components/PlanRow"

function App() {
  return (
    <div className="container">
      <Heading />

      <PlanRow title="Starter" price="Free" />
      <PlanRow title="Lorem Plus" price="$32.00" primary />
      <PlanRow title="Lorem Pro" price="$50.00" />
    </div>
  )
}

export default App
