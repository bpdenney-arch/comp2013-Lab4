import useAuthForm from "../hooks/useAuthForm";
import FormComponent from "./FormComponent";

export default function RegisterPage() {
  const auth = useAuthForm("register");
  return (
    <div>
      <FormComponent {...auth} currentPage="register" nextPage="login" />
    </div>
  );
}
