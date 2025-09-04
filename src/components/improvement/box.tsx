import React, { type RefObject } from 'react'

type BoxProps = {
    children: React.ReactNode;
    // ref?: Ref<HTMLDivElement>; or you can use
    ref: RefObject<HTMLDivElement | null>;
};

const Box = (props: BoxProps) => {
    return <div {...props} style={{ border: '1px solid black', padding: '10px' }} />;
};


export default Box