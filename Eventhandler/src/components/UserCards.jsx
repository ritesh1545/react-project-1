function UserCard({ name, email, city }) {
    return (
        <div className="card">
            <h3>{name}</h3>
            <p>{email}</p>
            <p>{city}</p>
        </div>
    )
}

export default UserCard
