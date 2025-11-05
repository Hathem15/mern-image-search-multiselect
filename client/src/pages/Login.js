import React from 'react';

const Login = () => {
  return (
    <div>
      <h3>Login</h3>
      <p>Choose an OAuth provider:</p>
      <ul>
        <li><a href="http://localhost:5000/auth/google">Login with Google</a></li>
        <li><a href="http://localhost:5000/auth/github">Login with GitHub</a></li>
        <li><a href="http://localhost:5000/auth/facebook">Login with Facebook</a></li>
      </ul>
      <p>After login you'll be redirected to the app.</p>
    </div>
  );
};

export default Login;
