import PropTypes from 'prop-types';
import { useCallback } from "react";
import { useForm } from "../hooks/useForm";


export const CarEditRow = ({ car, onSaveCar, onCancelCar }) => {

  const [ carForm, change ] = useForm({
    make: car.make,
    model: car.model,
    year: car.year,
    color: car.color,
    price: car.price,
  });

  const doSaveCar = useCallback(() => {
    onSaveCar({
      ...carForm,
      id: car.id,
    });
  }, [carForm, car, onSaveCar]);

  return (
    <tr>
      <td>{car.id}</td>
      <td>
        <input type="text" name="make" value={carForm.make} onChange={change} />
      </td>
      <td>
        <input type="text" name="model" value={carForm.model} onChange={change}  />
      </td>
      <td>
        <input type="number" name="year" value={carForm.year} onChange={change} />
      </td>
      <td>
        <input type="text" name="color" value={carForm.color} onChange={change}  />
      </td>
      <td>
        <input type="number" name="price" value={carForm.price} onChange={change}  />
      </td>
      <td>
        <button type="button" onClick={doSaveCar}>Save</button>
        <button type="button" onClick={onCancelCar}>Cancel</button>
      </td>
    </tr>    
  );

};

CarEditRow.propTypes = {
  car: PropTypes.shape({
    id: PropTypes.string.isRequired,
    make: PropTypes.string.isRequired,
    model: PropTypes.string.isRequired,
    year: PropTypes.number.isRequired,
    color: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
  }),
  onSaveCar: PropTypes.func.isRequired,
  onCancelCar: PropTypes.func.isRequired,
};