import PropTypes from "prop-types";

// we can use arrow functions and keyword-style function
// the "export const" is a named export
export const Hello = (props) => {
  return (
    <h1>Hello, {props.subject}!</h1>
  );
};

Hello.propTypes = {
  subject: PropTypes.string.isRequired,
};