import type { ReactNode } from "react";

export function VXInteriorHero({image, credit, children, variant=""}: {image:string;credit?:string;children:ReactNode;variant?:string}) {
  return <section className={`vx-inner-cinema ${variant}`}>
    <div className="vx-inner-cinema-media" aria-hidden="true"><img src={image} alt="" fetchPriority="high" /></div>
    <div className="vx-inner-cinema-shade" aria-hidden="true"/>
    <div className="vx-wrap vx-inner-cinema-copy">{children}</div>
    {credit && <p className="vx-interior-credit">{credit}</p>}
  </section>;
}
