import React from "react";

const Form = ({
  children,
  submitHandler,
}: {
  children: React.ReactNode;
  submitHandler?: (event: React.FormEvent<HTMLFormElement>) => void;
}) => {
  return <form onSubmit={submitHandler}>{children}</form>;
};

export default Form;
