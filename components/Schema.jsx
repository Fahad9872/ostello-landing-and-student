import PropTypes from "prop-types";

export default function Schema({ json }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

// Prop validation
Schema.propTypes = {
  json: PropTypes.object.isRequired,
};
