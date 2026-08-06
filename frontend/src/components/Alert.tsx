interface AlertProps {
  message: string;
}

function Alert({ message }: AlertProps) {
  return (
    <div className="alert alert-primary" role="alert">
      {message}
    </div>
  );
}

export default Alert;