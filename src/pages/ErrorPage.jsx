import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import ErrorMessages from './ErrorMessages.json';

/**
 * Dynamic error page component. Looks up the error code in errorMessages.json
 * and renders the appropriate message. Falls back to a default message if the
 * code is not found.
 * @param code - int: HTTP error code to display.
 * @returns {JSX.Element}
 */
function ErrorPage({ code }) {
  const navigate = useNavigate();
  const error = ErrorMessages[code] || ErrorMessages['default'];

  return (
    <div className='d-flex flex-column align-items-center justify-content-center vh-100 text-center'>
      <h1 className='display-1 fw-bold'>{error.code ?? code}</h1>
      <h2 className='mb-3'>{error.heading}</h2>
      <p className='text-muted mb-4'>{error.message}</p>
      <Button variant='primary' onClick={() => navigate(error.redirectTo)}>
        {error.redirectLabel}
      </Button>
    </div>
  );
}

export default ErrorPage;