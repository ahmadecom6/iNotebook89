import { BrowserRouter as Router, Switch, Route } from "react-router-dom";

import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Users from "./components/Users";
import Login from "./components/login";
import Signup from "./components/signup";
import Alert from "./components/Alert";
import NoteState from "./context/notes/NoteState";

function App() {
  return (
    <NoteState>
      <Router>
        <Navbar />
        <Alert message="This is an alert message!" />

        <div className="container mt-3">
          <Switch>
            <Route exact path="/">
              <Home />
            </Route>

            <Route exact path="/about">
              <About />
            </Route>

            <Route exact path="/login">
              <Login />
            </Route>

            <Route exact path="/signup">
              <Signup />
            </Route>

            <Route exact path="/users">
              <Users />
            </Route>
          </Switch>
        </div>
      </Router>
    </NoteState>
  );
}

export default App;