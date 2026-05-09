import Spinner from './Spinner';

const Button = ({ children, variant = 'primary', size = 'md', loading, className = '', ...props }) => {
  const variantClass = { primary: 'btn-primary', secondary: 'btn-secondary', danger: 'btn-danger', ghost: 'btn-ghost' }[variant] || 'btn-primary';
  const sizeClass = { sm: 'btn-sm', md: '', lg: 'btn-lg' }[size] || '';
  return (
    <button className={`btn ${variantClass} ${sizeClass} ${className}`} disabled={loading || props.disabled} {...props}>
      {loading ? <Spinner size="sm" /> : children}
    </button>
  );
};
export default Button;
