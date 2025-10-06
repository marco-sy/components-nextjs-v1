import InputField from "@/components/atoms/InputField";
import Button from "@/components/Button";
import React, { useState } from "react";

const fields = [
  {
    name: "name",
  },
  {
    name: "lastname",
  },
  {
    name: "dni",
  },
];
const Form = () => {
  const [valid, setValid] = useState(false);
  const sendForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleSubmit(e);
  };

  const handleSubmit = (e: any) => {
    const isValid = fields.every((field) => {
      return e.target[field.name].value.trim() !== "";
    });
    if (isValid) setValid(true);
    else setValid(false);
  };
  return (
    <div>
      <div className="w-[500px] max-sm:w-full p-6">
        <form onSubmit={(e) => sendForm(e)} className="flex flex-col gap-4">
          <InputField name="name" placeholder="Name" label="Name" />
          <InputField
            name="lastname"
            placeholder="Last Name"
            label="Last Name"
          />
          <InputField name="dni" placeholder="Dni" label="Dni" />
          <Button type="submit" onsubmit={handleSubmit}>
            send event
          </Button>
        </form>
      </div>
      {valid && (
        <div
          data-testid="response-form"
          className="bg-green-200 text-green-800 p-4 rounded-lg mt-4"
        >
          Form submitted successfully!
        </div>
      )}
    </div>
  );
};

export default Form;
