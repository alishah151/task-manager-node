interface ButtonProps {
	text?: string,
	size?: 'sm'|'md'|'lg',
	variant: 'primary'|'secondary'|'ghost',
	loading: boolean,
	IconShow?: any,
	props?: any,
	onSubmit?: () => {}
}



const Button: React.FC<ButtonProps> = ({ text, size, variant, loading, props, IconShow, onSubmit
}) => {

  return (
	<button className={ `btn width-${size} btn-${variant}`} disabled= {loading} {...props} onClick={onSubmit}>
		{text} 
	</button>
  );
};

export default Button;