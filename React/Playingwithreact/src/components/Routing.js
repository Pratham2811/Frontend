import {
  createBrowserRouter,
  Outlet,
  RouterProvider,
  useNavigate,
} from "react-router-dom";
import { Link } from "react-router-dom";
import React from "react";
import ReactDOM from "react-dom";

const Routing = () => {
  return (
    <div parent-route>
      <nav>
        <ul>
          <li>
            {" "}
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="home">
      <h1>this is home page</h1>
      <button
        onClick={() => {
          navigate("/contact");
        }}
      >
        go to contact page
      </button>
    </div>
  );
};
const About = () => {
  return (
    <div className="about">
      <h1>this is about page</h1>
      <button>
        <Link to="/about/team">team</Link>
      </button>
      <button>
        <Link to="/about/company">company</Link>
      </button>
    </div>
  );
};
const Contact = () => {
  return (
    <div className="contact">
      <h1>this is contact page</h1>
    </div>
  );
};
const Team = () => <h1>team page</h1>;
const Company = () => (<h1>company page</h1>)
const App = () => {
  return (
    <div>
      <Routing />
      <Outlet />
    </div>
  );
};
const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
        children: [
          {
            path: "/about/team",
            element: <Team />,
          },
          {
            path: "/about/company",
            element: <Company />,
          },
        ],
      },
      {
        path: "/contact",
        element: <Contact />,
      },
    ],
  },
]);

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<RouterProvider router={appRouter} />);
