import { Button } from "../atoms/Button";
import { useNavigate } from "react-router";

const PageNotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col gap-4 items-center justify-center min-h-screen w-1/2 m-auto">
      <h1 className="text-4xl font-bold">404 Not Found</h1>
      <Button
        onClick={() => {
          navigate("/");
        }}
        text="Go to Home"
      />
    </div>
  );
};

export default PageNotFound;
