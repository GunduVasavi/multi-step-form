import React, { useReducer } from "react";

/* ---------------- INITIAL STATE ---------------- */
const initialState = {
  step: 1,
  isSubmitted: false,
  values: {
    name: "",
    email: "",
    username: "",
    password: ""
  }
};

/* ---------------- REDUCER ---------------- */
function formReducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        values: {
          ...state.values,
          [action.field]: action.value
        }
      };

    case "NEXT_STEP":
      return {
        ...state,
        step: state.step + 1
      };

    case "PREVIOUS_STEP":
      return {
        ...state,
        step: state.step - 1
      };

    case "SUBMIT_FORM":
      return {
        ...state,
        isSubmitted: true
      };

    case "RESET_FORM":
      return initialState;

    default:
      return state;
  }
}

/* ---------------- COMPONENT ---------------- */
function MultiStepForm() {
  const [state, dispatch] = useReducer(formReducer, initialState);
  const { step, values, isSubmitted } = state;

  /* ---------- STEP CONTENT ---------- */
  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <>
            <h3>Step 1: Personal Details</h3>
            <input
              type="text"
              placeholder="Name"
              value={values.name}
              onChange={(e) =>
                dispatch({
                  type: "UPDATE_FIELD",
                  field: "name",
                  value: e.target.value
                })
              }
            />
            <input
              type="email"
              placeholder="Email"
              value={values.email}
              onChange={(e) =>
                dispatch({
                  type: "UPDATE_FIELD",
                  field: "email",
                  value: e.target.value
                })
              }
            />
          </>
        );

      case 2:
        return (
          <>
            <h3>Step 2: Account Details</h3>
            <input
              type="text"
              placeholder="Username"
              value={values.username}
              onChange={(e) =>
                dispatch({
                  type: "UPDATE_FIELD",
                  field: "username",
                  value: e.target.value
                })
              }
            />
            <input
              type="password"
              placeholder="Password"
              value={values.password}
              onChange={(e) =>
                dispatch({
                  type: "UPDATE_FIELD",
                  field: "password",
                  value: e.target.value
                })
              }
            />
          </>
        );

      case 3:
        return (
          <>
            <h3>Step 3: Review Details</h3>
            <p><strong>Name:</strong> {values.name}</p>
            <p><strong>Email:</strong> {values.email}</p>
            <p><strong>Username:</strong> {values.username}</p>
            <p><strong>Password:</strong> {values.password}</p>
          </>
        );

      default:
        return null;
    }
  };

  /* ---------- SUBMITTED VIEW ---------- */
  if (isSubmitted) {
    return (
      <div>
        <h2>✅ Registration Successful</h2>
        <button onClick={() => dispatch({ type: "RESET_FORM" })}>
          Register Again
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>User Registration</h2>
      <p>Step {step} of 3</p>

      {renderStep()}

      <div style={{ marginTop: "20px" }}>
        {step > 1 && (
          <button onClick={() => dispatch({ type: "PREVIOUS_STEP" })}>
            Back
          </button>
        )}

        {step < 3 && (
          <button
            onClick={() => dispatch({ type: "NEXT_STEP" })}
            disabled={
              (step === 1 && (!values.name || !values.email)) ||
              (step === 2 && (!values.username || !values.password))
            }
          >
            Next
          </button>
        )}

        {step === 3 && (
          <button onClick={() => dispatch({ type: "SUBMIT_FORM" })}>
            Submit
          </button>
        )}
      </div>
    </div>
  );
}

export default MultiStepForm;
