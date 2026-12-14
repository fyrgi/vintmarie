import { Link } from "react-router";
import RegisterForm from "../../components/login/RegisterForm";
import "./Register.css";

export default function Register() {
  return (
    <section className="register-page">
      <div className="register-page__card card">
        <h1 className="register-page__title">Create account</h1>
        <RegisterForm />
        <p className="register-page__switch">
          Already have an account? <Link to="/login">Sign in here</Link>.
        </p>
      </div>
    </section>
  );
}
