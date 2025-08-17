import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import Form from '../components/shared/Form/Form';
import { toast } from 'react-toastify';

function Register() {
  const { loading, error } = useSelector(state => state.auth);

  useEffect(() => {
    if (error) {
      toast.error(error);  // ✅ this runs after render
    }
  }, [error]);

  return (
    <>
      <Form formType="register" submitBtn="Register" formTitle="Register Page" />
    </>
  );
}

export default Register;
