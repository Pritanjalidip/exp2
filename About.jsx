export default function About() {
  return (
    <div style={styles.container}>
      <h1>📌 About Page</h1>
      <p>This is a Static Route: <b>/about</b></p>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "40px"
  }
};
