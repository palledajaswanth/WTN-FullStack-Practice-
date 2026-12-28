import "./FormInput.css";

function FormInput({
    label,
    error,
    ...inputProps
}) {
    return (
        <div className="form-input">
            <label>
                {label}
                <input {...inputProps} />
            </label>

            {error && (
                <span className="form-error">
                    {error}
                </span>
            )}
        </div>
    );
}

export default FormInput;