import "./Register.css";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { registerUser } from "../services/authService";

const Register = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    try {
      setLoading(true);

      const response = await registerUser(data);

      toast.success(response.data.message);

      reset();

      navigate("/");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container register-container d-flex justify-content-center align-items-center">
      <div className="col-md-5">

        <div className="card register-card">

          <div className="card-body p-4">

            <h2 className="text-center register-title mb-4">
              Create Account
            </h2>

            <form onSubmit={handleSubmit(onSubmit)}>

              <div className="mb-3">
                <label className="form-label">
                  Name
                </label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter your name"
                  {...register("name", {
                    required: "Name is required",
                  })}
                />

                <small className="text-danger">
                  {errors.name?.message}
                </small>
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Email
                </label>

                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                  {...register("email", {
                    required: "Email is required",
                  })}
                />

                <small className="text-danger">
                  {errors.email?.message}
                </small>
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Password
                </label>

                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message:
                        "Password must be at least 6 characters",
                    },
                  })}
                />

                <small className="text-danger">
                  {errors.password?.message}
                </small>
              </div>

              <button
                className="btn btn-primary btn-register"
                disabled={loading}
              >
                {loading ? "Registering..." : "Register"}
              </button>

            </form>

            <div className="text-center mt-3">
              Already have an account?

              <Link to="/" className="ms-2">
                Login
              </Link>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Register;