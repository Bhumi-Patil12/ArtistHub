import { SignIn, useUser } from "@clerk/clerk-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const { isSignedIn } = useUser();
  const navigate = useNavigate();

  // After successful login
  useEffect(() => {

    if (isSignedIn) {

      navigate("/creator-setup");

    }

  }, [isSignedIn]);

  return (

    <div className="login-page">

      <SignIn />

    </div>
  );
}

export default Login;