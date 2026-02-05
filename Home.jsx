export default function Home() {
  return (
    <div style={styles.container}>
      <h1>🏠 Home Page</h1>
      <p>This is a Static Route: <b>/</b></p>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "40px"
  }
};
