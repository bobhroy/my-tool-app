import PropTypes from 'prop-types';

// Since I need to place the delete button in colors list,
// is it more appropriate to place the delete in the 
// color list component code, or to place the delete in the
// color tool. An as a reminder, the "delete" will remove the
// color from the array which will then trigger a re-render
// for the list and the color deleted will not be shown



export const ColorList = (props) => {

  return (
    <ul>
      {props.colors.map(color => <li key={color.id}>
        {color.name} - {color.hexcode}
        <button type="button"
          onClick={() => props.onDeleteColor(color.id)}>X</button>
      </li>)}
    </ul>
  );

};

ColorList.propTypes = {
  colors: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    hexcode: PropTypes.string.isRequired,
  })),
  onDeleteColor: PropTypes.func.isRequired,
};