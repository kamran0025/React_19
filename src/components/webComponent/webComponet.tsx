import MyCustomComponent from './custom.js';

const WebComponent = () => {
  
  const handleClick = () => {
    alert("Button clicked!");
  };
  return (
    <div> Web Component <MyCustomComponent label="React Button" onbuttonClick={handleClick}></MyCustomComponent></div>

  )
}

export default WebComponent