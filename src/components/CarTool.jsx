import { useCallback } from 'react';
import { useDispatch, useSelector } from "react-redux";

import {
  useGetCarsQuery,
  useAppendCarMutation,
  useReplaceCarMutation,
  useRemoveCarMutation,
} from '../api/carToolApi';

import { CarTable } from "./CarTable";
import { ToolHeader } from "./ToolHeader";
import { CarForm } from './CarForm';
import { editCar, cancelCar, selectEditCarId } from '../slices/carToolSlice';


export const CarTool = () => {

  const editCarId = useSelector(selectEditCarId);
  const dispatch = useDispatch();

  const { data: cars, isLoading, isError } = useGetCarsQuery();
  const [ appendCar ] = useAppendCarMutation();
  const [ replaceCar ] = useReplaceCarMutation();
  const [ removeCar ] = useRemoveCarMutation();

  const doEditCar = useCallback(carId => {
    dispatch(editCar(carId));
  }, [dispatch]);

  const doCancelCar = useCallback(() => {
    dispatch(cancelCar());
  }, [dispatch]);

  const doAddCar = useCallback(async newCar => {
    await appendCar(newCar);
    dispatch(cancelCar());
  }, [appendCar, dispatch]);

  const doSaveCar = useCallback(async car => {
    await replaceCar(car);
    dispatch(cancelCar());
  }, [replaceCar, dispatch]);

  const doDeleteCar = useCallback(async carId => {
    await removeCar(carId);
    dispatch(cancelCar());
  }, [removeCar, dispatch]);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return <p>Sorry, something went wrong...</p>;
  }  

  return (
    <>
      <ToolHeader headerText="Car Tool" />
      <CarTable cars={cars} editCarId={editCarId}
        onEditCar={doEditCar} onDeleteCar={doDeleteCar}
        onCancelCar={doCancelCar} onSaveCar={doSaveCar}/>
      <CarForm buttonText="Add Car"
        onSubmitCar={doAddCar} />
    </>
  );

};