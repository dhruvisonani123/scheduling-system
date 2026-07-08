
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import "./Register.css";

import { loginUser } from "../services/authService";
import { setToken, setUser } from "../utils/storage";

const Login = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      setLoading(true);

      const response = await loginUser(data);

      const { token, user } = response.data.data;

      setToken(token);
      setUser(user);

      toast.success(response.data.message);

      navigate("/dashboard");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Login failed"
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
              Login
            </h2>

            <form onSubmit={handleSubmit(onSubmit)}>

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
                  })}
                />

                <small className="text-danger">
                  {errors.password?.message}
                </small>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-register"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login"}
              </button>

            </form>

            <div className="text-center mt-3">
              Don't have an account?

              <Link to="/register" className="ms-2">
                Register
              </Link>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Login;
