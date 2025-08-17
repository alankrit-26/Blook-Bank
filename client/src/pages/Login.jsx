import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import Spinner from '../components/shared/Spinner';
import Form from '../components/shared/Form/Form';
import { toast } from 'react-toastify';

function Login() {
  const { loading, error } = useSelector(state => state.auth);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  return (
    <>
      {loading ? <Spinner /> : <Form formType="login" submitBtn="Login" formTitle="Login Page" />}
    </>
  );
}

export default Login;
