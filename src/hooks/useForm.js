import { useState, useCallback } from "react";

export const useForm = (initialForm) => {

  const [ form, setForm ] = useState(initialForm);

  const change = useCallback((e) => {
    const { type, name, value, valueAsNumber } = e.target;
    setForm({
      ...form,
      [name]: type === "number" ? valueAsNumber : value,
    });
  }, [form]);
  
  const resetForm = () => setForm(initialForm);

  // while this is a JavaScript array, we are using the array
  // as a tuple
  return [ form, change, resetForm ];
};

