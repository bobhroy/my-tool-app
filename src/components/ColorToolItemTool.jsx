import { useCallback } from 'react';
import { useDispatch, useSelector } from "react-redux";

import colorItemTool from '../slices/colorItemToolSlice';

const [ _1, _2, addColor, deleteColor, selectColors ] = colorItemTool;

import { ColorList } from "./ColorList";
import { ToolHeader } from "./ToolHeader";
import { ColorForm } from './ColorForm';


export const ColorTool = () => {

  const colors = useSelector(selectColors);
  const dispatch = useDispatch();

  const doAddColor = useCallback(newColor => {
    dispatch(addColor(newColor));
  }, [dispatch]);

  const doDeleteColor = useCallback(colorId => {
    dispatch(deleteColor(colorId))
  }, [dispatch]);

  return (
    <>
      <ToolHeader headerText="Color Tool" />
      <ColorList colors={colors} onDeleteColor={doDeleteColor} />
      <ColorForm buttonText="Add Color"
        onSubmitColor={doAddColor} />
    </>
  );

};