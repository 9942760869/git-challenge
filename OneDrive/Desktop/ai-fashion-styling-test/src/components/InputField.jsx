
import "./InputField.css";

function InputField({
    type,
    placeholder,
    value,
    onChange,
    className,
}) {
    return (
        <input
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className={`input-field ${className}`}
        />
    );
}

export default InputField;