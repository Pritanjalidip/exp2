export default function NotFound() {
  return (
    <div style={styles.container}>
      <h1 style={{ color: "red" }}>❌ 404 Page Not Found</h1>
      <p>This page does not exist.</p>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "40px"
  }
};
