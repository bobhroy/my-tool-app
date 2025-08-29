import PropTypes from 'prop-types';
import { useCallback } from "react";

import { useForm } from '../hooks/useForm';

const defaultProps = {
  buttonText: 'Submit Car',
};

export const CarForm = (props = defaultProps) => {

  const [ carForm, change, resetCarForm ] = useForm(
    { make: '', model: '', year: 1886, color: '', price: 0 });

  const { onSubmitCar } = props;

  const submitCar = useCallback(() => {
    onSubmitCar({ ...carForm });
    resetCarForm({ make: '', model: '', year: 1886, color: '', price: 0 });
  }, [onSubmitCar, carForm, resetCarForm]);

  return (
    <form>
      <label>
        Make
        <input type="text" name="make" value={carForm.make} onChange={change} />
      </label>
      <label>
        Model
        <input type="text" name="model" value={carForm.model} onChange={change} />
      </label>
      <label>
        Year
        <input type="number" name="year" value={carForm.year} onChange={change} />
      </label>
      <label>
        Color
        <input type="text" name="color" value={carForm.color} onChange={change} />
      </label>
      <label>
        Price
        <input type="number" name="price" value={carForm.price} onChange={change} />
      </label>
      <button type="button" onClick={submitCar}>{props.buttonText}</button>
    </form>
  );
};

CarForm.propTypes = {
  buttonText: PropTypes.string.isRequired,
  onSubmitCar: PropTypes.func.isRequired,
};
