function FeatureItem({ text }) {
  return (
    <div className="feature">
      <span className="check">✔</span>
      <span>{text}</span>
    </div>
  )
}

export default FeatureItem
