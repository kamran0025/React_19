import { useRef } from 'react'
import Box from './box';

const UseRef = () => {
  const boxRef = useRef<HTMLDivElement>(null);

    const handleClick = () => {
        boxRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

  return (
      <>
          <button className='cursor-pointer' onClick={handleClick}>Scroll to Box</button>
          <div style={{height: '120vh'}}></div>
          <Box ref={boxRef}>Hello, I’m a box!</Box>
      </>
  )
}

export default UseRef