import Header from "./components/Header";
import UserList from "./components/UserList";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header title="List of users" />
      <UserList />
      <Footer text="React App" />
    </>
  );
}

export default App;
