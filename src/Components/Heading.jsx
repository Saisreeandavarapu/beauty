import { memo } from 'react';

const Heading = (props) => {
  return (
    <div>
     <h1 className="text-[#666666] font-bold text-2xl md:text-4xl tracking-wide mt-10">{props.title}</h1>
    </div>
  );
};

export default memo(Heading);