import { useState, useEffect } from "react";
import { onAuthChange, logout } from "./firebase"; // Make sure it's "./firebase" not "./Firebase"
import SignUp from "./SignUp";
import SignIn from "./SignIn";
import DataForm from "./DataForm";
import ToDoList from "./ToDoList";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [showSignUp, setShowSignUp] = useState(false);
  const [tasks, setTasks] = useState(["Do laundry", "Go to gym", "Walk dog"]);

  useEffect(() => {
    // Listen for auth state changes
    const unsubscribe = onAuthChange((currentUser) => {
      setUser(currentUser);
    });

    // Cleanup subscription
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <div className="App">
      <h1>My Todo App</h1>

      {user ? (
        <div className="authenticated-view">
          <div className="user-info">
            <p>Welcome, {user.email}!</p>
            <button onClick={handleLogout} className="logout-button">
              Logout
            </button>
          </div>

          <div className="app-sections">
            <section className="todo-section">
              <h2>Todo List</h2>
              <ToDoList tasks={tasks} />
            </section>

            <section className="form-section">
              <h2>Form Submission</h2>
              <DataForm />
            </section>
          </div>
        </div>
      ) : (
        <div className="auth-view">
          {showSignUp ? (
            <>
              <SignUp />
              <p className="auth-switch">
                Already have an account?{" "}
                <button
                  onClick={() => setShowSignUp(false)}
                  className="switch-button"
                >
                  Sign In
                </button>
              </p>
            </>
          ) : (
            <>
              <SignIn />
              <p className="auth-switch">
                Don't have an account?{" "}
                <button
                  onClick={() => setShowSignUp(true)}
                  className="switch-button"
                >
                  Sign Up
                </button>
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
