export function UserProfile(props) {
  console.log(props);
  return (
    <div>
      <h1>Profile</h1>
      <h1>{props.name}</h1>
      <h2>{props.email}</h2>
      <p>{props.role}</p>
    </div>
  );
}
