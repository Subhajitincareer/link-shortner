import SignupForm from "../components/SignupForm";
import { Link } from "react-router-dom";

export default function Signup() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-2 inline-flex h-12 w-12 items-center justify-center rounded bg-indigo-600 text-white">
            LS
          </div>
          <h1 className="text-xl font-semibold text-gray-900">
            Create your account
          </h1>
        </div>
        <SignupForm onSuccess={() => (window.location.href = "/")} />
        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-indigo-600 hover:text-indigo-700"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
