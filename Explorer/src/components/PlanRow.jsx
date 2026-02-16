import FeatureItem from "./FeatureItem"
import Button from "./Button"

function PlanRow({ title, price, primary }) {
  return (
    <div className="plan">
      <h2>{title}</h2>

      <div className="features">
        <FeatureItem text="1 lorem ipsum" />
        <FeatureItem text="Lorem, ipsum dolor." />
        <FeatureItem text="Monthly Updates" />
      </div>

      <h1>{price}</h1>

      <Button primary={primary} />
    </div>
  )
}

export default PlanRow
