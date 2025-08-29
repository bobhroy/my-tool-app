import PropTypes from 'prop-types';
import { useCallback } from "react";

import { useForm } from '../hooks/useForm';

const defaultProps = {
  buttonText: 'Submit Color',
};

// re-rendering the component - we mean this function runs again
// everytime this function re-renders a new stack frame is created, including variables on that stack
export const ColorForm = (props = defaultProps) => {

  const [ colorForm, change, resetColorForm ] = useForm({ name: '', hexcode: '' });


  const { onSubmitColor } = props;

  // only assign the new function created on this render
  // if one of these dependencies [onSubmitColor, colorForm, resetColorForm]
  // has changed, if no dependencies have changed, use the
  // previously remembered callback function
  const submitColor = useCallback(() => {
    // this will call addColor passing the colorForm data
   onSubmitColor({ ...colorForm });
    // ths will blank out the form
    resetColorForm({ name: '', hexcode: '' });
  }, [onSubmitColor, colorForm, resetColorForm]);

  return (
    <form>
      <label>
        Name
        <input type="text" name="name" value={colorForm.name} onChange={change} />
      </label>
      <label>
        Hexcode
        <input type="text" name="hexcode" value={colorForm.hexcode} onChange={change} />
      </label>
      <button type="button" onClick={submitColor}>{props.buttonText}</button>
    </form>
  );
};

ColorForm.propTypes = {
  buttonText: PropTypes.string.isRequired,
  onSubmitColor: PropTypes.func.isRequired,
};

// export const ColorForm = (props) => {

//   // initializes the form for the first render
//   const initialForm = { name: '', hexcode: '' };

//   // colorFormState is a tuple
//   // a tuple is a sequence of related but different kinds of value
//   // [ state data, state update & re-render function ]
//   const colorFormState = useState(initialForm /* this argument is ONLY used on the first render */);

//   const colorForm = colorFormState[0]; // first element of the tuple (state data)
//   const setColorForm = colorFormState[1]; // second element of the tuple (state update & re-render function)

//   // for event handlers in a component, always wrap them in useCallback
//   const change = useCallback((e) => {

//     // assign a reference to the input DOM object the user was typing into
//     const inputElement = e.target;
//     const inputType = inputElement.type; // for this form the value will be only "text"
//     const inputName = inputElement.name; // for this form the value will be either [ "name", "hexcode" ]
//     const inputValue = inputElement.value; // for this form, this will be the value typed into the field by the user

//     // to update the colorForm, we need to create a copy of the colorForm object
//     const newColorForm = {
//       name: colorForm.name,
//       hexcode: colorForm.hexcode,
//     };

//     // update the field with the new value typed by the user
//     // inputName is the name of the property of the form object to be updated
//     // inputType is from the form control so we can set a number if the field if a numeric field, string otherwise
//     // inputValue is the value typed by the user
//     newColorForm[inputName] = inputType === "number" ? inputElement.valueAsNumber : inputValue;

//     // update the state, and trigger a re-render
//     // re-rendering means the ColorForm function will invoked again, and the new state will update the UI
//     // in order for the setColorForm to update the state it much receive a new value or object reference, if it
//     // receives the same value or object reference the update and re-render will not occur
//     setColorForm(newColorForm);


//   }, [colorForm, setColorForm]);


//   console.log("re-rendering the component because the state changed" , colorForm);

//   return (
//     <form>
//       <label>
//         Name
//         <input type="text" name="name" value={colorForm.name} onChange={change} />
//       </label>
//       <label>
//         Hexcode
//         <input type="text" name="hexcode" value={colorForm.hexcode} onChange={change} />
//       </label>
//       <button type="button">{props.buttonText}</button>
//     </form>
//   );
// };

// ColorForm.defaultProps = {
//   buttonText: 'Submit Color',
// };

// ColorForm.propTypes = {
//   buttonText: PropTypes.string.isRequired
// };