interface ErrorMessageProps {
  message: string;
}

function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className="alert alert-danger text-center mt-3" role="alert">
      {message}
    </div>
  );
}

export default ErrorMessage;
