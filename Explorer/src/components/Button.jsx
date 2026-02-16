function Button({ primary }) {
  return (
    <button className={primary ? "btn primary" : "btn"}>
      Get Started
    </button>
  )
}

export default Button
