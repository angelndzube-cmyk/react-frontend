import { useState } from 'react';

export default function UserForm() {
  // STATE IN - what the user typed
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // STATE OUT - what is the error
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    let emailValid = false;
    let passwordValid = false;

    // EMAIL - check 1, 2, 3. Only last else = valid
    if (email.length === 0) {
      setEmailError('Email is required');
    } else if (email.length < 6) {
      setEmailError('Email should be minimum 6 characters');
    } else if (email.indexOf(' ') >= 0) {
      setEmailError('Email cannot contain spaces');
    } else {
      setEmailError('');
      emailValid = true;
    }

    // PASSWORD - same 3 checks
    if (password.length === 0) {
      setPasswordError('Password is required');
    } else if (password.length < 6) {
      setPasswordError('Password should be minimum 6 characters');
    } else if (password.indexOf(' ') >= 0) {
      setPasswordError('Password cannot contain spaces');
    } else {
      setPasswordError('');
      passwordValid = true;
    }

    // ONLY if both are valid
    if (emailValid && passwordValid) {
      alert('Email: ' + email + ' Password: ' + password);
      setEmail('');
      setPassword('');
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: '500px', color: 'black' }}>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Email address</label>
          <input
            type="email"
            className="form-control"
            placeholder="Enter email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <small>We'll never share your email with anyone else.</small>
          {emailError.length > 0 && (
            <div className="alert alert-danger mt-2">{emailError}</div>
          )}
        </div>

        <div className="mb-3">
          <label>Password</label>
          <input
            type="password"
            className="form-control"
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          {passwordError.length > 0 && (
            <div className="alert alert-danger mt-2">{passwordError}</div>
          )}
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>

      <div className="mt-3">
        <p>Email entered: {email}</p>
        <p>Password entered: {password}</p>
      </div>
    </div>
  );
}