function App() {
  return (
    <div>
      <h1>{process.env.REACT_APP_NAME}</h1>
      <h2>{process.env.REACT_APP_ROLE}</h2>
    </div>
  );
}

export default App;
