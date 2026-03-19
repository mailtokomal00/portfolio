function Student(props) {
  return (
    <div className="profile-card">
      <div className="avatar">{props.name[0]}</div>
      <h2 className="name">{props.name}</h2>
      <p className="badge">{props.course}</p>
      <div className="info">
        <span><strong>Age:</strong> {props.age}</span>
      </div>
      <button className="contact-btn">Say Hello 👋</button>
    </div>
  )
}
export default Student