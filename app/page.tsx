"use client";
import Button from "@/components/Button";
import Form from "@/components/molecules/Form";
import React, { useState } from "react";

export default function Page() {
  const [show, setShow] = useState(false);

  const toggleComponent = () => setShow(!show);

  return (
    <div className="bg-white">
      <div className="max-w-[1184px] m-auto mt-10">
        <Button onClick={toggleComponent}>Hola</Button>
        {show && <div data-testid="element-show">show element</div>}

        <div className="mt-10">
          <Form />
        </div>
      </div>
    </div>
  );
}
