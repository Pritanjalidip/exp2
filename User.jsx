import { useParams } from "react-router-dom";

export default function User() {
  const { id } = useParams();

  return (
    <div style={styles.container}>
      <h1>👤 User Page</h1>
      <p>This is a Dynamic Route: <b>/user/:id</b></p>

      <h2>User ID: {id}</h2>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "40px"
  }
};
