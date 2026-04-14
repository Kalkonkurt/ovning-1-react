interface UserCardProps {
  name: string;
  age: number;
  email: string;
}
function UserCard({ name, age, email }: UserCardProps) {
  return (
    <div className="user-card">
      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <p>Email: {email} </p>
    </div>
  );
}
export default UserCard;
