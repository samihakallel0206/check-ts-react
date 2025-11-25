
interface greetingProps{
    name:string
}

const Greeting:React.FC<greetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};
export default Greeting;
