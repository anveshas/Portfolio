// Renders a string where **segments** become emphasised text.
const RichText = ({ text }) =>
  text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className='font-semibold text-white'>
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    )
  );

export default RichText;
